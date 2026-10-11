import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import { 
  FaFilter, 
  FaArrowRight, 
  FaGraduationCap,
  FaRightFromBracket,
  FaChartBar,
  FaTrophy,
  FaFire,
  FaBell
} from "react-icons/fa6";
import Navbar_2 from "../components/Navbar_2";
import SideBarLayout from "../components/SideBarLayout";

// ─── Circular Progress ────────────────────────────────────────────────────────
const CircularProgress = ({ pct, color = "#10b981", trackColor = "#e5e7eb", size = 88 }) => {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 88 88" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="44" cy="44" r={r} fill="none" stroke={trackColor} strokeWidth="7" />
        <circle cx="44" cy="44" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <span className="absolute text-[15px] font-extrabold text-gray-800">{pct}%</span>
    </div>
  );
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name = "Student User", picture, size = "w-8 h-8", textSize = "text-xs", bg = "bg-indigo-200" }) => {
  if (picture) {
    return (
      <img src={picture} alt={name} className={`${size} rounded-full object-cover border border-slate-200 flex-shrink-0`} />
    );
  }
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className={`${size} ${bg} rounded-full flex items-center justify-center font-bold text-indigo-800 ${textSize} flex-shrink-0 shadow-sm`}>
      {initials || "ST"}
    </div>
  );
};

// ─── Top Header ───────────────────────────────────────────────────────────────
const TopHeader = ({ user, onLogout }) => {
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Subjects", path: "/subjectlist" },
    { name: "Exams", path: "/pastpapers" },
    { name: "Resources", path: "/revision" },
  ];
  const userName = user?.name || user?.first_name || (user?.email ? user.email.split('@')[0] : "Student User");

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-0 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-blue-600 font-extrabold text-lg tracking-tight hover:opacity-90">
          Learn Steer
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map(item => (
            <Link key={item.name} to={item.path}
              className={`px-4 py-4 text-sm font-medium transition-all relative text-gray-500 hover:text-blue-600`}>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <Link to="/progress" className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-amber-100 transition-colors">
          <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
        </Link>
        <Link to="/progress" className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-orange-100 transition-colors">
          <FaFire className="w-3.5 h-3.5" /> 12-day Streak
        </Link>
        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <FaBell className="w-4 h-4" />
        </button>
        <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-slate-200 hover:opacity-80 transition-all cursor-pointer">
          <Avatar name={userName} picture={user?.picture} size="w-8 h-8" textSize="text-xs" bg="bg-indigo-500" />
          <span className="text-sm font-semibold text-gray-700 max-w-[120px] truncate">{userName}</span>
        </Link>
        <button
          onClick={onLogout}
          title="Logout"
          className="ml-1 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 transition-all border border-rose-100 cursor-pointer"
        >
          <FaRightFromBracket className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};
// // ─── Top Header ───────────────────────────────────────────────────────────────
// const TopHeader = () => {
//   const navItems = ["Dashboard", "Subjects", "Exams", "Resources"];
//   const [active, setActive] = useState("Dashboard");
//   return (
//     <header className="bg-white border-b border-gray-100 px-6 py-0 flex items-center justify-between sticky top-0 z-20">
//       <div className="flex items-center gap-8">
//         <span className="text-blue-600 font-extrabold text-lg tracking-tight">Learn Steer</span>
//         <nav className="flex items-center gap-1">
//           {navItems.map(item => (
//             <button key={item} onClick={() => setActive(item)}
//               className={`px-4 py-4 text-sm font-medium transition-all relative ${active === item ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}`}>
//               {item}
//               {active === item && (
//                 <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
//               )}
//             </button>
//           ))}
//         </nav>
//       </div>
//       <div className="flex items-center gap-3">
//         <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-semibold">
//           <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
//         </div>
//         <div className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold">
//           <FaFire className="w-3.5 h-3.5" /> 12-day Streak
//         </div>
//         <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
//           <FaBell className="w-4 h-4" />
//         </button>
//         <div className="flex items-center gap-2 pl-1">
//           <Avatar name="Kasun Perera" size="w-8 h-8" textSize="text-xs" bg="bg-indigo-500" />
//           <span className="text-sm font-semibold text-gray-700">Kasun Perera</span>
//         </div>
//       </div>
//     </header>
//   );
// };

// ─── Quote Card ───────────────────────────────────────────────────────────────
const QuoteCard = () => (
  <div className="relative bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl px-7 py-6 overflow-hidden border border-slate-200/60">
    <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.06]">
      <FaGraduationCap className="w-32 h-32 text-indigo-600" />
    </div>
    <span className="text-indigo-500 font-extrabold text-base">99</span>
    <h2 className="text-[1.45rem] font-extrabold text-gray-800 mt-1 leading-snug max-w-[80%]">
      "The expert in anything was once a beginner."
    </h2>
    <p className="text-[10px] tracking-[0.18em] text-gray-400 font-semibold mt-2">HELEN HAYES</p>
  </div>
);

// ─── Syllabus Card ────────────────────────────────────────────────────────────
const SyllabusCard = () => (
  <div className="bg-white border border-gray-200 rounded-2xl p-5 flex-1 flex flex-col">
    <div className="h-[3px] bg-gradient-to-r from-emerald-400 to-emerald-100 rounded-full mb-5" />
    <div className="flex items-center justify-between flex-1">
      <div>
        <p className="text-3xl font-extrabold text-gray-800 leading-none">68%</p>
        <p className="text-base font-bold text-gray-700 mt-1">Completed</p>
        <p className="text-[13px] text-gray-400 mt-0.5">Overall Syllabus Coverage</p>
        <button className="flex items-center gap-1.5 text-blue-600 text-[13px] font-semibold mt-4 hover:gap-2.5 transition-all">
          View Details <FaArrowRight className="w-3 h-3" />
        </button>
      </div>
      <CircularProgress pct={68} color="#10b981" />
    </div>
  </div>
);

// ─── Mock Exam Card ───────────────────────────────────────────────────────────
const MockExamCard = () => (
  <div className="bg-white border border-gray-200 rounded-2xl p-5 flex-1 flex flex-col">
    <div className="h-[3px] bg-gradient-to-r from-violet-500 to-violet-100 rounded-full mb-5" />
    <div className="flex items-start justify-between mb-2">
      <h3 className="text-[1.15rem] font-extrabold text-gray-800">Mock Exam #04</h3>
      <span className="bg-violet-100 text-violet-700 text-[11px] font-bold px-2.5 py-1 rounded-full">
        High Priority
      </span>
    </div>
    <p className="text-[13px] text-gray-400 mb-5">Next: Organic Chemistry</p>
    <div className="mt-auto">
      <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
        <div className="bg-violet-500 h-2 rounded-full" style={{ width: "75%" }} />
      </div>
      <p className="text-[13px] text-gray-500 text-right font-medium">3/4 Units</p>
    </div>
  </div>
);

// ─── Subject Progress Card ────────────────────────────────────────────────────
const SubjectProgressCard = () => {
  const subjects = [
    { name: "Biology", pct: 82, barColor: "bg-emerald-500", iconBg: "bg-emerald-50", icon: "🔬" },
    { name: "Chemistry", pct: 64, barColor: "bg-violet-500", iconBg: "bg-violet-50", icon: "⚗️" },
    { name: "Physics", pct: 58, barColor: "bg-orange-400", iconBg: "bg-orange-50", icon: "⚡" },
  ];
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-extrabold text-gray-800">Subject Progress</h3>
        <button className="flex items-center gap-1.5 text-[13px] text-gray-500 font-medium hover:text-gray-700 transition-colors">
          Filter <FaFilter className="w-3 h-3" />
        </button>
      </div>
      <div className="space-y-2.5">
        {subjects.map(({ name, pct, barColor, iconBg, icon }) => (
          <div key={name} className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2.5">
            <div className={`w-9 h-9 ${iconBg} rounded-lg flex items-center justify-center text-base flex-shrink-0`}>
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[13px] font-bold text-gray-700">{name}</span>
                <span className="text-[13px] font-semibold text-gray-500">{pct}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-[6px]">
                <div className={`${barColor} h-[6px] rounded-full transition-all`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Weekly Leaderboard ───────────────────────────────────────────────────────
const WeeklyLeaderboard = () => {
  const entries = [
    { rank: 1, name: "Amara S.", xp: 2450, isGold: true, bg: "bg-amber-50", border: "border-amber-100", rankColor: "text-amber-600" },
    { rank: 2, name: "Dilini M.", xp: 2380, bg: "bg-transparent", border: "border-transparent", rankColor: "text-gray-400" },
    { rank: 3, name: "Sandun T.", xp: 2310, bg: "bg-transparent", border: "border-transparent", rankColor: "text-gray-400" },
    { rank: 24, name: "You (Kasun)", xp: 1840, isUser: true, bg: "bg-blue-50", border: "border-blue-100", rankColor: "text-blue-600" },
  ];
  const avatarColors = ["bg-amber-200", "bg-pink-200", "bg-sky-200", "bg-indigo-500"];
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-extrabold text-gray-800">Weekly Leaderboard</h3>
        <span className="text-gray-400"><FaChartBar className="w-4 h-4" /></span>
      </div>
      <div className="space-y-1.5">
        {entries.map(({ rank, name, xp, isGold, isUser, bg, border, rankColor }, i) => (
          <div key={rank} className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${bg} ${border} transition-all`}>
            <span className={`text-xs font-extrabold w-6 ${rankColor}`}>#{rank}</span>
            <Avatar name={name} size="w-8 h-8" textSize="text-[11px]"
              bg={isUser ? "bg-indigo-500" : avatarColors[i]} />
            <div className="flex-1 min-w-0">
              <p className={`text-[13px] font-bold leading-none ${isUser ? "text-blue-700" : "text-gray-700"}`}>{name}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{xp.toLocaleString()} XP</p>
            </div>
            {isGold && (
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-amber-400">
                <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.2" />
                <path d="M12 3l2.09 6.41H21l-5.45 3.96 2.09 6.41L12 15.82 6.36 19.78l2.09-6.41L3 9.41h6.91z" fill="currentColor" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <button className="w-full mt-3 border border-gray-200 rounded-xl py-2.5 text-[13px] text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
        View All Rankings
      </button>
    </div>
  );
};

// ─── Smart Revision ───────────────────────────────────────────────────────────
const SmartRevision = () => (
  <div className="bg-gray-900 rounded-2xl p-5">
    <div className="flex items-center gap-2 mb-3">
      <span className="text-green-400 text-lg">♻</span>
      <h3 className="font-extrabold text-white text-base">Smart Revision</h3>
    </div>
    <p className="text-[13px] text-gray-400 leading-relaxed mb-5">
      Focus on{" "}
      <span className="text-green-400 font-semibold">Cell Biology</span>{" "}
      today. Your last test showed 42% accuracy in Mitochondria questions.
    </p>
    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-[13px] font-bold transition-colors">
      Resume Lesson
    </button>
  </div>
);

// ─── Upcoming Deadlines ───────────────────────────────────────────────────────
const UpcomingDeadlines = () => {
  const items = [
    { month: "OCT", day: 18, title: "Physics Unit 04 Submission", time: "8:00 PM", place: "Online" },
    { month: "OCT", day: 21, title: "Chemistry Mock Paper", time: "2:30 PM", place: "Main Hall" },
  ];
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <h3 className="text-base font-extrabold text-gray-800 mb-4">Upcoming Deadlines</h3>
      <div className="space-y-3">
        {items.map(({ month, day, title, time, place }) => (
          <div key={day} className="flex gap-3 items-start">
            <div className="flex-shrink-0 text-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 min-w-[52px]">
              <p className="text-[10px] text-gray-400 font-bold tracking-wider">{month}</p>
              <p className="text-[18px] font-extrabold text-gray-800 leading-tight">{day}</p>
            </div>
            <div className="pt-1">
              <p className="text-[13px] font-bold text-gray-800 leading-snug">{title}</p>
              <p className="text-[12px] text-gray-400 mt-0.5">{time} · {place}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => {
  const links = ["About Us", "Contact", "Privacy Policy", "Terms of Service"];
  return (
    <footer className="bg-slate-100 border-t border-slate-200 mt-6">
      <div className="px-8 py-5 flex items-center justify-between max-w-[1200px] mx-auto">
        <div>
          <p className="text-blue-600 font-extrabold text-base tracking-tight">Learn Steer</p>
          <p className="text-[12px] text-gray-400 mt-0.5">© 2024 Learn Steer. Empowering Sri Lankan A/L Students.</p>
        </div>
        <nav className="flex items-center gap-6">
          {links.map(link => (
            <a key={link} href="#" className="text-[13px] text-gray-500 hover:text-gray-800 transition-colors">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

// ─── Root Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('sasnaka_token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchUser = async () => {
      try {
        const profile = await api.getMe();
        setUser(profile);
      } catch (err) {
        console.warn("Could not fetch profile details:", err);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to log out?")) {
      await api.logout();
      navigate('/login');
    }
  };

  return (
    <SideBarLayout>
      <div className="min-h-screen bg-[#f5f6f8] font-sans flex flex-col justify-between">
      <div>
        <TopHeader user={user} onLogout={handleLogout} />

        {/* Sub-header: student info */}
        <div className="px-8 pt-5 pb-1 max-w-[1200px] mx-auto w-full">
          <p className="text-xs text-gray-400 font-semibold tracking-wide uppercase">
            Student Portal · {user?.stream || 'Bio Science'} | {user?.exam_year || user?.al_batch || '2024'} Batch
          </p>
        </div>

        {/* Main grid */}
        <main className="px-8 py-4 grid grid-cols-[1fr_320px] gap-5 max-w-[1200px] mx-auto">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <QuoteCard />
            <div className="flex gap-4">
              <SyllabusCard />
              <MockExamCard />
            </div>
            <SubjectProgressCard />
          </div>

          {/* Right sidebar */}
          <div className="flex flex-col gap-4">
            <WeeklyLeaderboard />
            <SmartRevision />
            <UpcomingDeadlines />
          </div>
        </main>
      </div>
      <Footer />
    </div>
    </SideBarLayout>
  );
}