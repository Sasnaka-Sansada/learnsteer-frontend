import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Bell,
  Trophy,
  Flame,
  LogOut,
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
import logo from "../assets/learnsteer-mark.png";
import { api } from "../services/api";

// ─── Avatar Component ──────────────────────────────────────────────────────────
const Avatar = ({
  name = "Student User",
  picture,
  size = "w-8 h-8",
  textSize = "text-xs",
  bg = "bg-brand-ink",
}) => {
  if (picture) {
    return (
      <img
        src={picture}
        alt={name}
        className={`${size} rounded-full object-cover border border-[#C3C6D7] flex-shrink-0 transition-transform duration-200 hover:scale-105`}
      />
    );
  }
  const initials =
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "ST";
  return (
    <div
      className={`${size} ${bg} rounded-full flex items-center justify-center font-bold text-white ${textSize} flex-shrink-0 shadow-sm transition-transform duration-200 hover:scale-105`}
    >
      {initials}
    </div>
  );
};

const Navbar_2 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem("sasnaka_user");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  // Fetch logged in user profile
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("sasnaka_token");
        if (token) {
          const profile = await api.getMe();
          if (profile) setUser(profile);
        }
      } catch (err) {
        console.warn("Navbar_2 could not fetch user profile:", err);
      }
    };
    fetchUser();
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
    { name: "Quiz", path: "/quiz", icon: Sparkles },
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

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-[#C3C6D7] px-3.5 sm:px-6 py-2 sticky top-0 z-30 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand Logo & Desktop Nav */}
          <div className="flex items-center gap-4 lg:gap-8 min-w-0">
            <div className="logo flex flex-shrink-0">
              <Link
                to="/dashboard"
                className="flex items-center gap-3 py-2 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md"
              >
                <img
                  src={logo}
                  alt="Learn-Steer Logo"
                  className="w-9 h-9 object-contain flex-shrink-0"
                />
                <p className="flex flex-col leading-tight">
                  <span className="text-[20px] font-extrabold tracking-[-0.4px] text-brand-ink">
                    Learn-Steer
                  </span>
                  <span className="text-[11px] font-semibold text-brand-slate">
                    by Sasnaka Sansada
                  </span>
                </p>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${isActive
                      ? "text-sky-2 bg-sky-50 shadow-xs"
                      : "text-brand-slate hover:text-brand-ink hover:bg-slate-50"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="relative flex items-center gap-1.5">
                      {item.name}
                      {isActive && (
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-sky-2 rounded-full" />
                      )}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right: Gamification Badges, User Profile, Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* Island Rank - Desktop Only */}
            <Link
              to="/progress"
              title="Island Rank #24 - View Leaderboard"
              className="hidden lg:flex items-center gap-1.5 bg-[#FFB25A]/[0.16] text-[#B05E12] px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#FFB25A]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <Trophy className="w-3.5 h-3.5 text-[#B05E12]" />
              <span>Island Rank #24</span>
            </Link>

            {/* Streak Badge - Responsive: icon+short text on mobile, full text on sm+ */}
            <Link
              to="/progress"
              title="12-day Streak - Keep it up!"
              className="flex items-center gap-1.5 bg-[#EEF1F5] text-brand-ink px-2.5 sm:px-3 py-1.5 rounded-full text-[12px] sm:text-[13px] font-bold hover:bg-[#E3E8EF] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <Flame className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 animate-pulse" />
              <span className="sm:hidden">12d</span>
              <span className="hidden sm:inline">12-day Streak</span>
            </Link>

            {/* Notifications Bell */}
            <button
              type="button"
              title="Notifications"
              aria-label="View notifications"
              className="relative p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>

            {/* Profile Avatar / User Info (Desktop) */}
            <Link
              to="/profile"
              title="Your Profile"
              className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#C3C6D7] hover:opacity-85 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md"
            >
              <Avatar
                name={userName}
                picture={user?.picture}
                size="w-8 h-8"
                textSize="text-xs"
                bg="bg-brand-ink"
              />
              <span className="hidden md:inline-block text-sm font-semibold text-brand-ink max-w-[120px] truncate">
                {userName}
              </span>
            </Link>

            {/* Logout Button (Desktop) */}
            <button
              type="button"
              onClick={handleLogout}
              title="Log out"
              aria-label="Log out"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#D9492F] bg-[#D9492F]/10 hover:bg-[#D9492F]/15 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden p-2 text-brand-ink hover:bg-[#EEF1F5] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 transition-transform duration-200 rotate-90 animate-modal-in" />
              ) : (
                <Menu className="w-6 h-6 transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ─── Mobile Slide-Out Drawer & Backdrop ──────────────────────────────── */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-brand-ink/40 backdrop-blur-xs z-40 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-[290px] sm:w-[320px] max-w-[85vw] bg-white z-50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out lg:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        aria-label="Mobile Navigation"
      >
        {/* Top Header of Drawer */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <Link
            to="/profile"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2.5 min-w-0 hover:opacity-85 transition-opacity"
          >
            <Avatar
              name={userName}
              picture={user?.picture}
              size="w-9 h-9"
              textSize="text-xs"
              bg="bg-brand-ink"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-brand-ink truncate leading-tight">
                {userName}
              </p>
              <p className="text-[11px] font-medium text-brand-slate truncate">
                {userEmail}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            className="p-1.5 text-slate-400 hover:text-brand-ink hover:bg-slate-200/60 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
          {/* Quick Stats Badges inside Mobile Menu */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/progress"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 bg-[#FFB25A]/[0.14] rounded-xl text-center hover:bg-[#FFB25A]/25 transition-colors"
            >
              <Trophy className="w-4 h-4 text-[#B05E12] mb-1" />
              <span className="text-[10px] uppercase font-bold text-[#B05E12]/80 tracking-wider">
                Island Rank
              </span>
              <span className="text-sm font-extrabold text-[#B05E12]">#24</span>
            </Link>

            <Link
              to="/progress"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 bg-[#EEF1F5] rounded-xl text-center hover:bg-[#E3E8EF] transition-colors"
            >
              <Flame className="w-4 h-4 text-orange-500 mb-1" />
              <span className="text-[10px] uppercase font-bold text-brand-slate tracking-wider">
                Daily Streak
              </span>
              <span className="text-sm font-extrabold text-brand-ink">12 Days</span>
            </Link>
          </div>

          {/* Primary Navigation List */}
          <div>
            <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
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
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
                        ? "bg-brand-ink text-white shadow-md shadow-blue-500/15"
                        : "text-slate-700 hover:bg-slate-100 hover:text-brand-ink"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <Icon
                            className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500"
                              }`}
                          />
                          <span>{item.name}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 ${isActive ? "text-white/70" : "text-slate-400"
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
            <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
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
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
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

        {/* Drawer Bottom Actions: Logout */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/50">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-[#D9492F] bg-[#D9492F]/10 hover:bg-[#D9492F]/15 active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navbar_2;
