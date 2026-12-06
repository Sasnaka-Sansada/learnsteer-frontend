import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import useDashboardData from '../hooks/useDashboardData.js'
import {
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  FileText,
  Sparkles,
  Layers,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { FaTrophy, FaFire, FaBell, FaRightFromBracket } from "react-icons/fa6";
import { api } from "../services/api";
import BrandCard from "./BrandCard";

// ─── Avatar Component ──────────────────────────────────────────────────────────
const Avatar = ({
  name = "Student User",
  picture,
  size = "w-8 h-8",
  textSize = "text-xs",
  bg = "bg-brand-ink",
  ring = "border-2 border-sky-2 ring-2 ring-sky-1/30 ring-offset-1 ring-offset-white",
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [picture]);

  const initials =
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "ST";

  if (picture && !imgError) {
    return (
      <img
        src={picture}
        alt={name}
        onError={() => setImgError(true)}
        className={`${size} rounded-full object-cover ${ring} flex-shrink-0 transition-transform duration-200 hover:scale-105`}
      />
    );
  }

  return (
    <div
      className={`${size} ${bg} rounded-full flex items-center justify-center font-bold text-white ${textSize} ${ring} flex-shrink-0 shadow-sm transition-transform duration-200 hover:scale-105`}
    >
      {initials}
    </div>
  );
};

const Navbar_2 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const {data,loading,error} = useDashboardData();
  const userDash = data?.data?.user;
  const rank = userDash?.island_rank;
  const streak = userDash?.day_streak;
console.log(streak)
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem("sasnaka_user");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  // Fetch logged in user profile and persist to localStorage on first load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("sasnaka_token");
        if (token) {
          const profile = await api.getMe();
          if (profile && typeof profile === "object") {
            let cachedUser = {};
            try {
              cachedUser = JSON.parse(localStorage.getItem("sasnaka_user") || "{}");
            } catch (e) {}

            const resolvedPicture =
              profile.picture ||
              profile.avatar ||
              profile.profile_picture ||
              profile.avatar_url ||
              profile.profile_image ||
              cachedUser.picture ||
              cachedUser.avatar ||
              "";

            const merged = {
              ...cachedUser,
              ...profile,
              picture: resolvedPicture,
            };

            setUser(merged);
            localStorage.setItem("sasnaka_user", JSON.stringify(merged));
          }
        }
      } catch (err) {
        console.warn("Navbar_2 could not fetch user profile:", err);
      }
    };
    fetchUser();
  }, []);

  // Sync profile changes from localStorage and custom events
  useEffect(() => {
    const syncUser = () => {
      try {
        const cached = localStorage.getItem("sasnaka_user");
        if (cached) setUser(JSON.parse(cached));
      } catch (e) {}
    };

    window.addEventListener("storage", syncUser);
    window.addEventListener("sasnaka_user_updated", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("sasnaka_user_updated", syncUser);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle escape key and lock body scroll when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to log out?")) {
      try {
        await api.logout();
      } catch (err) {
        console.warn("Logout error:", err);
      } finally {
        localStorage.removeItem("sasnaka_token");
        localStorage.removeItem("sasnaka_user");
        setIsMobileMenuOpen(false);
        navigate("/login");
      }
    }
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Subjects", path: "/subjectlist", icon: BookOpen },
    { name: "Exams", path: "/pastpapers", icon: FileText },
     { name: "Quiz", path: "/mcq-exam", icon: Sparkles },
    // { name: "Quiz", path: "/quiz", icon: Sparkles },
    { name: "Resources", path: "/revision", icon: Layers },
  ];

  const drawerSecondaryNav = [
    { name: "Progress & Ranks", path: "/progress", icon: BarChart3 },
    { name: "Settings & Profile", path: "/profile", icon: Settings },
    { name: "Help & Support", path: "/contact", icon: HelpCircle },
  ];

  const userName =
    user?.name ||
    user?.first_name ||
    (user?.email ? user.email.split("@")[0] : "Student User");

  const userEmail = user?.email || "student@learnsteer.lk";

  const userPicture =
    user?.picture ||
    user?.profile_picture ||
    user?.avatar ||
    user?.avatar_url ||
    user?.profile_image ||
    user?.photo_url ||
    "";
    if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;


  return (
    <>
      <header className="w-full bg-white border-b border-[#C3C6D7] px-4 sm:px-6 h-16 md:h-[70px] flex items-center justify-between sticky top-0 z-50 shadow-xs">
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <div className="logo flex flex-shrink-0">
            <BrandCard path="/dashboard" />
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${
                    isActive
                      ? "text-sky-2 font-bold bg-sky-2/10"
                      : "text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Desktop User Section - Only visible on desktop >= 1350px */}
        <div className="hidden min-[1350px]:flex items-center gap-3">
          <Link
            to="/progress"
            className="flex items-center gap-1.5 bg-[#FFB25A]/[0.16] text-[#B05E12] px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#FFB25A]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
          >
            <FaTrophy className="w-3.5 h-3.5" /> Island Rank {rank}
          </Link>
          <Link
            to="/progress"
            className="flex items-center gap-1.5 bg-[#EEF1F5] text-brand-ink px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#E3E8EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
          >
            <FaFire className="w-3.5 h-3.5" /> {streak}-day Streak
          </Link>
          <button
            type="button"
            className="p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 cursor-pointer"
            aria-label="Notifications"
          >
            <FaBell className="w-4 h-4" />
          </button>

          <Link
            to="/profile"
            className="flex items-center gap-2 pl-2 border-l border-[#C3C6D7] hover:opacity-80 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md"
          >
            <Avatar
              name={userName}
              picture={userPicture}
              size="w-8 h-8"
              textSize="text-xs"
              bg="bg-brand-ink"
            />
            <span className="text-sm font-semibold text-brand-ink max-w-[120px] truncate">
              {userName}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="ml-1 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#D9492F] bg-[#D9492F]/10 hover:bg-[#D9492F]/15 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
          >
            <FaRightFromBracket className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Right Section for screens < 1350px (Profile Link + Drawer Hamburger) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-[1350px]:hidden">
          <Link
            to="/profile"
            className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 hover:bg-blue-100 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
          >
            <Avatar
              name={userName}
              picture={userPicture}
              size="w-8 h-8"
              textSize="text-xs"
              bg="bg-brand-ink"
            />
            <span className="hidden sm:inline text-sm font-semibold text-brand-ink max-w-[120px] truncate">
              {userName}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-xl transition-colors cursor-pointer"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      
      </header>

      {/* Backdrop Overlay for screens < 1350px */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 min-[1350px]:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Side Drawer Navigation for screens < 1350px */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-[290px] sm:w-[320px] bg-white z-50 min-[1350px]:hidden shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <BrandCard path="/dashboard" />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-slate-500 hover:text-brand-ink hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Scrollable Content: 5 items (Profile, Island Rank, Streak, Notifications, Logout) + Mobile nav */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* 1. Profile Icon & Details */}
          <Link
            to="/profile"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-100 transition-colors"
          >
            <Avatar
              name={userName}
              picture={userPicture}
              size="w-10 h-10"
              textSize="text-sm"
              bg="bg-brand-ink"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-brand-ink truncate">{userName}</p>
              <p className="text-xs text-brand-slate truncate">{userEmail}</p>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </Link>

          {/* 2 & 3. Island Rank & Day Streak */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/progress"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 bg-[#FFB25A]/[0.14] rounded-xl text-center hover:bg-[#FFB25A]/25 transition-colors"
            >
              <FaTrophy className="w-4 h-4 text-[#B05E12] mb-1" />
              <span className="text-[10px] uppercase font-bold text-[#B05E12]/80 tracking-wider">
                Island Rank
              </span>
              <span className="text-sm font-extrabold text-[#B05E12]">{rank}</span>
            </Link>

            <Link
              to="/progress"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 bg-[#EEF1F5] rounded-xl text-center hover:bg-[#E3E8EF] transition-colors"
            >
              <FaFire className="w-4 h-4 text-orange-500 mb-1" />
              <span className="text-[10px] uppercase font-bold text-brand-slate tracking-wider">
                Daily Streak
              </span>
              <span className="text-sm font-extrabold text-brand-ink">{streak} Days</span>
            </Link>
          </div>

          {/* 4. Notification Icon / Banner */}
          <div className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                <FaBell className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-brand-ink">Notifications</p>
                <p className="text-xs text-brand-slate">No new alerts</p>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-sky-100 text-sky-700 rounded-full">
              Active
            </span>
          </div>

          {/* Main Navigation - ONLY visible on mobile (< 768px) where top bar is hidden */}
          <div className="md:hidden pt-2 border-t border-slate-100">
            <p className="px-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Main Menu
            </p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-brand-ink text-white shadow-md shadow-blue-500/15"
                          : "text-slate-700 hover:bg-slate-100 hover:text-brand-ink"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <Icon
                            className={`w-4 h-4 ${
                              isActive ? "text-white" : "text-slate-500"
                            }`}
                          />
                          <span>{item.name}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 ${
                            isActive ? "text-white/70" : "text-slate-400"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Secondary Navigation (Account & Help) */}
          <div className="pt-2 border-t border-slate-100">
            <p className="px-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Account & Help
            </p>
            <nav className="space-y-1">
              {drawerSecondaryNav.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-slate-100 text-brand-ink font-bold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-brand-ink"
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-slate-400" />
                      <span>{item.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>

        {/* 5. Logout Button */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/50">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-[#D9492F] bg-[#D9492F]/10 hover:bg-[#D9492F]/15 active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <FaRightFromBracket className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navbar_2;
