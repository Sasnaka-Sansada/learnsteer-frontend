// Display-only clean-up for quiz text written in the dashboard editor.
// It never changes stored content; it only fixes patterns that the strict
// Markdown renderer would otherwise show as raw symbols. When a pattern is
// ambiguous the text is left as it is.

const PLACEHOLDER_OPEN = "";
const PLACEHOLDER_CLOSE = "";
const PLACEHOLDER_BASE = 0xe100;
const PLACEHOLDER_RE = /([-])/g;

// Code spans first (they win over math), then $$...$$ and $...$ math.
// A "$" preceded by a backslash is an escaped dollar and never opens math.
const PROTECTED_RE = /(`+)[\s\S]*?\1|(?<!\\)\$\$[\s\S]+?(?<!\\)\$\$|(?<!\\)\$[^$]+?(?<!\\)\$/g;

const MATH_ALNUM_RE = /[\u{1D400}-\u{1D7FF}]/gu;
const SUPERSCRIPT_ZERO_C_RE = /⁰C(?![A-Za-z])/g;

// CommonMark ordered-list marker: up to 3 spaces, 1-9 digits, "." or ")",
// then whitespace or end of line.
const ANY_NUMBERED_LINE_RE = /^ {0,3}\d{1,9}[.)](?:[ \t]|$)/;
// Leading blank lines, then at most 3 spaces (4+ spaces or a tab is a code block).
const LEADING_NUMBER_RE = /^((?:[ \t]*\n)*[ ]{0,3})\d{1,2}[.)](?:[ \t]+|$)/;
// Inner text that looks like an operand ("3", "y", "2.5").
const OPERAND_RE = /^(?:[A-Za-z0-9]{1,2}|[\d.,]+)$/;

const BULLET_RE = /^ {0,3}[*+-][ \t]/;
const BOUNDARY_RE = /[\s\p{P}\p{S}]/u;

function protect(text) {
  const saved = [];
  let ok = true;
  const masked = text.replace(PROTECTED_RE, (match) => {
    const index = saved.length;
    if (PLACEHOLDER_BASE + index > 0xf8ff) {
      ok = false;
      return match;
    }
    saved.push(match);
    return PLACEHOLDER_OPEN + String.fromCharCode(PLACEHOLDER_BASE + index) + PLACEHOLDER_CLOSE;
  });
  return ok ? { masked, saved } : null;
}

function restore(text, saved) {
  return text.replace(PLACEHOLDER_RE, (match, code) => {
    const value = saved[code.charCodeAt(0) - PLACEHOLDER_BASE];
    return value === undefined ? match : value;
  });
}

// Rule 3: letters and digits from "Mathematical Alphanumeric Symbols"
// (U+1D400-U+1D7FF) become plain letters/digits. Only that block is
// normalised, so characters such as superscript zero are kept.
function plainMathLetters(text) {
  return text
    .replace(MATH_ALNUM_RE, (ch) => {
      const plain = ch.normalize("NFKC");
      return [...plain].length === 1 ? plain : ch;
    })
    .replace(SUPERSCRIPT_ZERO_C_RE, "°C");
}

// Rule 2: stray numbering at the very start of the text (stripped once only).
function stripLeadingNumber(text, kind) {
  if (kind !== "option" && kind !== "question" && kind !== "explanation") return text;
  const match = text.match(LEADING_NUMBER_RE);
  if (!match) return text;
  const rest = text.slice(match[0].length);
  if (!rest.trim()) return text;
  if (kind !== "option") {
    const lines = text.slice(match[1].length).split("\n");
    const otherNumbered = lines.slice(1).some((line) => ANY_NUMBERED_LINE_RE.test(line));
    if (otherNumbered) return text;
  }
  return match[1] + rest;
}

function findRuns(line, char, length, skipFirstBullet) {
  const runs = [];
  let i = 0;
  let tooLong = false;
  while (i < line.length) {
    if (line[i] !== char) {
      i += 1;
      continue;
    }
    let j = i;
    while (j < line.length && line[j] === char) j += 1;
    const runLength = j - i;
    // A marker after an odd number of backslashes is escaped: a literal
    // character, never a delimiter (CommonMark 2.4 and 6.2). An even number
    // ("\\*") is an escaped backslash followed by a real marker.
    let slashes = 0;
    while (i - slashes - 1 >= 0 && line[i - slashes - 1] === "\\") slashes += 1;
    if (slashes % 2 === 1) {
      // "\*" alone is just a literal star: skip it. In "\**" the rest of the
      // run is a real marker; how it pairs is unclear, so leave the line alone.
      if (runLength > 1) return null;
      i = j;
      continue;
    }
    if (runLength >= 3) tooLong = true;
    const isBullet = skipFirstBullet && runLength === 1 && i === line.search(/\S/);
    if (runLength === length && !isBullet) runs.push(i);
    i = j;
  }
  return tooLong ? null : runs;
}

function isBoundary(ch) {
  return ch === undefined || BOUNDARY_RE.test(ch);
}

// Rule 1 for one delimiter kind on one line.
function fixPairs(line, char, length) {
  const skipBullet = char === "*" && BULLET_RE.test(line);
  const runs = findRuns(line, char, length, skipBullet);
  if (!runs || runs.length === 0 || runs.length % 2 !== 0) return line;

  let out = "";
  let cursor = 0;
  for (let k = 0; k < runs.length; k += 2) {
    const open = runs[k];
    const close = runs[k + 1];
    const inner = line.slice(open + length, close);
    const trimmed = inner.trim();
    const leadSpace = /^\s/.test(inner);
    const trailSpace = /\s$/.test(inner);
    const before = line[open - 1];
    const after = line[close + length];

    // Repair only the "**word **" / "** word**" shape: exactly one inner edge
    // has a space. Spaces on both inner edges ("x ** 2 ** 3", "2 * 3 * 4")
    // look like arithmetic, so the pair is left alone.
    let change = Boolean(trimmed) && leadSpace !== trailSpace;
    // A spaced marker that stands alone between spaces around a short operand
    // ("2 *3 * 4", "x * y*", "x **2 ** 3") may be multiplication or a power.
    const spacedOuter = leadSpace ? before : after;
    if (change && /[ \t]/.test(spacedOuter ?? "") && OPERAND_RE.test(trimmed)) change = false;
    // The side that already hugs the text must sit on a word boundary,
    // so "a*b *c" or "F_1 and G _2" are left alone.
    if (change && !leadSpace && !isBoundary(before)) change = false;
    if (change && !trailSpace && !isBoundary(after)) change = false;
    if (!change) continue;

    const delim = char.repeat(length);
    // Keep the moved space, also at the very start or end of the text.
    const lead = leadSpace && !/\s/.test(before ?? "") ? " " : "";
    const trail = trailSpace && !/\s/.test(after ?? "") ? " " : "";
    out += line.slice(cursor, open) + lead + delim + trimmed + delim + trail;
    cursor = close + length;
  }
  return out + line.slice(cursor);
}

function fixEmphasisSpacing(text) {
  return text
    .split("\n")
    .map((line) => {
      const pass = (value) => {
        let next = value;
        next = fixPairs(next, "*", 2);
        next = fixPairs(next, "_", 2);
        next = fixPairs(next, "*", 1);
        next = fixPairs(next, "_", 1);
        return next;
      };
      // Repeat until stable so a second clean-up changes nothing. If mixed
      // markers never settle, the line is left exactly as it was.
      let current = line;
      for (let i = 0; i < 4; i += 1) {
        const next = pass(current);
        if (next === current) return current;
        current = next;
      }
      return line;
    })
    .join("\n");
}

/**
 * Clean quiz text for display.
 * @param {unknown} text
 * @param {'question'|'option'|'explanation'} kind
 * @returns {unknown} cleaned string, or the input unchanged if it is not a string
 */
export function cleanQuizText(text, kind = "question") {
  if (typeof text !== "string" || text === "") return text;
  if (/[]/.test(text)) return text;

  const protectedText = protect(text);
  if (!protectedText) return text;

  let result = protectedText.masked;
  result = plainMathLetters(result);
  result = stripLeadingNumber(result, kind);
  result = fixEmphasisSpacing(result);
  return restore(result, protectedText.saved);
}

export default cleanQuizText;
