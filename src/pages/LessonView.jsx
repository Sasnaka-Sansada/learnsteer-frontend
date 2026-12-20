import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import "katex/dist/katex.min.css";
import {
  ChevronRight,
  Play,
  CheckCircle2,
  Clock,
  BookOpen,
  MessageSquare,
  FileText,
  Download,
  Star,
  ThumbsUp,
} from "lucide-react";
import PageLoading from "../components/PageLoading";
const LessonHeader = ({ lessondata, isCompleted, setIsCompleted }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <h1
          className="font-heading font-extrabold text-brand-ink leading-tight"
          style={{ fontSize: 26, letterSpacing: "-0.02em" }}
        >
          {lessondata.title}
        </h1>
        <div className="flex items-center gap-2 mt-1.5 text-[13px] font-semibold text-brand-slate flex-wrap">
          {lessondata.unit_name && <span>{lessondata.unit_name}</span>}
          {lessondata.unit_name && lessondata.instructor && (
            <span className="w-1 h-1 bg-brand-slate rounded-full inline-block" />
          )}
          {lessondata.instructor && (
            <span>Instructor: {lessondata.instructor}</span>
          )}
        </div>
      </div>

      <button
        onClick={() => setIsCompleted(!isCompleted)}
        aria-pressed={isCompleted}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold text-white flex-shrink-0 shadow-pill-sm hover:-translate-y-0.5 transition-all duration-200 ${
          isCompleted
            ? "bg-success-fg hover:opacity-90"
            : "bg-brand-ink hover:opacity-90"
        }`}
      >
        <CheckCircle2 size={16} />
        {isCompleted ? "Completed" : "Mark as completed"}
      </button>
    </div>
  );
};
const VideoPlayer = ({ lessondata }) => {
  return (
    <>
      <div className="relative w-full bg-brand-ink rounded-[26px] overflow-hidden shadow-xl aspect-video">
        <iframe
          className="w-full h-full"
          src={lessondata?.video_url}
          title={lessondata?.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </>
  );
};

const Tabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <>
      <div className="border-b border-[#C3C6D7]">
        <div className="flex gap-0 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-[13px] font-bold whitespace-nowrap border-b-2 transition-all duration-200
                        ${
                          activeTab === tab.id
                            ? "border-sky-2 text-sky-2"
                            : "border-transparent text-brand-slate hover:text-brand-ink hover:border-[#C3C6D7]"
                        }`}
              >
                <Icon size={14} />
                {tab.label}
                {tab.count && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold
                          ${activeTab === tab.id ? "bg-sky-2/15 text-sky-2" : "bg-[#EEF1F5] text-brand-slate"}`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
const TabContent = ({
  activeTab,
  lessonNotes,
  qaData,
  resources,
  annotated,
}) => {
  return (
    <>
      <div className="min-h-[300px] pt-6 text-brand-ink">
        {/* LESSON NOTES */}
        {activeTab === "notes" && (
          <div className="space-y-6 pb-8">
            {lessonNotes.map((note, idx) => (
              <NoteSection key={note.id ?? idx} note={note} index={idx} />
            ))}
          </div>
        )}

        {/* ANNOTATED PROGRAM */}
        {activeTab === "annotated" && <Annotatedtab annotated={annotated} />}

        {/* Q&A */}
        {activeTab === "qa" && <QaTab qaData={qaData} />}

        {/* RESOURCES */}
        {activeTab === "resources" && <ResourcesTab resources={resources} />}
      </div>
    </>
  );
};
const QaTab = ({ qaData }) => {
  return (
    <>
      <div className="space-y-5 pb-8">
        <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-5 shadow-sm">
          <p className="text-[11px] font-bold text-brand-slate uppercase tracking-[1.2px] mb-3">
            Ask a Question
          </p>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-sky-2 flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
              YP
            </div>
            <input
              type="text"
              placeholder="Type your question about this lesson..."
              className="flex-1 text-[14px] font-medium text-brand-ink placeholder:text-brand-slate border border-[#C3C6D7] rounded-[13px] px-3 py-2 focus:outline-none focus:border-sky-2 focus:ring-2 focus:ring-sky-2/20 transition-all"
            />
            <button className="px-5 py-2 bg-brand-ink text-white text-[13px] font-bold rounded-full hover:opacity-90 transition-opacity flex-shrink-0">
              Post
            </button>
          </div>
        </div>

        {qaData.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#C3C6D7] rounded-[26px] p-5 shadow-sm space-y-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-ink flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                {item.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[13px] font-bold text-brand-ink">
                    {item.user}
                  </span>
                  <span className="text-[12px] font-medium text-brand-slate">
                    {item.time}
                  </span>
                </div>
                <p className="text-[15px] font-bold text-brand-ink leading-snug">
                  {item.question}
                </p>
              </div>
            </div>
            <div
              className="ml-11 bg-[#F3F3FE] rounded-[13px] p-3"
              style={{ borderLeft: "3px solid #1E78C8" }}
            >
              <p className="text-[11px] text-brand-slate font-bold uppercase tracking-[1.2px] mb-1">
                Instructor Answer
              </p>
              <p className="text-[14px] font-medium text-brand-ink leading-[1.6]">
                {item.answer}
              </p>
            </div>
            <div className="ml-11 flex items-center gap-3">
              <button className="flex items-center gap-2 text-[12px] font-semibold text-brand-slate hover:text-sky-2 transition-colors">
                <ThumbsUp size={12} /> {item.likes} finds Helpful
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
const ResourcesTab = ({ resources }) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-8">
        {resources.map((r) => (
          <div
            key={r.id}
            className="flex items-center gap-3 p-4 bg-white border border-[#C3C6D7] rounded-[13px] hover:border-sky-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-[13px] bg-sky-2 flex items-center justify-center flex-shrink-0">
              <FileText size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-brand-ink truncate">
                {r.title}
              </p>
              <p className="text-[12px] font-medium text-brand-slate">
                {r.file_type} • {r.file_size}
              </p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF1F5] hover:bg-sky-2/15 text-brand-slate hover:text-sky-2 rounded-full text-[12px] font-bold transition-all duration-200">
              <a href={r.file_url} className="flex gap-2 items-center">
                {" "}
                <Download size={12} /> Download
              </a>
            </button>
          </div>
        ))}
      </div>
    </>
  );
};
const Annotatedtab = ({ annotated }) => {
  return (
    <>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-[26px] bg-sky-2/15 flex items-center justify-center mb-4">
          <FileText size={28} className="text-sky-2" />
        </div>
        <h3 className="font-heading text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-2">
          {annotated?.title}
        </h3>
        <p className="text-[15px] font-medium text-brand-slate max-w-xs leading-[1.6]">
          {annotated?.description}
        </p>
        <button className="mt-5 px-6 py-2.5 bg-brand-ink text-white text-[13px] font-bold rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-pill-sm">
          <a href={annotated?.download_url}>Download Program Notes </a>
        </button>
      </div>
    </>
  );
};
//   {
//     id: 1,
//     title: 'Introduction to Mitosis',
//     content:
//       'Mitosis is part of the cell cycle in which replicated chromosomes are separated into two new nuclei. Cell division gives rise to genetically identical cells in which the total number of chromosomes is maintained. Therefore, mitosis is also known as equational division.',
//     type: 'text',
//   },
//   {
//     id: 2,
//     title: 'Phase 1: Interphase',
//     content: 'Before entering mitosis, a cell spends a period of its growth under interphase. It undergoes three phases while in Interphase:',
//     type: 'phase',
//     subPoints: [
//       { label: 'G1 Phase:', desc: 'Period before the synthesis of DNA.' },
//       { label: 'S Phase: Synthesis phase:', desc: 'DNA replication occurs.' },
//       { label: 'G2 Phase:', desc: 'Preparation for cell division.' },
//     ],
//     showImage: true,
//   },
//   {
//     id: 3,
//     title: 'Phase 2: Prophase',
//     content:
//       'Prophase is the first stage of mitosis. The nuclear envelope disappears, and the chromatin condenses into chromosomes. Centrioles move to opposite poles and the spindle fibres begin to form.',
//     type: 'phase',
//   },
//   {
//     id: 4,
//     title: 'Exam Tip',
//     content:
//       'Focus on the condensation of chromatin into visible chromosomes as a key identifier for Prophase in MCQ questions.',
//     type: 'tip',
//   },
// ];

// const qaData = [
//   {
//     id: 1,
//     user: 'Amal P.',
//     avatar: 'AP',
//     question: 'What is the difference between mitosis and meiosis?',
//     answer:
//       'Mitosis produces two identical diploid cells, while meiosis produces four genetically unique haploid cells. Mitosis is for growth and repair, meiosis is for sexual reproduction.',
//     time: '2 days ago',
//     likes: 12,
//   },
//   {
//     id: 2,
//     user: 'Nadeesha K.',
//     avatar: 'NK',
//     question: 'Does cytokinesis always follow mitosis?',
//     answer:
//       'In most cells, yes. However, in some organisms like certain fungi and during early embryonic development, nuclear division can occur without cell division (cytokinesis).',
//     time: '1 week ago',
//     likes: 8,
//   },
// ];

// ─── Resource Item ────────────────────────────────────────────────────────────
const ResourceItem = ({ resource }) => (
  <div className="flex items-center gap-3 p-3 bg-white border border-[#C3C6D7] rounded-[13px] hover:border-sky-2 hover:shadow-sm transition-all duration-200 cursor-pointer group">
    <div className="w-9 h-9 rounded-[13px] bg-sky-2 flex items-center justify-center flex-shrink-0">
      <FileText size={16} className="text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[13px] font-bold text-brand-ink truncate">
        {resource.title}
      </p>
      <p className="text-[11px] font-medium text-brand-slate">
        {resource.file_type} • {resource.file_size}
      </p>
    </div>
    <button className="w-7 h-7 rounded-full bg-[#EEF1F5] hover:bg-sky-2/15 flex items-center justify-center text-brand-slate hover:text-sky-2 transition-all duration-200 opacity-0 group-hover:opacity-100">
      <a href={resource.file_url}>
        <Download size={13} />
      </a>
    </button>
  </div>
);

const NOTE_THEMES = [
  {
    name: "sky",
    bar: "bg-sky-2",
    borderLeft: "border-l-sky-2",
    headerBg: "bg-sky-50/80 border-b border-blue-100",
    titleBg: "bg-sky-50",
    badge: "bg-sky-2 text-white",
    strong: "text-sky-deep bg-sky-1/10",
    blockquoteBorder: "border-sky-2",
    blockquoteBg: "bg-sky-50/80",
    accentText: "text-sky-2",
    subBg: "bg-sky-50/60 border-blue-100",
  },
  {
    name: "emerald",
    bar: "bg-emerald-500",
    borderLeft: "border-l-emerald-500",
    headerBg: "bg-emerald-50/80 border-b border-emerald-200/70",
    titleBg: "bg-emerald-50",
    badge: "bg-emerald-600 text-white",
    strong: "text-emerald-800 bg-emerald-500/10",
    blockquoteBorder: "border-emerald-500",
    blockquoteBg: "bg-emerald-50/80",
    accentText: "text-emerald-600",
    subBg: "bg-emerald-50/60 border-emerald-200/70",
  },
  {
    name: "violet",
    bar: "bg-violet-500",
    borderLeft: "border-l-violet-500",
    headerBg: "bg-violet-500/[0.08] border-b border-violet-500/20",
    titleBg: "bg-violet-500/[0.10]",
    badge: "bg-violet-600 text-white",
    strong: "text-violet-700 bg-violet-500/10",
    blockquoteBorder: "border-violet-500",
    blockquoteBg: "bg-violet-500/[0.07]",
    accentText: "text-violet-600",
    subBg: "bg-violet-500/[0.06] border-violet-500/20",
  },
  {
    name: "amber",
    bar: "bg-amber-500",
    borderLeft: "border-l-amber-500",
    headerBg: "bg-amber-50/80 border-b border-amber-200/80",
    titleBg: "bg-amber-50",
    badge: "bg-amber-500 text-white",
    strong: "text-amber-700 bg-amber-500/15",
    blockquoteBorder: "border-amber-500",
    blockquoteBg: "bg-amber-50/80",
    accentText: "text-amber-700",
    subBg: "bg-amber-50/60 border-amber-200/70",
  },
  {
    name: "rose",
    bar: "bg-rose-500",
    borderLeft: "border-l-rose-500",
    headerBg: "bg-rose-50/80 border-b border-rose-200/80",
    titleBg: "bg-rose-50",
    badge: "bg-rose-600 text-white",
    strong: "text-rose-800 bg-rose-500/10",
    blockquoteBorder: "border-rose-500",
    blockquoteBg: "bg-rose-50/80",
    accentText: "text-rose-600",
    subBg: "bg-rose-50/60 border-rose-200/70",
  },
  {
    name: "indigo",
    bar: "bg-indigo-500",
    borderLeft: "border-l-indigo-500",
    headerBg: "bg-indigo-500/[0.08] border-b border-indigo-500/20",
    titleBg: "bg-indigo-500/[0.10]",
    badge: "bg-indigo-600 text-white",
    strong: "text-indigo-600 bg-indigo-500/10",
    blockquoteBorder: "border-indigo-500",
    blockquoteBg: "bg-indigo-500/[0.07]",
    accentText: "text-indigo-600",
    subBg: "bg-indigo-500/[0.06] border-indigo-500/20",
  },
];

const LEADING_NUMBER_RE = /^\s*(\d{1,2})\s*([.)])(?=\s|$)/;

const ListDepthContext = React.createContext(0);

const BLOCK_TAGS = new Set(["ol", "ul", "table", "pre", "blockquote"]);

const isBlockElement = (el) => {
  if (!React.isValidElement(el)) return false;
  const tag =
    el.props?.node?.tagName ?? (typeof el.type === "string" ? el.type : null);
  return BLOCK_TAGS.has(tag);
};

const OrderedList = ({ node, start, children, theme }) => {
  const depth = useContext(ListDepthContext);
  const rawStart = start ?? node?.properties?.start;
  const parsedStart = Number(rawStart);
  const startNumber =
    Number.isFinite(parsedStart) && parsedStart > 0 ? parsedStart : 1;

  const badgeClass = depth > 0 ? "bg-red-600 text-white" : theme.badge;

  const rawItems = React.Children.toArray(children).filter((child) =>
    React.isValidElement(child)
  );
  const items = [];
  let nextNumber = startNumber;
  for (const child of rawItems) {
    const rawVal = child.props?.value;
    const parsedVal = Number(rawVal);
    const itemValue =
      rawVal !== undefined &&
      rawVal !== "" &&
      Number.isFinite(parsedVal) &&
      parsedVal > 0
        ? parsedVal
        : nextNumber;
    items.push({ child, itemValue });
    nextNumber = itemValue + 1;
  }

  return (
    <ol
      start={startNumber}
      className={`list-none pl-0 space-y-2 ${depth > 0 ? "my-2" : "my-3"}`}
    >
      {items.map(({ child, itemValue }, idx) => {
        const isNumberedTitle =
          depth === 0 && itemValue >= 1 && itemValue <= 30;
        const rawChildren = React.Children.toArray(child.props.children);
        const firstBlockIdx = rawChildren.findIndex(isBlockElement);
        const titleChildren =
          firstBlockIdx === -1 ? rawChildren : rawChildren.slice(0, firstBlockIdx);
        const nestedChildren =
          firstBlockIdx === -1 ? [] : rawChildren.slice(firstBlockIdx);

        return (
          <li
            key={child.key ?? idx}
            value={itemValue}
            className="font-sinhala text-[15px] leading-[1.75] text-brand-ink/90"
          >
            <div
              className={`flex items-start gap-2.5 w-full ${
                isNumberedTitle
                  ? `${theme.titleBg} px-3 py-1.5 rounded-md`
                  : ""
              }`}
            >
              <span
                className={`inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-lg text-[12px] font-extrabold flex-shrink-0 mt-0.5 shadow-2xs ${badgeClass}`}
              >
                {itemValue}
              </span>
              <div className="flex-1 min-w-0 [&_p]:my-0">{titleChildren}</div>
            </div>
            {nestedChildren.length > 0 && (
              <div className={`${isNumberedTitle ? "pl-11" : "pl-9"} mt-1`}>
                <ListDepthContext.Provider value={depth + 1}>
                  {nestedChildren}
                </ListDepthContext.Provider>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
};

const UnorderedList = ({ children }) => {
  const depth = useContext(ListDepthContext);
  return (
    <ul className="list-disc pl-6 space-y-1.5 my-3 marker:text-sky-2 marker:text-base">
      <ListDepthContext.Provider value={depth + 1}>
        {children}
      </ListDepthContext.Provider>
    </ul>
  );
};

const hasLeadingNumber = (children) => {
  const arr = React.Children.toArray(children);
  if (arr.length === 0 || typeof arr[0] !== "string") return false;
  const match = arr[0].match(LEADING_NUMBER_RE);
  if (!match) return false;
  const num = Number(match[1]);
  return Number.isFinite(num) && num >= 1 && num <= 30;
};

const highlightLeadingNumber = (children, theme) => {
  const arr = React.Children.toArray(children);
  if (arr.length === 0 || typeof arr[0] !== "string") return children;

  const match = arr[0].match(LEADING_NUMBER_RE);
  if (!match) return children;

  const num = Number(match[1]);
  if (!Number.isFinite(num) || num < 1 || num > 30) return children;

  const remainder = arr[0].slice(match[0].length).replace(/^\s+/, "");
  return (
    <>
      <span
        className={`inline-flex items-center justify-center min-w-[24px] h-[22px] px-1.5 mr-2 rounded-md text-[12px] font-extrabold align-middle leading-none shadow-2xs ${theme.badge}`}
      >
        {num}
      </span>
      {remainder}
      {arr.slice(1)}
    </>
  );
};

const FormatMarkdown = ({ text, theme = NOTE_THEMES[0], inline = false }) => {
  const cleanText = (text || "")
    .replace(/<p>\s*\uFFFC\s*<\/p>/g, "") // Removes the empty <p>￼</p> wrapper
    .replace(/\uFFFC/g, "");

  if (!cleanText.trim()) return null;

  const components = {
    h1: ({ children }) => {
      const isNumbered = hasLeadingNumber(children);
      return (
        <h1
          className={`font-heading text-[24px] sm:text-[26px] font-black text-brand-ink mt-5 mb-3 leading-snug ${
            isNumbered
              ? `${theme.titleBg} px-3 py-1.5 rounded-md`
              : "border-b-2 border-sky-2/25 pb-1.5"
          }`}
        >
          {highlightLeadingNumber(children, theme)}
        </h1>
      );
    },
    h2: ({ children }) => {
      const isNumbered = hasLeadingNumber(children);
      return (
        <h2
          className={`font-heading text-[21px] sm:text-[22px] font-extrabold ${theme.accentText} flex items-center gap-2 mt-5 mb-2.5 leading-snug ${
            isNumbered ? `${theme.titleBg} px-3 py-1.5 rounded-md` : ""
          }`}
        >
          <span
            className={`w-1.5 h-5 rounded-full ${theme.bar} flex-shrink-0`}
            aria-hidden="true"
          />
          <span>{highlightLeadingNumber(children, theme)}</span>
        </h2>
      );
    },
    h3: ({ children }) => {
      const isNumbered = hasLeadingNumber(children);
      return (
        <h3
          className={`font-sinhala text-[19px] sm:text-[20px] font-black text-indigo-600 mt-5 mb-2.5 leading-snug ${
            isNumbered ? `${theme.titleBg} px-3 py-1.5 rounded-md` : ""
          }`}
        >
          {highlightLeadingNumber(children, theme)}
        </h3>
      );
    },
    h4: ({ children }) => {
      const isNumbered = hasLeadingNumber(children);
      return (
        <h4
          className={`text-[13px] font-extrabold uppercase tracking-wider text-emerald-600 mt-3 mb-1.5 ${
            isNumbered ? `${theme.titleBg} px-3 py-1.5 rounded-md` : ""
          }`}
        >
          {highlightLeadingNumber(children, theme)}
        </h4>
      );
    },
    p: ({ children }) => {
      if (inline) return <span>{children}</span>;
      const isNumbered = hasLeadingNumber(children);
      return (
        <p
          className={`font-sinhala text-[15px] leading-[1.78] text-brand-ink/90 my-2 first:mt-0 last:mb-0 ${
            isNumbered ? `${theme.titleBg} px-3 py-1.5 rounded-md` : ""
          }`}
        >
          {highlightLeadingNumber(children, theme)}
        </p>
      );
    },
    strong: ({ children }) => (
      <strong className={`font-extrabold px-1 py-0.5 rounded-md ${theme.strong}`}>
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className="italic font-semibold text-violet-600">{children}</em>
    ),
    mark: ({ children }) => (
      <mark className="bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded-md font-semibold">
        {children}
      </mark>
    ),
    ul: (props) => <UnorderedList {...props} />,
    ol: (props) => <OrderedList {...props} theme={theme} />,
    li: ({ children }) => (
      <li className="font-sinhala text-[15px] leading-[1.75] text-brand-ink/90 pl-1">
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className={`my-4 rounded-xl border-l-4 ${theme.blockquoteBorder} ${theme.blockquoteBg} px-4 py-3 text-brand-ink shadow-2xs [&_p]:my-1`}
      >
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200/80 font-mono text-[13px] font-semibold">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="my-4 rounded-2xl bg-brand-ink text-sky-100 p-4 overflow-x-auto text-[13px] font-mono leading-relaxed shadow-sm border border-white/10">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto rounded-2xl border border-[#C3C6D7] shadow-2xs">
        <table className="w-full text-left border-collapse text-[13.5px]">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-gradient-to-r from-brand-ink to-sky-deep text-white">
        {children}
      </thead>
    ),
    th: ({ children }) => (
      <th className="px-4 py-2.5 font-extrabold tracking-wide text-xs uppercase border-b border-white/15">
        {children}
      </th>
    ),
    tr: ({ children }) => (
      <tr className="even:bg-sky-50/50 hover:bg-sky-1/10 transition-colors">
        {children}
      </tr>
    ),
    td: ({ children }) => (
      <td className="font-sinhala px-4 py-2.5 text-brand-ink border-t border-slate-100 align-top">
        {children}
      </td>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target={href && /^https?:\/\//.test(href) ? "_blank" : undefined}
        rel={href && /^https?:\/\//.test(href) ? "noreferrer" : undefined}
        className="text-sky-2 font-semibold underline decoration-sky-1/60 underline-offset-2 hover:text-sky-deep transition-colors"
      >
        {children}
      </a>
    ),
    hr: () => (
      <hr className="my-5 h-[2px] border-0 bg-gradient-to-r from-transparent via-sky-2/35 to-transparent" />
    ),
    img: ({ src, alt }) => (
      <img
        src={src}
        alt={alt || "Lesson diagram"}
        className="my-4 rounded-2xl border border-[#E2E8F0] shadow-sm max-w-full h-auto mx-auto bg-white p-1.5"
      />
    ),
  };

  const Wrapper = inline ? "span" : "div";

  return (
    <Wrapper className="[&_pre_code]:bg-transparent [&_pre_code]:text-inherit [&_pre_code]:border-0 [&_pre_code]:p-0 [&_pre_code]:text-[13px] [&_.katex-display]:bg-indigo-500/[0.07] [&_.katex-display]:border [&_.katex-display]:border-indigo-500/20 [&_.katex-display]:rounded-xl [&_.katex-display]:py-3 [&_.katex-display]:px-4 [&_.katex-display]:overflow-x-auto [&_.katex-display]:my-4">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[
          rehypeRaw,
          [
            rehypeKatex,
            {
              strict: "ignore",
              throwOnError: false,
            },
          ],
        ]}
        components={components}
      >
        {cleanText}
      </ReactMarkdown>
    </Wrapper>
  );
};

// ─── Note Section ─────────────────────────────────────────────────────────────
const NoteSection = ({ note, index = 0 }) => {
  const theme = NOTE_THEMES[index % NOTE_THEMES.length];
  const noteContent = note.content_markdown ?? note.content ?? "";

  if (note.type === "tip") {
    return (
      <div className="bg-amber-50/90 border border-amber-200 border-l-4 border-l-coral rounded-2xl p-4 sm:p-5 shadow-2xs">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-coral to-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
            <Star size={14} className="text-white fill-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-extrabold text-amber-700 uppercase tracking-[1.2px] mb-1.5">
              {note.title || "Exam Tip"}
            </p>
            <FormatMarkdown text={noteContent} theme={NOTE_THEMES[3]} />
          </div>
        </div>
      </div>
    );
  }

  const titleMatch =
    typeof note.title === "string"
      ? note.title.match(LEADING_NUMBER_RE)
      : null;
  const titleNum = titleMatch ? Number(titleMatch[1]) : null;
  const hasLeadingTitleNum =
    Number.isFinite(titleNum) && titleNum >= 1 && titleNum <= 30;
  const displayBadge = hasLeadingTitleNum
    ? String(titleNum).padStart(2, "0")
    : String(index + 1).padStart(2, "0");
  const displayTitle = hasLeadingTitleNum
    ? note.title.slice(titleMatch[0].length).replace(/^\s+/, "")
    : note.title;

  return (
    <article
      className={`bg-white border border-[#E2E8F0] border-l-4 ${theme.borderLeft} rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200`}
    >
      {note.title && (
        <header className={`px-5 py-3.5 flex items-center gap-3 ${theme.headerBg}`}>
          <span
            className={`inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-lg text-[11px] font-extrabold tracking-wide flex-shrink-0 ${theme.badge}`}
          >
            {displayBadge}
          </span>
          <h3 className="font-heading text-[17px] font-extrabold tracking-[-0.01em] text-brand-ink leading-snug min-w-0">
            <FormatMarkdown text={displayTitle} theme={theme} inline />
          </h3>
        </header>
      )}

      <div className="p-5 space-y-4">
        {noteContent && <FormatMarkdown text={noteContent} theme={theme} />}

        {Array.isArray(note.subPoints) && note.subPoints.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 mt-3">
            <div className={`flex-1 rounded-2xl p-4 space-y-2.5 border ${theme.subBg}`}>
              {note.subPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5 ${theme.badge}`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className={`text-[13.5px] font-extrabold ${theme.accentText}`}>
                      {point.label}
                    </p>
                    <p className="font-sinhala text-[13.5px] font-medium text-brand-slate mt-0.5 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {note.showImage && (
              <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-brand-ink flex items-center justify-center border border-white/10">
                <div className="text-center">
                  <div className="text-4xl mb-1">🔬</div>
                  <p className="text-white/75 text-[10px] font-semibold">
                    Interphase
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const UnitProgressWidget = ({ progress }) => {
  if(!progress) return;
  return (
    <>
      {/* Unit Progress Widget */}
      <div className="bg-brand-ink rounded-[26px] p-5 text-white shadow-lg">
        <h3 className="text-[11px] font-bold uppercase tracking-[1.2px] text-white/75 mb-3">
          Unit Progress
        </h3>

        {/* Circular Progress */}
        <div className="flex items-center gap-4 mb-3">
          <div className="relative w-16 h-16 flex-shrink-0">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="6"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 26}`}
                strokeDashoffset={`${2 * Math.PI * 26 * (1 - progress.percentage / 100)}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-[14px] font-extrabold tracking-[-0.02em] text-white">
                {progress.percentage}%
              </span>
            </div>
          </div>
          <div>
            <p className="font-heading text-[24px] font-extrabold tracking-[-0.02em] text-white leading-none">
              {progress.completed_lessons}/{progress.total_lessons}
            </p>
            <p className="text-[12px] font-medium text-white/75 mt-1">
              Lessons
            </p>
          </div>
        </div>

        <p className="text-[13px] font-medium text-white/75 leading-[1.6]">
          {progress.tip}
        </p>
      </div>
    </>
  );
};
const NextUpWidget = ({ next }) => {
  if(!next) return;
  return (
    <>
      <div className="bg-white border border-[#C3C6D7] rounded-[26px] overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h3 className="text-[11px] font-bold text-brand-slate uppercase tracking-[1.2px]">
            Next Up
          </h3>
          <Link
            to="/lessonlist"
            className="text-[12px] text-sky-2 font-bold hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="mx-5 mb-5 rounded-[13px] overflow-hidden border border-[#C3C6D7] hover:border-sky-2 hover:shadow-md transition-all duration-200 cursor-pointer group">
          {/* Thumbnail */}
          <div className="relative h-28 bg-brand-ink flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-white/[0.04]" />
            <div className="text-center z-10">
              <div className="text-4xl">🧬</div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                <Play
                  size={14}
                  className="text-brand-ink ml-0.5"
                  fill="currentColor"
                />
              </div>
            </div>
            <div className="absolute top-2 left-2 bg-sky-2 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-[1.2px]">
              {next.unit}
            </div>
          </div>

          {/* Info */}
          <div className="p-3 bg-white">
            <p className="text-[14px] font-bold text-brand-ink leading-snug mb-1.5">
              {next.title}
            </p>
            <div className="flex items-center gap-3 text-[12px] font-medium text-brand-slate">
              <div className="flex items-center gap-1">
                <Clock size={10} />
                <span>{next.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen size={10} />
                <span>{next.resources_count} Resources</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// ─── Tabs ─────────────────────────────────────────────────────────────────────
// The API supplies tab metadata; map its icon names to local Lucide components.
const TAB_ICONS = { BookOpen, FileText, MessageSquare, Download };

// ─── LessonView Page ──────────────────────────────────────────────────────────
export default function LessonView() {
  const [activeTab, setActiveTab] = useState("notes");
  const [isCompleted, setIsCompleted] = useState(false);
  const [lessondata, setlessondata] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [resources, setResources] = useState([]);
  const [lessonNotes, setLessonNotes] = useState([]);
  const [qaData, setQaData] = useState([]);
  const [TABS, setTABS] = useState([]);
  const [unitProgress, setUnitProgress] = useState(null);
  const [nextLesson, setNextLesson] = useState(null);
  const [annotated, setAnnotated] = useState(null);
  const { lessonId } = useParams();

  useEffect(() => {
    const fetchLessonView = async () => {
      setIsLoading(true);
      try {
        const result = await api.lessonView(lessonId);
        const data = result.data;
        console.log(data);
        setlessondata(data);
        setResources(Array.isArray(data.resources) ? data.resources : []);
        setLessonNotes(Array.isArray(data.notes) ? data.notes : []);
        setQaData(Array.isArray(data.qa) ? data.qa : []);
        setTABS(
          Array.isArray(data.tabs)
            ? data.tabs.map((tab) => ({
                ...tab,
                icon: TAB_ICONS[tab.icon] ?? TAB_ICONS[tab.id] ?? FileText,
              }))
            : [],
        );
        setUnitProgress(data.unit_progress);
        setNextLesson(data.next_up);
        setAnnotated(data.Annotatedtab);
      } catch (error) {
        console.error("Error Fetching Lesson View", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (lessonId) {
      fetchLessonView();
    }
  }, [lessonId]);

  // if (isLoading) {
  //   return (
  //     <div>
  //       <p>Loading Lesson view Please Wait</p>
  //     </div>
  //   );
  // }
  return (
    <div className="min-h-screen font-sans">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-[13px] text-brand-slate font-semibold mb-5 flex-wrap">
        <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={12} />
        <Link to="/subjectlist" className="hover:text-sky-2 transition-colors">
          My Subjects
        </Link>
        <ChevronRight size={12} />
        <Link to="/subjecthub" className="hover:text-sky-2 transition-colors">
          Biology
        </Link>
        <ChevronRight size={12} />
        <span className="text-sky-2 font-bold">Lesson 3: Cell Division</span>
      </div>
      {isLoading ? (
        <PageLoading
          message={"Loading Lesson view Please Wait"}
          className="h-screen"
        />
      ) : (
        //  {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-6">
          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div className="flex flex-col gap-5 min-w-0">
            {/* Video Player */}
            <VideoPlayer lessondata={lessondata} />
            {/* Lesson Header */}
            <LessonHeader
              lessondata={lessondata}
              isCompleted={isCompleted}
              setIsCompleted={setIsCompleted}
            />
            {/* Tabs */}
            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabs={TABS}
            />

            {/* Tab Content */}
            <TabContent
              activeTab={activeTab}
              lessonNotes={lessonNotes}
              qaData={qaData}
              resources={resources}
              annotated={annotated}
            />
          </div>

          {/* ── RIGHT SIDEBAR ────────────────────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Resources Widget */}
            <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-5 shadow-sm">
              <h3 className="text-[11px] font-bold text-brand-slate uppercase tracking-[1.2px] mb-3">
                Resources
              </h3>
              <div className="space-y-2">
                {resources.map((r) => (
                  <ResourceItem key={r.id} resource={r} />
                ))}
              </div>
            </div>

            {/* Next Up Widget */}

            <NextUpWidget next={nextLesson} />
            <UnitProgressWidget progress={unitProgress} />
          </div>
        </div>
      )}
    </div>
  );
}
