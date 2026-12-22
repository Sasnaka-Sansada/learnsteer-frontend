import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import useDashboardData from "../hooks/useDashboardData.js";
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
  Sun,
  Moon,
  Sunset,
} from "lucide-react";
import { FaTrophy, FaFire, FaBell, FaRightFromBracket } from "react-icons/fa6";
import { api } from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, selectCurrentUser } from "../store/authSlice";
import BrandCard from "./BrandCard";
import LogoutConfirmModal from "./LogoutConfirmModal";
import { hasSavedExamProgress } from "../utils/examProgressStorage";
import {
  getThemePreference,
  setThemePreference,
  THEME_CHANGE_EVENT,
} from "../utils/solarCycle";
import StatSkeleton from "./StatSkeleton.jsx";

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
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showThemePopover, setShowThemePopover] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutExamInProgress, setLogoutExamInProgress] = useState(false);
  const [themePref, setThemePref] = useState(() => getThemePreference());

  useEffect(() => {
    const syncTheme = (e) => setThemePref(e?.detail || getThemePreference());
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
  }, []);

  const handleSelectTheme = (mode, event) => {
    if (mode === themePref) {
      setShowThemePopover(false);
      return;
    }
    const next = setThemePreference(mode, event, (resolved) => {
      setThemePref(resolved);
      setShowThemePopover(false);
    });
    setThemePref(next);
    setShowThemePopover(false);
  };
  const { data, loading, error } = useDashboardData();
  const userDash = data?.data?.user;
  const rank = !loading ? userDash?.island_rank : "";
  const streak = !loading ? userDash?.day_streak : "";

  // Fetch logged in user profile only if not already loaded in Redux store
  useEffect(() => {
    const token = localStorage.getItem("sasnaka_token");
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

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

  const handleLogout = () => {
    setLogoutExamInProgress(hasSavedExamProgress());
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await api.logout();
    } catch (err) {
      console.warn("Logout error:", err);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutModal(false);
      setIsMobileMenuOpen(false);
      navigate("/", { replace: true });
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
  return (
    <>
      <header className="w-full bg-white border-b border-[#C3C6D7] px-4 sm:px-6 h-16 md:h-[70px] flex items-center justify-between sticky top-0 z-50 shadow-xs">
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <div className="logo flex flex-shrink-0">
            <BrandCard path="/dashboard" />
          </div>
        </div>

        {/* Desktop User Section - Only visible on desktop >= 1350px */}
        <div className="hidden min-[1350px]:flex items-center gap-3">
          <Link
            to="/progress"
            className="flex items-center gap-1.5 bg-[#FFB25A]/[0.16] text-[#B05E12] px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#FFB25A]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
          >
            <FaTrophy className="w-3.5 h-3.5" /> Island Rank{" "}
            {loading || rank == null ? <StatSkeleton /> : rank}
          </Link>
          <Link
            to="/progress"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${
              themePref === "dark"
                ? "bg-slate-800 text-slate-100 hover:bg-slate-700"
                : "bg-[#EEF1F5] text-brand-ink hover:bg-[#E3E8EF]"
            }`}
          >
            <FaFire className="w-3.5 h-3.5 text-orange-500" />
            {getStreakLabel(streak, false, loading)}
          </Link>
          {/* Theme Mode Switcher (Auto Solar / Light / Dark) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowThemePopover((prev) => !prev);
                setShowNotifPopover(false);
              }}
              title={
                themePref === "auto"
                  ? "Theme: Auto (Device)"
                  : themePref === "dark"
                    ? "Theme: Dark"
                    : "Theme: Light"
              }
              className="p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 cursor-pointer"
              aria-label="Switch color theme"
            >
              {themePref === "dark" ? (
                <Moon className="w-4 h-4" />
              ) : themePref === "light" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Sunset className="w-4 h-4 text-amber-500" />
              )}
            </button>

            {showThemePopover && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowThemePopover(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-[#E2E8F0] shadow-modal p-2 z-50 text-left animate-modal-in">
                  <p className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-slate">
                    Appearance
                  </p>
                  {[
                    {
                      id: "auto",
                      label: "Auto (Device)",
                      sub: "Matches your phone or computer",
                      Icon: Sunset,
                    },
                    {
                      id: "light",
                      label: "Light",
                      sub: "Always light mode",
                      Icon: Sun,
                    },
                    {
                      id: "dark",
                      label: "Dark",
                      sub: "Always night mode",
                      Icon: Moon,
                    },
                  ].map(({ id, label, sub, Icon }) => {
                    const active = themePref === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={(e) => handleSelectTheme(id, e)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          active
                            ? "bg-sky-50 text-sky-2"
                            : "text-brand-ink hover:bg-slate-50"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 flex-shrink-0 ${active ? "text-sky-2" : "text-brand-slate"}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold leading-tight">
                            {label}
                          </div>
                          <div className="text-[10px] text-brand-slate leading-tight mt-0.5">
                            {sub}
                          </div>
                        </div>
                        {active && (
                          <span className="w-2 h-2 rounded-full bg-sky-2 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifPopover((prev) => !prev);
                setShowThemePopover(false);
              }}
              className="p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 cursor-pointer"
              aria-label="Notifications"
            >
              <FaBell className="w-4 h-4" />
            </button>

            {showNotifPopover && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifPopover(false)}
                />
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-[#E2E8F0] shadow-modal p-4 z-50 text-left animate-modal-in">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold text-brand-ink">
                      Smart Alerts
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold">
                      Coming Soon
                    </span>
                  </div>
                  <p className="text-xs text-brand-slate leading-relaxed">
                    We&apos;re tuning your study radar. Soon you&apos;ll get
                    instant alerts for new mock papers, streak reminders, and
                    island rank climbs.
                  </p>
                </div>
              </>
            )}
          </div>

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
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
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
              <p className="text-sm font-bold text-brand-ink truncate">
                {userName}
              </p>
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
              <span className="text-sm font-extrabold text-[#B05E12]">
                {loading || rank == null ? <StatSkeleton /> : rank}
              </span>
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
              <span className="text-sm font-extrabold text-orange-500">
                {getStreakLabel(streak, true, loading)}
              </span>
            </Link>
          </div>

          {/* 4. Notification Icon / Banner */}
          <div className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                <FaBell className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-brand-ink">Smart Alerts</p>
                <p className="text-xs text-brand-slate">
                  Study radar &amp; rank alerts launching soon
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 border border-amber-200 text-amber-700 rounded-full whitespace-nowrap">
              Coming Soon
            </span>
          </div>

          {/* 5. Theme Switcher (Auto Solar / Light / Dark) */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-brand-ink">
                Appearance
              </span>
              <span className="text-[10px] font-semibold text-brand-slate">
                {themePref === "auto"
                  ? "Auto (Device)"
                  : themePref === "dark"
                    ? "Dark Mode"
                    : "Light Mode"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: "auto", label: "Auto", Icon: Sunset },
                { id: "light", label: "Light", Icon: Sun },
                { id: "dark", label: "Dark", Icon: Moon },
              ].map(({ id, label, Icon }) => {
                const active = themePref === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={(e) => handleSelectTheme(id, e)}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-sky-2 text-white shadow-xs"
                        : "bg-white text-brand-slate hover:text-brand-ink border border-slate-200"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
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

      <LogoutConfirmModal
        isOpen={showLogoutModal}
        isLoggingOut={isLoggingOut}
        examInProgress={logoutExamInProgress}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
};
function getStreakLabel(streak, mobile,loading) {
  if (mobile) {
    if (loading) {
      return (
        <>
          <StatSkeleton /> Days
        </>
      );
    }
    if (streak == 1) return `${streak} Day`;
    return `${streak} Days`;
  }
  if (!streak || streak <= 0 || loading)
    return (
      <>
        <StatSkeleton /> day streak
      </>
    );

  return `${streak} day streak`;
}

export default Navbar_2;
