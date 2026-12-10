/**
 * Preprocesses raw quiz question, option, and explanation strings into clean Markdown
 * before passing to ReactMarkdown (with remarkMath / rehypeKatex).
 *
 * Fixes common authoring/paste issues seen in MCQ payloads:
 * - Inline numbered sequences ("1.foo 2.bar 3.baz") -> ordered list with proper spacing
 * - Inline lettered/roman sequences ("a)foo b)bar", "(i)foo (ii)bar", "A.foo B.bar") -> separate lines
 * - Missing spaces after list markers ("1.foo" / "a)foo") when each item is already on its own line
 * - Single-newline breaks inside plain-text questions that CommonMark would otherwise collapse inline
 *
 * Preserves LaTeX math ($...$, $$...$$), code blocks, URLs, links, decimals (1.5), and
 * inline conjunction references like "(1) හා (2) පමණි".
 */

const PROTECT_PATTERN =
  /(```[\s\S]*?```|\$\$[\s\S]*?\$\$|`[^`\n]+`|(?<!\\)\$[^$\n]+?(?<!\\)\$|!?\[[^\]]*\]\([^)]+\)|https?:\/\/[^\s)]+)/g;

const MARKDOWN_BLOCK_PREFIX = /^\s*(?:[-*+]\s+|\d+[.)]\s+|#{1,6}\s+|>\s+|\|)/;
const CONJUNCTION_ONLY_RE = /^[\s,;&/.\-()*(?:)**]*(?:හා|සහ|හෝ|සමග|යන|අතර|සහ\/හෝ|and|or|to|vs)?[\s,;&/.\-()*]*$/i;

const ROMAN_LOWER = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const ROMAN_UPPER = ROMAN_LOWER.map((r) => r.toUpperCase());

const SEQUENCE_FAMILIES = [
  {
    name: "num-dot",
    isOrderedList: true,
    tokens: Array.from({ length: 15 }, (_, i) => `${i + 1}.`),
    // Must not follow digit/letter or precede digit (protects decimals like 1.5, v1.2, 2026.01)
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9.])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?(?![0-9])`, "g"),
    formatToken: (tok) => tok,
  },
  {
    name: "num-paren",
    isOrderedList: false,
    tokens: Array.from({ length: 15 }, (_, i) => `${i + 1})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9.])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "paren-num",
    isOrderedList: false,
    tokens: Array.from({ length: 15 }, (_, i) => `(${i + 1})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9.])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "alpha-lower-paren",
    isOrderedList: false,
    tokens: Array.from({ length: 10 }, (_, i) => `${String.fromCharCode(97 + i)})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "paren-alpha-lower",
    isOrderedList: false,
    tokens: Array.from({ length: 10 }, (_, i) => `(${String.fromCharCode(97 + i)})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "alpha-upper-dot",
    isOrderedList: false,
    tokens: Array.from({ length: 10 }, (_, i) => `${String.fromCharCode(65 + i)}.`),
    // Require whitespace or start/punctuation before A. and non-lowercase right after (or space/non-ASCII)
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_.-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?(?![A-Za-z0-9.])`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "alpha-upper-paren",
    isOrderedList: false,
    tokens: Array.from({ length: 10 }, (_, i) => `${String.fromCharCode(65 + i)})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "paren-alpha-upper",
    isOrderedList: false,
    tokens: Array.from({ length: 10 }, (_, i) => `(${String.fromCharCode(65 + i)})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "paren-roman-lower",
    isOrderedList: false,
    tokens: ROMAN_LOWER.map((r) => `(${r})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "roman-lower-dot",
    isOrderedList: false,
    tokens: ROMAN_LOWER.map((r) => `${r}.`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_.-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?(?![A-Za-z0-9.])`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "roman-upper-dot",
    isOrderedList: false,
    tokens: ROMAN_UPPER.map((r) => `${r}.`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_.-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?(?![A-Za-z0-9.])`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
  {
    name: "paren-roman-upper",
    isOrderedList: false,
    tokens: ROMAN_UPPER.map((r) => `(${r})`),
    buildRegex: (tok) =>
      new RegExp(`(?<![A-Za-z0-9/\\\\_-])(\\*\\*|__)?(${escapeRegExp(tok)})(\\*\\*|__)?`, "g"),
    formatToken: (tok) => `**${tok}**`,
  },
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Find sequential markers (starting at tokens[0], tokens[1], ...) inside a single line.
 * Returns array of { start, end, token, leadWrap, trailWrap } or null if no valid sequence exists.
 */
function findSequentialMarkers(line, family) {
  const firstRe = family.buildRegex(family.tokens[0]);
  let firstMatch;

  while ((firstMatch = firstRe.exec(line)) !== null) {
    const matches = [
      {
        start: firstMatch.index,
        end: firstMatch.index + firstMatch[0].length,
        token: firstMatch[2],
        leadWrap: firstMatch[1] || "",
        trailWrap: firstMatch[3] || "",
      },
    ];

    let searchFrom = firstMatch.index + firstMatch[0].length;
    for (let idx = 1; idx < family.tokens.length; idx++) {
      const nextRe = family.buildRegex(family.tokens[idx]);
      nextRe.lastIndex = searchFrom;
      const nextMatch = nextRe.exec(line);
      if (!nextMatch) break;

      matches.push({
        start: nextMatch.index,
        end: nextMatch.index + nextMatch[0].length,
        token: nextMatch[2],
        leadWrap: nextMatch[1] || "",
        trailWrap: nextMatch[3] || "",
      });
      searchFrom = nextMatch.index + nextMatch[0].length;
    }

    if (matches.length < 2) continue;

    // Validate item bodies between consecutive markers so we never split inline citations
    // like "(1) හා (2) පමණි" or "(a), (b) යන"
    const bodies = [];
    let hasConjunctionOnly = false;
    for (let i = 0; i < matches.length; i++) {
      const bodyStart = matches[i].end;
      const bodyEnd = i + 1 < matches.length ? matches[i + 1].start : line.length;
      const body = line.slice(bodyStart, bodyEnd).trim();
      bodies.push(body);
      if (i < matches.length - 1 && CONJUNCTION_ONLY_RE.test(body)) {
        hasConjunctionOnly = true;
      }
    }

    if (hasConjunctionOnly) continue;

    // Require meaningful text in items (guards against stray abbreviations)
    const nonEmptyCount = bodies.filter((b) => b.replace(/[*_\s.,;:!?]/g, "").length >= 2).length;
    if (nonEmptyCount < 2) continue;

    return matches;
  }

  return null;
}

/**
 * Unwraps an enclosing bold span (**...** or __...__) around an entire line if present,
 * returning { text, wasWholeLineBold }.
 */
function stripEnclosingBold(line) {
  const trimmed = line.trim();
  for (const marker of ["**", "__"]) {
    if (trimmed.startsWith(marker) && trimmed.endsWith(marker) && trimmed.length > marker.length * 2) {
      const inner = trimmed.slice(marker.length, trimmed.length - marker.length);
      // Ensure this is actually one single outer bold wrapper (no internal marker pairs)
      if (!inner.includes(marker)) {
        return { text: inner.trim(), wasWholeLineBold: true };
      }
    }
  }
  return { text: line, wasWholeLineBold: false };
}

/**
 * Balance dangling ** spans on a single item string so splitting never leaves orphan **.
 */
function cleanDanglingBold(str, wrapContentIfBold = false) {
  const stripped = str.trim();
  const count = (stripped.match(/(?<!\\)\*\*/g) || []).length;
  if (count % 2 === 0) return stripped;

  // Remove a lone trailing or leading unmatched **
  if (stripped.startsWith("**") && !stripped.slice(2).includes("**")) {
    const inner = stripped.slice(2).trim();
    return wrapContentIfBold && inner ? `**${inner}**` : inner;
  }
  if (stripped.endsWith("**") && !stripped.slice(0, -2).includes("**")) {
    const inner = stripped.slice(0, -2).trim();
    return wrapContentIfBold && inner ? `**${inner}**` : inner;
  }
  return stripped;
}

/**
 * Recursively formats inline sequential lists in a single line into clean Markdown blocks.
 */
function splitInlineSequencesInLine(rawLine) {
  // Skip lines that are already explicit Markdown headings, code/quotes/tables, or already list items
  if (/^\s*(?:#{1,6}\s+|>\s+|\||```|[-*+]\s+)/.test(rawLine)) {
    return [rawLine];
  }

  const { text: line, wasWholeLineBold } = stripEnclosingBold(rawLine);

  for (const family of SEQUENCE_FAMILIES) {
    const matches = findSequentialMarkers(line, family);
    if (!matches) continue;

    // If the line already starts with the first marker AND there's only 1 marker per line?
    // (findSequentialMarkers already requires >= 2 markers on the same line, so it's always inline!)
    const result = [];
    const prefix = line.slice(0, matches[0].start).trim();
    if (prefix) {
      result.push(cleanDanglingBold(prefix, wasWholeLineBold));
    }

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const nextStart = i + 1 < matches.length ? matches[i + 1].start : line.length;
      let body = line.slice(m.end, nextStart).trim();
      body = cleanDanglingBold(body, wasWholeLineBold);

      // If marker originally had an opening bold (**a)foo**), preserve bold closure on body
      if ((wasWholeLineBold || (m.leadWrap === "**" && !m.trailWrap)) && body && !body.startsWith("**")) {
        body = cleanDanglingBold(body, true);
        if (!body.startsWith("**")) {
          body = `**${body}**`;
        }
      }

      const formattedMarker = family.formatToken(m.token);
      const itemLine = body ? `${formattedMarker} ${body}` : formattedMarker;

      // Recursively split if the last item (or any item) contains another embedded sequence
      // (e.g., "5.පරිණාමය a)ප්‍රවේණික ... b)...")
      const subParts = splitInlineSequencesInLine(itemLine);
      if (subParts.length > 1) {
        result.push(subParts[0]);
        result.push(...subParts.slice(1));
      } else {
        result.push(itemLine);
      }
    }

    return result;
  }

  return [rawLine];
}

/**
 * Normalizes lines that ALREADY start with "1.ප්‍රජනනය" or "a)ප්‍රවේණික" on separate lines
 * (ensuring a space after the marker and bolding non-<ol> markers like "a)").
 */
function normalizeStandaloneMarkerLine(line) {
  // Don't touch lines already formatted as Markdown lists/headings/quotes
  if (/^\s*(?:[-*+]\s+|#{1,6}\s+|>\s+|\|)/.test(line)) {
    return line;
  }

  // Missing space after "1." at start of line -> "1. foo" (exclude decimals like "1.5 ...")
  const numDot = line.match(/^\s*(\d+\.)([^\s0-9].*)$/);
  if (numDot) {
    return `${numDot[1]} ${numDot[2].trimStart()}`;
  }

  // Standalone "a)foo" / "**a)**foo" / "(a)foo" / "(i)foo" -> "**a)** foo"
  // Guard against prose lists/citations like "(a), (b), (c) ..." or "(1) හා (2) ..."
  const subMarker = line.match(/^\s*(?:\*\*|__)?(\([a-zA-Z0-9ivxIVX]+\)|[a-eA-E]\))(?:\*\*|__)?\s*([^\s].*)$/);
  if (subMarker) {
    const rest = subMarker[2].trimStart();
    if (/^[,;&/\-)]/.test(rest) || /^(?:හා|සහ|හෝ|සමග|යන|and|or)\b/i.test(rest)) {
      return line;
    }
    return `**${subMarker[1]}** ${rest}`;
  }

  return line;
}

const ORDERED_ITEM_RE = /^\s*\d+\.\s+/;
const BULLET_ITEM_RE = /^\s*[-*+]\s+/;
const BOLD_LABEL_LINE_RE = /^\s*\*\*(?:\([a-zA-Z0-9ivxIVX]+\)|[a-eA-E]\)|[a-eA-E]\.|[ivxIVX]+\.)\*\*\s+/;

export function formatQuizMarkdown(rawText) {
  if (typeof rawText !== "string") return "";
  const trimmedInput = rawText.trim();
  if (!trimmedInput) return "";

  // 1. Protect math ($...$, $$...$$), code spans/blocks, markdown links/images, and URLs
  const protectedTokens = [];
  let text = rawText.replace(/\r\n?/g, "\n").replace(PROTECT_PATTERN, (match) => {
    const idx = protectedTokens.length;
    protectedTokens.push(match);
    return `\uE000QMF${idx}\uE001`;
  });

  // 2. Process line by line: split inline sequences & normalize missing marker spaces
  const rawLines = text.split("\n");
  const expandedLines = [];

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      expandedLines.push("");
      continue;
    }

    const parts = splitInlineSequencesInLine(rawLine);
    if (parts.length > 1) {
      for (const p of parts) {
        expandedLines.push(normalizeStandaloneMarkerLine(p));
      }
    } else {
      expandedLines.push(normalizeStandaloneMarkerLine(rawLine));
    }
  }

  // 3. Reassemble lines with clean paragraph / list spacing so Markdown parses every block accurately
  const output = [];
  for (let i = 0; i < expandedLines.length; i++) {
    const curr = expandedLines[i];
    const currIsEmpty = curr.trim() === "";

    if (currIsEmpty) {
      if (output.length > 0 && output[output.length - 1] !== "") {
        output.push("");
      }
      continue;
    }

    if (output.length === 0) {
      output.push(curr);
      continue;
    }

    const prev = output[output.length - 1];
    if (prev === "") {
      output.push(curr);
      continue;
    }

    const prevIsOrdered = ORDERED_ITEM_RE.test(prev);
    const currIsOrdered = ORDERED_ITEM_RE.test(curr);
    const prevIsBullet = BULLET_ITEM_RE.test(prev);
    const currIsBullet = BULLET_ITEM_RE.test(curr);
    const prevIsBoldLabel = BOLD_LABEL_LINE_RE.test(prev);
    const currIsBoldLabel = BOLD_LABEL_LINE_RE.test(curr);

    if ((prevIsOrdered && currIsOrdered) || (prevIsBullet && currIsBullet)) {
      // Consecutive ordered/bullet list items: single newline keeps them in one <ol>/<ul>
      output.push(curr);
    } else if (
      prevIsOrdered ||
      currIsOrdered ||
      prevIsBullet ||
      currIsBullet ||
      prevIsBoldLabel ||
      currIsBoldLabel ||
      MARKDOWN_BLOCK_PREFIX.test(prev) ||
      MARKDOWN_BLOCK_PREFIX.test(curr)
    ) {
      // Transitioning into/out of lists or between bold-labeled sub-items (**a)**, **b)**, ...):
      // blank line prevents CommonMark lazy continuation and separates blocks cleanly
      output.push("");
      output.push(curr);
    } else {
      // Two consecutive plain paragraph lines: preserve explicit single-newline breaks
      output[output.length - 1] = `${prev.replace(/[ ]+$/, "")}  `;
      output.push(curr);
    }
  }

  let formatted = output.join("\n").replace(/\n{3,}/g, "\n\n").trim();

  // 4. Restore protected math, code, and URL tokens
  formatted = formatted.replace(/\uE000QMF(\d+)\uE001/g, (_, idx) => protectedTokens[Number(idx)] ?? "");

  return formatted;
}
