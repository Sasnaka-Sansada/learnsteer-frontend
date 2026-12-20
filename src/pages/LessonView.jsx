import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import { api } from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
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

// ─── Mock Data ────────────────────────────────────────────────────────────────
// const lessondata = {
//   title: 'Cell Division: Mitosis',
//   unit: 'Unit 01: Cell Biology',
//   instructor: 'Dr. S. Perera',
//   videoUrl: 'https://www.youtube.com/embed/fJfTDc3WzQ8?si=RiUL7S5QrngP6anM',
// };

// const resources = [
//   { id: 1, title: 'Mitosis Diagram Pack', size: '4.2 MB', type: 'PDF', color: 'from-red-500 to-rose-600' },
//   { id: 2, title: 'Full Unit Notes', size: '1.11 MB', type: 'DOCX', color: 'from-blue-500 to-indigo-600' },
//   { id: 3, title: 'Practice MCQ Set', size: '389 KB', type: 'PDF', color: 'from-emerald-500 to-teal-600' },
// ];

// const nextLesson = {
//   title: "Cytoplasmic Organelles & Functions",
//   duration: "45 min",
//   resources: 8,
//   unit: "LESSON 4",
// };

// const unitProgress = {
//   percent: 45,
//   completed: 3,
//   total: 7,
//   tip: "Keep going! Focus on this unit to complete the Cell Biology unit by Sunday.",
// };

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
            {lessonNotes.map((note) => (
              <NoteSection key={note.id} note={note} />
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
// const lessonNotes = [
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

const FormatMarkdown = ({ text }) => {
  const cleanText = (text || "")
    .replace(/<p>\s*\uFFFC\s*<\/p>/g, "") // Removes the empty <p>￼</p> wrapper
    .replace(/\uFFFC/g, "")
  return (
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
    >
      {cleanText}
    </ReactMarkdown>
  );
};

// ─── Note Section ─────────────────────────────────────────────────────────────
const NoteSection = ({ note }) => {
  if (note.type === "tip") {
    return (
      <div className="bg-[#FFB25A]/[0.16] border border-[#FFB25A]/40 rounded-[13px] p-4">
        <div className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-coral flex items-center justify-center flex-shrink-0 mt-0.5">
            <Star size={11} className="text-white fill-white" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-[#B05E12] uppercase tracking-[1.2px] mb-1">
              Exam Tip
            </p>
            <p className="text-[15px] font-medium text-brand-ink leading-[1.6]">
              {note.content}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="font-heading text-[17px] font-extrabold tracking-[-0.01em] text-brand-ink">
        <FormatMarkdown text={note.title} />
      </h3>
      <div className="prose prose-sm max-w-none text-[15px] text-brand-slate leading-[1.6] prose-headings:text-brand-ink prose-headings:font-heading prose-strong:text-brand-ink ">
        <FormatMarkdown text={note.content_markdown} />
      </div>
      {note.subPoints && (
        <div className="flex gap-4 mt-3">
          <div className="flex-1 bg-[#F3F3FE] rounded-[13px] p-4 space-y-3 border border-[#C3C6D7]">
            {note.subPoints.map((point, i) => (
              <div key={i}>
                <p className="text-[13px] font-bold text-brand-ink">
                  {point.label}
                </p>
                <p className="text-[13px] font-medium text-brand-slate mt-0.5 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
          {note.showImage && (
            <div className="w-32 h-32 rounded-[13px] overflow-hidden flex-shrink-0 bg-brand-ink flex items-center justify-center border border-white/10">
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
  );
};

const UnitProgressWidget = ({ progress }) => {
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
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">
          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div className="flex flex-col gap-5">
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
