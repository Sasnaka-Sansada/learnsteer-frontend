import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkBreaks from "remark-breaks";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { cleanQuizText } from "../../utils/quizText";

// Each <br> is followed by a "\n" text node. Inside a `whitespace-pre-line`
// box that newline shows as a second line break, so drop it (it is invisible
// everywhere else).
function rehypeDropNewlineAfterBreak() {
  const walk = (node) => {
    if (!Array.isArray(node.children)) return;
    node.children = node.children.filter(
      (child, i, list) =>
        !(
          child.type === "text" &&
          child.value === "\n" &&
          list[i - 1]?.type === "element" &&
          list[i - 1].tagName === "br"
        )
    );
    node.children.forEach(walk);
  };
  return walk;
}

const REMARK_PLUGINS = [remarkMath, remarkBreaks];
const REHYPE_PLUGINS = [
  rehypeDropNewlineAfterBreak,
  [
    rehypeKatex,
    {
      strict: "ignore",
      throwOnError: false,
    },
  ],
];

// Paragraphs become spans so inline text (e.g. next to a label) gets no block margins.
const INLINE_COMPONENTS = {
  p: ({ children }) => <span>{children}</span>,
};

/**
 * Shared renderer for quiz questions, options and explanations.
 * kind: 'question' | 'option' | 'explanation' (passed to cleanQuizText).
 */
const QuizMarkdown = ({ text, className = "", inline = false, kind = "question" }) => {
  if (!text) return null;
  const Wrapper = inline ? "span" : "div";
  return (
    <Wrapper className={className || undefined}>
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        rehypePlugins={REHYPE_PLUGINS}
        components={inline ? INLINE_COMPONENTS : undefined}
      >
        {cleanQuizText(text, kind)}
      </ReactMarkdown>
    </Wrapper>
  );
};

export default QuizMarkdown;
