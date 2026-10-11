import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import { api } from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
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

const nextLesson = {
  title: "Cytoplasmic Organelles & Functions",
  duration: "45 min",
  resources: 8,
  unit: "LESSON 4",
};

// const unitProgress = {
//   percent: 45,
//   completed: 3,
//   total: 7,
//   tip: "Keep going! Focus on this unit to complete the Cell Biology unit by Sunday.",
// };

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
  <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition-all duration-200 cursor-pointer group">
    <div
      className={`w-9 h-9 rounded-lg bg-gradient-to-br ${resource.color} flex items-center justify-center flex-shrink-0`}
    >
      <FileText size={16} className="text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[12px] font-semibold text-slate-800 truncate">
        {resource.title}
      </p>
      <p className="text-[10px] text-slate-400">
        {resource.file_type} • {resource.file_size}
      </p>
    </div>
    <button className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-100 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all duration-200 opacity-0 group-hover:opacity-100">
      <a href={resource.file_url}>
        <Download size={13} />
      </a>
    </button>
  </div>
);

const FormatMarkdown = ({ text }) => {
  return (
    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
      {text}
    </ReactMarkdown>
  );
};

// ─── Note Section ─────────────────────────────────────────────────────────────
const NoteSection = ({ note }) => {
  if (note.type === "tip") {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-start gap-2.5">
          <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Star size={11} className="text-white fill-white" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wider mb-1">
              Exam Tip
            </p>
            <p className="text-[13px] text-amber-800 leading-relaxed italic">
              {note.content}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-[15px] font-bold text-slate-800">
        <FormatMarkdown text={note.title} />
      </h3>
      <p className="text-[13px] text-slate-600 leading-relaxed">
        <FormatMarkdown text={note.content_markdown} />
      </p>
      {note.subPoints && (
        <div className="flex gap-4 mt-3">
          <div className="flex-1 bg-slate-50 rounded-xl p-4 space-y-2.5 border border-slate-100">
            {note.subPoints.map((point, i) => (
              <div key={i}>
                <p className="text-[12px] font-bold text-slate-700">
                  {point.label}
                </p>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
          {note.showImage && (
            <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center border border-blue-800/30">
              <div className="text-center">
                <div className="text-4xl mb-1">🔬</div>
                <p className="text-blue-300 text-[9px] font-medium">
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

const UnitProgressWidget = ({progress}) => {
  return (
    <>
         {/* Unit Progress Widget */}
            <div className="bg-gradient-to-br from-[#0B56D2] to-[#1a6cf0] rounded-2xl p-5 text-white shadow-lg shadow-blue-500/25">
              <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-blue-200 mb-3">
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
                    <span className="text-[14px] font-extrabold text-white">
                      {progress.percentage}%
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold text-white leading-none">
                    {progress.completed_lessons}/{progress.total_lessons}
                  </p>
                  <p className="text-[11px] text-blue-200 mt-0.5">Lessons</p>
                </div>
              </div>

              <p className="text-[11px] text-blue-100 leading-relaxed">
                {progress.tip}
              </p>
            </div>
    </>
  )
}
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
  const { lessonId } = useParams();

  useEffect(() => {
    const fetchLessonView = async () => {
      setIsLoading(true);
      try {
        const result = await api.lessonView(lessonId);
        const data = result.data;
        console.log(data)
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

  if (isLoading) {
    return (
      <div>
        <p>Loading Lesson view Please Wait</p>
      </div>
    );
  }
  return (
    <SideBarLayout>
      <div className="min-h-screen font-sans">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium mb-5 flex-wrap">
          <Link
            to="/dashboard"
            className="hover:text-blue-600 transition-colors"
          >
            Dashboard
          </Link>
          <ChevronRight size={11} />
          <Link
            to="/subjectlist"
            className="hover:text-blue-600 transition-colors"
          >
            My Subjects
          </Link>
          <ChevronRight size={11} />
          <Link
            to="/subjecthub"
            className="hover:text-blue-600 transition-colors"
          >
            Biology
          </Link>
          <ChevronRight size={11} />
          <span className="text-[#0B56D2] font-semibold">
            Lesson 3: Cell Division
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">
          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Video Player */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video">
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

            {/* Lesson Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-[1.4rem] font-extrabold text-slate-900 leading-tight">
                  {lessondata.title}
                </h1>
                <div className="flex items-center gap-2 mt-1.5 text-[12px] text-slate-500 flex-wrap">
                  <span className="font-medium">{lessondata.unit_name}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full inline-block" />
                  <span>Instructor: {lessondata.instructor}</span>
                </div>
              </div>
              <button
                onClick={() => setIsCompleted(!isCompleted)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 flex-shrink-0 shadow-md
                  ${
                    isCompleted
                      ? "bg-emerald-500 text-white shadow-emerald-500/25 hover:bg-emerald-600"
                      : "bg-[#0B56D2] text-white shadow-blue-500/25 hover:bg-[#094bc3] hover:shadow-lg hover:-translate-y-0.5"
                  }`}
              >
                <CheckCircle2
                  size={16}
                  className={isCompleted ? "fill-white" : ""}
                />
                {isCompleted ? "Completed!" : "Mark as Completed"}
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
              <div className="flex gap-0 overflow-x-auto">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 px-4 py-3 text-[13px] font-semibold whitespace-nowrap border-b-2 transition-all duration-200
                        ${
                          activeTab === tab.id
                            ? "border-[#0B56D2] text-[#0B56D2]"
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                        }`}
                    >
                      <Icon size={14} />
                      {tab.label}
                      {tab.count && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold
                          ${activeTab === tab.id ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"}`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[300px]">
              {/* LESSON NOTES */}
              {activeTab === "notes" && (
                <div className="space-y-6 pb-8">
                  {lessonNotes.map((note) => (
                    <NoteSection key={note.id} note={note} />
                  ))}
                </div>
              )}

              {/* ANNOTATED PROGRAM */}
              {activeTab === "annotated" && (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                    <FileText size={28} className="text-blue-400" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-700 mb-2">
                    Annotated Program
                  </h3>
                  <p className="text-[13px] text-slate-400 max-w-xs leading-relaxed">
                    The annotated lecture slides and program notes for this
                    lesson will appear here.
                  </p>
                  <button className="mt-5 px-5 py-2.5 bg-[#0B56D2] text-white text-[13px] font-semibold rounded-full hover:bg-[#094bc3] transition-colors shadow-md shadow-blue-500/20">
                    Download Program Notes
                  </button>
                </div>
              )}

              {/* Q&A */}
              {activeTab === "qa" && (
                <div className="space-y-5 pb-8">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                    <p className="text-[12px] font-semibold text-slate-500 mb-2">
                      Ask a Question
                    </p>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0B56D2] to-[#3b82f6] flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                        YP
                      </div>
                      <input
                        type="text"
                        placeholder="Type your question about this lesson..."
                        className="flex-1 text-[13px] border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                      <button className="px-4 py-2 bg-[#0B56D2] text-white text-[12px] font-semibold rounded-lg hover:bg-[#094bc3] transition-colors flex-shrink-0">
                        Post
                      </button>
                    </div>
                  </div>

                  {qaData.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                          {item.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[12px] font-bold text-slate-700">
                              {item.user}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {item.time}
                            </span>
                          </div>
                          <p className="text-[13px] font-semibold text-slate-800">
                            {item.question}
                          </p>
                        </div>
                      </div>
                      <div
                        className="ml-11 bg-slate-50 rounded-lg p-3"
                        style={{ borderLeft: "3px solid #0B56D2" }}
                      >
                        <p className="text-[12px] text-slate-400 font-semibold mb-1">
                          Instructor Answer
                        </p>
                        <p className="text-[12px] text-slate-700 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                      <div className="ml-11 flex items-center gap-3">
                        <button className="flex items-center gap-2 text-[11px] text-slate-400 hover:text-blue-600 transition-colors">
                          <ThumbsUp size={12} /> {item.likes} finds Helpful
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* RESOURCES */}
              {activeTab === "resources" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-8">
                  {resources.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-200 hover:shadow-md transition-all duration-200 cursor-pointer group"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center flex-shrink-0`}
                      >
                        <FileText size={18} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-slate-800 truncate">
                          {r.title}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {r.file_type} • {r.file_size}
                        </p>
                      </div>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-blue-100 text-slate-500 hover:text-blue-700 rounded-lg text-[11px] font-semibold transition-all duration-200">
                        <a
                          href={r.file_url}
                          className="flex gap-2 items-center"
                        >
                          {" "}
                          <Download size={12} /> Download
                        </a>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT SIDEBAR ────────────────────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Resources Widget */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-3">
                Resources
              </h3>
              <div className="space-y-2">
                {resources.map((r) => (
                  <ResourceItem key={r.id} resource={r} />
                ))}
              </div>
            </div>

            {/* Next Up Widget */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                  Next Up
                </h3>
                <Link
                  to="/lessonlist"
                  className="text-[11px] text-[#0B56D2] font-semibold hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="mx-4 mb-4 rounded-xl overflow-hidden border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-200 cursor-pointer group">
                {/* Thumbnail */}
                <div className="relative h-28 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-950 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(16,185,129,0.3),_transparent_60%)]" />
                  <div className="text-center z-10">
                    <div className="text-4xl">🧬</div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                      <Play
                        size={14}
                        className="text-slate-800 ml-0.5"
                        fill="currentColor"
                      />
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {nextLesson.unit}
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 bg-white">
                  <p className="text-[12px] font-bold text-slate-800 leading-snug mb-1.5">
                    {nextLesson.title}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock size={10} />
                      <span>{nextLesson.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen size={10} />
                      <span>{nextLesson.resources} Resources</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
                <UnitProgressWidget progress={unitProgress}/>
       
          </div>
        </div>
      </div>
    </SideBarLayout>
  );
}

