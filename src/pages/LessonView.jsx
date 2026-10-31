import React, { useEffect, useState, useRef } from "react";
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
  Send,
  Paperclip,
  Smile,
  AtSign,
  Search,
  Flame,
  CheckCheck,
  MoreVertical,
  X,
  File,
  CornerDownRight,
  Sparkles,
  MessageCircle,
  Share2,
  Plus,
  HelpCircle,
  Check,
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
  lessondata,
  promptToDiscuss,
  setPromptToDiscuss,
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

        {/* Q&A / DISCUSSION */}
        {activeTab === "qa" && (
          <QaTab
            qaData={qaData}
            lessondata={lessondata}
            promptToDiscuss={promptToDiscuss}
            setPromptToDiscuss={setPromptToDiscuss}
          />
        )}

        {/* RESOURCES */}
        {activeTab === "resources" && <ResourcesTab resources={resources} />}
      </div>
    </>
  );
};

// ─── Q&A / Lesson Discussion Component ──────────────────────────────────────────
const TOP_WEEKLY_DISCUSSIONS = [
  {
    id: "top-1",
    text: "Share your best study habits or learn from others. How do you stay focused during study sessions?",
    tag: "Study Focus",
  },
  {
    id: "top-2",
    text: "Seek feedback on your recent assignment. Share challenges you faced and ask for suggestions for improvement.",
    tag: "Assignment",
  },
  {
    id: "top-3",
    text: "Recommend and discuss a book or article related to course material. What insights did you gain?",
    tag: "Reading List",
  },
];

const INITIAL_MESSAGES = [
  {
    id: "m-1",
    user: "Shanuka Lakshan",
    avatar: "SL",
    avatarBg: "bg-[#EEF2F6] text-brand-slate",
    role: "student",
    isOnline: true,
    time: "10:24 AM",
    date: "Today, 22 October",
    text: "If I walk 3 m east and then 4 m north, is my displacement 7 m? I'm mixing up distance and displacement.",
    likes: 2,
    hasLiked: false,
    reactions: [{ emoji: "👍", count: 2, userReacted: false }],
    isCurrentUser: false,
    repliesCount: 0,
    replies: [],
  },
  {
    id: "m-2",
    user: "Nethmi Silva",
    avatar: "NS",
    avatarBg: "bg-[#F3E8FF] text-[#7E22CE]",
    role: "student",
    isOnline: false,
    time: "10:26 AM",
    date: "Today, 22 October",
    text: "7 m is the distance! For displacement, draw a straight arrow from your starting point to your final position.",
    likes: 3,
    hasLiked: false,
    reactions: [{ emoji: "💡", count: 3, userReacted: false }],
    isCurrentUser: false,
    repliesCount: 0,
    replies: [],
  },
  {
    id: "m-3",
    user: "Ms. Perera",
    avatar: "AP",
    avatarBg: "bg-sky-2 text-white ring-2 ring-sky-2/20",
    role: "Teacher",
    isOnline: true,
    time: "10:28 AM",
    date: "Today, 22 October",
    text: "Exactly, Nethmi. The vectors form a right triangle: |s| = √(3² + 4²) = 5 m, at 53.1° north of east. Displacement includes direction, too.",
    likes: 4,
    hasLiked: false,
    reactions: [{ emoji: "👍", count: 4, userReacted: false }],
    attachment: {
      name: "Vectors — worked examples.pdf",
      type: "PDF",
      size: "240 KB",
      pages: "3 pages",
      url: "#",
    },
    isCurrentUser: false,
    repliesCount: 3,
    replies: [
      {
        id: "rep-1",
        user: "Robert Fox",
        avatar: "RF",
        avatarBg: "bg-[#FEF3C7] text-[#92400E]",
        time: "10:30 AM",
        text: "Great question! For performance optimization, start with React DevTools Profiler.",
      },
      {
        id: "rep-2",
        user: "Courtney Henry",
        avatar: "CH",
        avatarBg: "bg-[#D1FAE5] text-[#065F46]",
        time: "11:30 AM",
        text: "Also check out React.memo and useMemo. They've saved me so many times!",
      },
      {
        id: "rep-3",
        user: "Albert Flores",
        avatar: "AF",
        avatarBg: "bg-[#E0E7FF] text-[#3730A3]",
        time: "12:30 PM",
        text: "Component composition is key. Break things down into smaller, focused components. Also consider using children.",
      },
    ],
  },
  {
    id: "m-4",
    user: "You",
    avatar: "YP",
    avatarBg: "bg-brand-ink text-white",
    role: "you",
    isOnline: true,
    time: "10:30 AM",
    date: "Today, 22 October",
    text: "Got it — 7 m travelled, but 5 m displacement at 53.1° north of east. Thanks for clearing that up!",
    likes: 1,
    hasLiked: false,
    reactions: [],
    seenBy: 8,
    isCurrentUser: true,
    repliesCount: 0,
    replies: [],
  },
];

const isForumEnabled = (() => {
  const forumVal = import.meta.env.FORUM ?? import.meta.env.VITE_FORUM;
  if (typeof forumVal === "boolean") return forumVal;
  if (typeof forumVal === "string") {
    return forumVal.trim().toLowerCase() === "true" || forumVal.trim() === "1";
  }
  return false;
})();

const QaComingSoon = () => {
  return (
    <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-6 sm:p-12 shadow-sm text-center relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-b from-[#E0F2FE]/50 to-transparent blur-2xl -z-0 pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[12px] font-bold bg-[#E0F2FE] text-sky-2 border border-[#BAE6FD] shadow-xs mb-6">
          <Sparkles size={13} className="text-sky-2" />
          <span>Feature In Development</span>
        </div>

        {/* Feature Icon Graphic */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#E0F2FE] via-[#BAE6FD]/40 to-white border border-[#BAE6FD] flex items-center justify-center text-sky-2 shadow-inner">
            <MessageSquare size={36} className="text-sky-2" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand-ink text-white flex items-center justify-center shadow-md border-2 border-white">
            <Clock size={13} />
          </div>
        </div>

        {/* Title */}
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight mb-3">
          Discussion Forum Coming Soon
        </h2>

        {/* Description */}
        <p className="text-[14px] sm:text-[15px] font-medium text-brand-slate leading-relaxed mb-8">
          We are currently working on an interactive discussion space for this lesson. Soon you will be able to ask questions, discuss complex topics with classmates, and receive direct answers from your instructor.
        </p>

        {/* Sneak peek feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full text-left mb-8">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] p-4 transition-all hover:border-[#BAE6FD] hover:bg-white hover:shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-sky-2 flex items-center justify-center mb-3">
              <MessageCircle size={16} />
            </div>
            <h4 className="text-[13px] font-bold text-brand-ink mb-1">Peer Discussions</h4>
            <p className="text-[11.5px] font-medium text-brand-slate leading-relaxed">
              Ask questions and collaborate with fellow students.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] p-4 transition-all hover:border-[#BAE6FD] hover:bg-white hover:shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <CheckCircle2 size={16} />
            </div>
            <h4 className="text-[13px] font-bold text-brand-ink mb-1">Teacher Answers</h4>
            <p className="text-[11.5px] font-medium text-brand-slate leading-relaxed">
              Verified responses and solutions from instructors.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] p-4 transition-all hover:border-[#BAE6FD] hover:bg-white hover:shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
              <FileText size={16} />
            </div>
            <h4 className="text-[13px] font-bold text-brand-ink mb-1">Resource Sharing</h4>
            <p className="text-[11.5px] font-medium text-brand-slate leading-relaxed">
              Exchange diagrams, notes, and worked problems.
            </p>
          </div>
        </div>

        {/* Status banner */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[12px] font-semibold text-brand-slate">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>Expected in the next platform update</span>
        </div>
      </div>
    </div>
  );
};

const QaTab = ({
  qaData = [],
  lessondata,
  promptToDiscuss,
  setPromptToDiscuss,
}) => {
  if (!isForumEnabled) {
    return <QaComingSoon />;
  }

  return (
    <QaForumContent
      qaData={qaData}
      lessondata={lessondata}
      promptToDiscuss={promptToDiscuss}
      setPromptToDiscuss={setPromptToDiscuss}
    />
  );
};

const QaForumContent = ({
  qaData = [],
  lessondata,
  promptToDiscuss,
  setPromptToDiscuss,
}) => {
  const [messages, setMessages] = useState(() => {
    // If backend returns qa items, prepend or merge them gracefully
    if (Array.isArray(qaData) && qaData.length > 0) {
      const apiFormatted = qaData.map((item, idx) => ({
        id: `api-msg-${item.id || idx}`,
        user: item.user || "Student",
        avatar: item.avatar || (item.user ? item.user.slice(0, 2).toUpperCase() : "ST"),
        avatarBg: "bg-[#EEF2F6] text-brand-slate",
        role: "student",
        isOnline: false,
        time: item.time || "Recent",
        date: "Today, 22 October",
        text: item.question,
        likes: item.likes || 0,
        hasLiked: false,
        reactions: [{ emoji: "👍", count: item.likes || 1, userReacted: false }],
        isCurrentUser: false,
        repliesCount: item.answer ? 1 : 0,
        replies: item.answer
          ? [
              {
                id: `api-rep-${item.id || idx}`,
                user: lessondata?.instructor || "Instructor",
                avatar: "IN",
                avatarBg: "bg-sky-2 text-white",
                time: item.time || "Recent",
                text: item.answer,
              },
            ]
          : [],
      }));
      return [...INITIAL_MESSAGES, ...apiFormatted];
    }
    return INITIAL_MESSAGES;
  });

  const [inputText, setInputText] = useState("");
  const [threadInputText, setThreadInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); // 'all' | 'teacher' | 'files' | 'mine'
  const [activeThread, setActiveThread] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);
  const [reactionPickerFor, setReactionPickerFor] = useState(null);

  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const instructorName = lessondata?.instructor || "Ms. Perera";
  const lessonTitle = lessondata?.title || "Lesson 1: Vectors & Motion";

  // Pre-fill prompt topic when user clicks "Details ->" from Top Discussion widget
  useEffect(() => {
    if (promptToDiscuss) {
      setInputText(`Regarding topic: "${promptToDiscuss}" - `);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      setPromptToDiscuss?.(null);
    }
  }, [promptToDiscuss, setPromptToDiscuss]);

  // Filter messages based on search query and active tab
  const filteredMessages = messages.filter((msg) => {
    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchText = msg.text?.toLowerCase().includes(q);
      const matchUser = msg.user?.toLowerCase().includes(q);
      const matchAttachment = msg.attachment?.name?.toLowerCase().includes(q);
      const matchReplies = msg.replies?.some((r) =>
        r.text?.toLowerCase().includes(q) || r.user?.toLowerCase().includes(q)
      );
      if (!matchText && !matchUser && !matchAttachment && !matchReplies) return false;
    }

    // Category filter
    if (activeFilter === "teacher") {
      return msg.role === "Teacher" || msg.replies?.some((r) => r.user === instructorName);
    }
    if (activeFilter === "files") {
      return !!msg.attachment;
    }
    if (activeFilter === "mine") {
      return msg.isCurrentUser;
    }
    return true;
  });

  // Handle post new message
  const handleSendMessage = () => {
    if (!inputText.trim() && !attachedFile) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newMsg = {
      id: `custom-${Date.now()}`,
      user: "You",
      avatar: "YP",
      avatarBg: "bg-brand-ink text-white",
      role: "you",
      isOnline: true,
      time: timeStr,
      date: "Today, 22 October",
      text: inputText.trim(),
      attachment: attachedFile,
      likes: 0,
      hasLiked: false,
      reactions: [],
      seenBy: 1,
      isCurrentUser: true,
      repliesCount: 0,
      replies: [],
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setAttachedFile(null);
    setShowEmojiPicker(false);

    // Scroll gently to bottom
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Handle sending reply inside thread side panel
  const handleSendThreadReply = () => {
    if (!threadInputText.trim() || !activeThread) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newReply = {
      id: `rep-${Date.now()}`,
      user: "You",
      avatar: "YP",
      avatarBg: "bg-brand-ink text-white",
      time: timeStr,
      text: threadInputText.trim(),
    };

    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === activeThread.id) {
          const updatedReplies = [...(msg.replies || []), newReply];
          return {
            ...msg,
            repliesCount: updatedReplies.length,
            replies: updatedReplies,
          };
        }
        return msg;
      })
    );

    setActiveThread((prev) =>
      prev
        ? {
            ...prev,
            repliesCount: (prev.repliesCount || 0) + 1,
            replies: [...(prev.replies || []), newReply],
          }
        : null
    );

    setThreadInputText("");
  };

  // Toggle reaction on a message
  const handleToggleReaction = (msgId, emoji) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== msgId) return msg;

        const existingReactions = [...(msg.reactions || [])];
        const matchIdx = existingReactions.findIndex((r) => r.emoji === emoji);

        if (matchIdx >= 0) {
          const current = existingReactions[matchIdx];
          if (current.userReacted) {
            // Remove user reaction
            if (current.count <= 1) {
              existingReactions.splice(matchIdx, 1);
            } else {
              existingReactions[matchIdx] = {
                ...current,
                count: current.count - 1,
                userReacted: false,
              };
            }
          } else {
            // Add user reaction
            existingReactions[matchIdx] = {
              ...current,
              count: current.count + 1,
              userReacted: true,
            };
          }
        } else {
          // Add new emoji reaction
          existingReactions.push({ emoji, count: 1, userReacted: true });
        }

        return { ...msg, reactions: existingReactions };
      })
    );
    setReactionPickerFor(null);
  };

  // Pick file via hidden input
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        type: file.name.split(".").pop()?.toUpperCase() || "FILE",
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        url: URL.createObjectURL(file),
      });
    }
  };

  // Prefill prompt topic
  const handleSelectPrompt = (promptText) => {
    setInputText(`Regarding topic: "${promptText}" - `);
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-5 pb-12 font-sans">
      {/* ── SEARCH & FILTER HEADER (Image 3) ───────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white border border-[#C3C6D7] rounded-[20px] p-3 px-4 shadow-sm">
        {/* Search bar */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-slate"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search feeds and questions..."
            className="w-full pl-9 pr-8 py-1.5 text-[13px] font-medium text-brand-ink placeholder:text-brand-slate bg-[#F8FAFC] border border-[#E2E8F0] rounded-full focus:outline-none focus:border-sky-2 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-slate hover:text-brand-ink"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Activity" },
            { id: "teacher", label: "Teacher Answers" },
            { id: "files", label: "With Files" },
            { id: "mine", label: "My Questions" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-all duration-150 ${
                activeFilter === tab.id
                  ? "bg-brand-ink text-white shadow-xs"
                  : "bg-[#EEF2F6] text-brand-slate hover:text-brand-ink hover:bg-[#E2E8F0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN DISCUSSION AREA (FEED & THREAD SIDE PANEL) ────────────────── */}
      <div
        className={`grid gap-6 transition-all duration-300 ${
          activeThread
            ? "grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px]"
            : "grid-cols-1"
        }`}
      >
        {/* ── MAIN CHAT FORUM (Image 2) ────────────────────────────────────── */}
        <div className="flex flex-col bg-white border border-[#C3C6D7] rounded-[26px] p-5 sm:p-6 shadow-sm min-h-[560px]">
          {/* Date Separator Pill */}
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5E9F0]" />
            </div>
            <div className="relative bg-[#F8FAFC] px-3.5 py-1 rounded-full border border-[#E2E8F0] text-[11px] font-bold text-brand-slate uppercase tracking-[0.8px] shadow-2xs">
              Today, 22 October
            </div>
          </div>

          {/* Message Stream */}
          <div className="space-y-5 flex-1">
            {filteredMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-brand-slate">
                <HelpCircle size={32} className="text-brand-slate/40 mb-2" />
                <p className="text-[14px] font-bold text-brand-ink">No discussions found</p>
                <p className="text-[12px] mt-0.5">Try a different search keyword or filter.</p>
              </div>
            ) : (
              filteredMessages.map((item) => {
                const isInstructor = item.role === "Teacher";
                const isYou = item.isCurrentUser;

                // ── CURRENT USER BUBBLE (Right Aligned - Image 2) ───────────
                if (isYou) {
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col items-end gap-1.5 pl-6 sm:pl-16 group"
                    >
                      <div className="flex items-center gap-2 pr-1">
                        <span className="text-[11px] font-semibold text-brand-slate">
                          {item.time}
                        </span>
                        <span className="text-[13px] font-bold text-brand-ink">You</span>
                      </div>

                      {/* Bubble */}
                      <div className="bg-[#EBF5FF] border border-[#BFDBFE] rounded-[20px] rounded-tr-[4px] p-4 text-[14px] font-medium text-brand-ink leading-[1.6] shadow-2xs max-w-full sm:max-w-[85%]">
                        <p>{item.text}</p>

                        {/* File preview if user attached one */}
                        {item.attachment && (
                          <div className="mt-3 bg-white border border-[#BFDBFE] rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] flex items-center justify-center text-sky-2 flex-shrink-0">
                                <FileText size={16} />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[12.5px] font-bold text-brand-ink truncate">
                                  {item.attachment.name}
                                </p>
                                <p className="text-[11px] font-medium text-brand-slate">
                                  {item.attachment.size}
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-bold text-sky-2">Uploaded</span>
                          </div>
                        )}
                      </div>

                      {/* Delivery / Read Status Receipt */}
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-2 pr-1">
                        <CheckCheck size={14} className="text-sky-2" />
                        <span>Seen by {item.seenBy || 8}</span>
                      </div>
                    </div>
                  );
                }

                // ── PEER & TEACHER BUBBLES (Left Aligned - Image 2) ─────────
                return (
                  <div key={item.id} className="flex items-start gap-3 group">
                    {/* User Avatar with status dot */}
                    <div className="relative flex-shrink-0">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold ${item.avatarBg}`}
                      >
                        {item.avatar}
                      </div>
                      {item.isOnline && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                      )}
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      {/* Name, Role & Timestamp */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[13px] font-bold text-brand-ink">
                          {item.user}
                        </span>
                        {isInstructor && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#E0F2FE] text-[#0284C7] border border-[#BAE6FD] tracking-wide">
                            Teacher
                          </span>
                        )}
                        <span className="text-[11px] font-medium text-brand-slate">
                          {item.time}
                        </span>
                      </div>

                      {/* Message Bubble */}
                      <div className="bg-[#F1F3F8] rounded-[20px] rounded-tl-[4px] p-4 text-[14px] font-medium text-brand-ink leading-[1.6] shadow-2xs inline-block max-w-full sm:max-w-[90%]">
                        <p>{item.text}</p>

                        {/* Embedded Document / Worked Examples Card (Image 2) */}
                        {item.attachment && (
                          <div className="mt-3 bg-white border border-[#D9DFE7] rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs hover:border-sky-2 transition-all group/att">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-lg bg-[#E0F2FE] flex items-center justify-center text-sky-2 flex-shrink-0">
                                <FileText size={18} />
                              </div>
                              <div className="min-w-0">
                                <p className="text-[13px] font-bold text-brand-ink truncate group-hover/att:text-sky-2 transition-colors">
                                  {item.attachment.name}
                                </p>
                                <p className="text-[11px] font-medium text-brand-slate">
                                  {item.attachment.type} • {item.attachment.size}
                                  {item.attachment.pages ? ` • ${item.attachment.pages}` : ""}
                                </p>
                              </div>
                            </div>
                            <a
                              href={item.attachment.url || "#"}
                              download
                              title="Download attachment"
                              className="p-2 text-brand-slate hover:text-sky-2 hover:bg-[#EEF1F5] rounded-lg transition-colors flex-shrink-0"
                            >
                              <Download size={15} />
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Actions & Reactions Row (Image 2) */}
                      <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                        {/* Reaction Pills */}
                        {item.reactions?.map((rec, rIdx) => (
                          <button
                            key={rIdx}
                            onClick={() => handleToggleReaction(item.id, rec.emoji)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold border transition-all shadow-2xs ${
                              rec.userReacted
                                ? "bg-sky-2/10 border-sky-2 text-sky-2"
                                : "bg-white border-[#E2E8F0] hover:border-sky-2 text-brand-slate hover:text-brand-ink"
                            }`}
                          >
                            <span>{rec.emoji}</span>
                            <span>{rec.count}</span>
                          </button>
                        ))}

                        {/* Add Reaction Button (+) */}
                        <div className="relative">
                          <button
                            onClick={() =>
                              setReactionPickerFor(
                                reactionPickerFor === item.id ? null : item.id
                              )
                            }
                            title="Add reaction"
                            className="p-1 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors opacity-80 group-hover:opacity-100"
                          >
                            <Plus size={13} />
                          </button>

                          {/* Mini Reaction Popover */}
                          {reactionPickerFor === item.id && (
                            <div className="absolute left-0 bottom-7 bg-white border border-[#E2E8F0] shadow-md rounded-full px-2 py-1 flex items-center gap-1 z-30">
                              {["👍", "💡", "❤️", "👏", "🔥"].map((emo) => (
                                <button
                                  key={emo}
                                  onClick={() => handleToggleReaction(item.id, emo)}
                                  className="w-6 h-6 flex items-center justify-center hover:scale-125 transition-transform text-[14px]"
                                >
                                  {emo}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Thread Replies Button (Image 2 & 3) */}
                        {item.repliesCount > 0 ? (
                          <button
                            onClick={() =>
                              setActiveThread(activeThread?.id === item.id ? null : item)
                            }
                            className={`flex items-center gap-1.5 text-[12px] font-bold px-2.5 py-0.5 rounded-full transition-all ${
                              activeThread?.id === item.id
                                ? "bg-sky-2 text-white"
                                : "text-sky-2 hover:bg-sky-2/10"
                            }`}
                          >
                            <MessageCircle size={13} />
                            <span>
                              {item.repliesCount}{" "}
                              {item.repliesCount === 1 ? "reply" : "replies"}
                            </span>
                          </button>
                        ) : (
                          <button
                            onClick={() => setActiveThread(item)}
                            className="text-[12px] font-semibold text-brand-slate hover:text-sky-2 opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                          >
                            Reply
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Live Typing Indicator (Image 2) */}
            <div className="flex items-center gap-2 text-[12px] font-medium text-brand-slate pt-2 pl-2">
              <div className="flex items-center gap-1 bg-[#EEF2F6] px-2 py-1 rounded-full shadow-2xs">
                <span className="w-1.5 h-1.5 bg-brand-slate rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-brand-slate rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-brand-slate rounded-full animate-bounce" />
              </div>
              <span className="italic">
                <strong className="font-semibold text-brand-ink not-italic">
                  {instructorName}
                </strong>{" "}
                is typing...
              </span>
            </div>

            <div ref={messagesEndRef} />
          </div>

          {/* ── RICH MESSAGE COMPOSER (Image 2) ────────────────────────────── */}
          <div className="mt-6 pt-4 border-t border-[#EEF2F6]">
            {/* Hidden real file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Input Container */}
            <div className="bg-white border border-[#C3C6D7] rounded-[22px] p-3 shadow-sm focus-within:border-sky-2 focus-within:ring-2 focus-within:ring-sky-2/15 transition-all">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                rows={2}
                placeholder={`Message ${lessonTitle}...`}
                className="w-full text-[14px] font-medium text-brand-ink placeholder:text-brand-slate/60 resize-none focus:outline-none bg-transparent"
              />

              {/* Attachment Preview Chip */}
              {attachedFile && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F1F5F9] rounded-lg text-[12px] font-semibold text-brand-ink mb-2">
                  <FileText size={14} className="text-sky-2" />
                  <span className="truncate max-w-[200px]">{attachedFile.name}</span>
                  <span className="text-[10px] text-brand-slate">({attachedFile.size})</span>
                  <button
                    onClick={() => setAttachedFile(null)}
                    className="text-brand-slate hover:text-error ml-1"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}

              {/* Toolbar Actions Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F7]">
                <div className="flex items-center gap-1 relative">
                  {/* Paperclip / Attach File Button */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Attach notes or work"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-brand-slate hover:text-sky-2 hover:bg-[#EEF1F5] transition-colors"
                  >
                    <Paperclip size={16} />
                  </button>

                  {/* Smile / Emoji Picker Button */}
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    title="Insert emoji"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-brand-slate hover:text-sky-2 hover:bg-[#EEF1F5] transition-colors"
                  >
                    <Smile size={16} />
                  </button>

                  {/* Mention Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setInputText((prev) => `${prev}@${instructorName} `);
                      inputRef.current?.focus();
                    }}
                    title={`Mention ${instructorName}`}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-brand-slate hover:text-sky-2 hover:bg-[#EEF1F5] transition-colors"
                  >
                    <AtSign size={16} />
                  </button>

                  {/* Emoji Quick Bar Popover */}
                  {showEmojiPicker && (
                    <div className="absolute left-0 bottom-10 bg-white border border-[#E2E8F0] shadow-lg rounded-xl p-2 flex gap-1 z-30">
                      {["👍", "💡", "❤️", "🔥", "❓", "👏", "🎯"].map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setInputText((prev) => prev + emoji);
                            setShowEmojiPicker(false);
                            inputRef.current?.focus();
                          }}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#F1F5F9] rounded-lg text-[16px] transition-colors"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Send Button */}
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() && !attachedFile}
                  className="flex items-center gap-1.5 px-4 py-2 bg-sky-2 hover:bg-sky-deep disabled:bg-[#C3C6D7] disabled:cursor-not-allowed text-white text-[13px] font-bold rounded-xl transition-all shadow-xs active:scale-95 flex-shrink-0"
                >
                  <span>Send</span>
                  <Send size={13} />
                </button>
              </div>
            </div>

            <p className="text-[11px] font-medium text-brand-slate/80 mt-2 ml-1">
              Enter to send • Shift + Enter for a new line. Keep it kind and on topic.
            </p>
          </div>
        </div>

        {/* ── RIGHT COLUMN: THREAD SIDE PANEL (Image 3) ────────────────────── */}
        {activeThread && (
          <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-5 shadow-sm flex flex-col h-full animate-fadeIn sticky top-4">
            {/* Thread Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#EDF1F7]">
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-[15px] font-extrabold text-brand-ink">
                  Thread
                </h3>
                <span className="text-[11px] font-semibold text-brand-slate">
                  ({activeThread.replies?.length || 0} replies)
                </span>
              </div>
              <button
                onClick={() => setActiveThread(null)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            {/* Parent Message Summary */}
            <div className="py-3.5 border-b border-[#EDF1F7]">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${activeThread.avatarBg}`}
                >
                  {activeThread.avatar}
                </div>
                <span className="text-[12.5px] font-bold text-brand-ink">
                  {activeThread.user}
                </span>
                <span className="text-[10px] font-medium text-brand-slate">
                  {activeThread.time}
                </span>
              </div>
              <p className="text-[13px] font-medium text-brand-ink leading-relaxed">
                {activeThread.text}
              </p>
            </div>

            {/* Reply Tree (Connected vertical line - Image 3) */}
            <div className="max-h-[320px] py-3.5 overflow-y-auto space-y-3.5 pr-1">
              {activeThread.replies?.map((rep) => (
                <div key={rep.id} className="relative pl-6">
                  {/* Connecting Line */}
                  <div className="absolute left-2.5 top-0 bottom-0 w-0.5 bg-[#E2E8F0]" />

                  {/* Reply Header */}
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold relative z-10 ${rep.avatarBg}`}
                    >
                      {rep.avatar}
                    </div>
                    <span className="text-[12px] font-bold text-brand-ink">
                      {rep.user}
                    </span>
                    <span className="text-[10px] font-medium text-brand-slate">
                      {rep.time}
                    </span>
                  </div>

                  {/* Reply Text */}
                  <p className="text-[12.5px] font-medium text-brand-ink leading-relaxed pl-1">
                    {rep.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Mini Thread Composer */}
            <div className="pt-3 border-t border-[#EDF1F7]">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[16px] p-2 focus-within:border-sky-2 focus-within:bg-white transition-all">
                <textarea
                  rows={2}
                  value={threadInputText}
                  onChange={(e) => setThreadInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendThreadReply();
                    }
                  }}
                  placeholder="Reply in thread..."
                  className="w-full text-[12.5px] font-medium text-brand-ink placeholder:text-brand-slate/60 resize-none focus:outline-none bg-transparent"
                />
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleSendThreadReply}
                    disabled={!threadInputText.trim()}
                    className="p-1 px-3 bg-sky-2 hover:bg-sky-deep disabled:bg-[#C3C6D7] text-white text-[11px] font-bold rounded-lg transition-all flex items-center gap-1"
                  >
                    <span>Reply</span>
                    <Send size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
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
      <p className="text-[15px] font-medium text-brand-slate leading-[1.6]">
        <FormatMarkdown text={note.content_markdown} />
      </p>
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

// ─── Top Discussion This Week Widget (Image 1 - Under Unit Progress) ───────────
const TopDiscussionWidget = ({ onSelectPrompt }) => {
  return (
    <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3.5">
        <span className="text-[14px] font-heading font-extrabold text-brand-ink tracking-tight flex items-center gap-1.5">
          Top discussion this week
          <span className="text-[16px]">🔥</span>
        </span>
        {!isForumEnabled && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E0F2FE] text-sky-2 border border-[#BAE6FD]">
            Soon
          </span>
        )}
      </div>

      <div className="divide-y divide-[#EDF1F7]">
        {TOP_WEEKLY_DISCUSSIONS.map((item) => (
          <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 group">
            <p className="text-[13px] font-medium text-brand-slate leading-relaxed group-hover:text-brand-ink transition-colors">
              {item.text}
            </p>
            <button
              type="button"
              onClick={() => onSelectPrompt?.(item.text)}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-ink group-hover:text-sky-2 mt-2 transition-colors cursor-pointer"
            >
              Details <span className="text-[13px] font-bold">→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Tabs ─────────────────────────────────────────────────────────────────────
// The API supplies tab metadata; map its icon names to local Lucide components.
const TAB_ICONS = { BookOpen, FileText, MessageSquare, Download };

// ─── LessonView Page ──────────────────────────────────────────────────────────
export default function LessonView() {
  const [activeTab, setActiveTab] = useState("notes");
  const [promptToDiscuss, setPromptToDiscuss] = useState(null);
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

  const handleSelectPrompt = (promptText) => {
    setActiveTab("qa");
    setPromptToDiscuss(promptText);
  };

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
    <SideBarLayout>
      <div className="min-h-screen font-sans">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[13px] text-brand-slate font-semibold mb-5 flex-wrap">
          <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={12} />
          <Link
            to="/subjectlist"
            className="hover:text-sky-2 transition-colors"
          >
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
                lessondata={lessondata}
                promptToDiscuss={promptToDiscuss}
                setPromptToDiscuss={setPromptToDiscuss}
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

              {/* Top Discussion This Week Widget (Image 1 - Under Unit Progress) */}
              <TopDiscussionWidget onSelectPrompt={handleSelectPrompt} />
            </div>
          </div>
        )}
      </div>
    </SideBarLayout>
  );
}
