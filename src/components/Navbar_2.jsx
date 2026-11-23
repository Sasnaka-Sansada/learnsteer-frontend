import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaTrophy, FaFire, FaBell, FaRightFromBracket } from "react-icons/fa6";
import { api } from "../services/api";
import { Menu } from "lucide-react";
import BrandCard from "./BrandCard";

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
    } catch (e) {
      return e;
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
    <header className="w-full bg-white border-b border-[#C3C6D7] px-6 py-2 md:py-7 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-8">
        <div className="logo flex">
          <BrandCard path="/dashboard"/>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-4 text-sm font-medium transition-all relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${isActive ? "text-sky-2" : "text-brand-slate hover:text-brand-ink"}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="hidden md:flex items-center gap-3">
        <Link
          to="/progress"
          className="flex items-center gap-1.5 bg-[#FFB25A]/[0.16] text-[#B05E12] px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#FFB25A]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
        >
          <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
        </Link>
        <Link
          to="/progress"
          className="flex items-center gap-1.5 bg-[#EEF1F5] text-brand-ink px-3 py-1.5 rounded-full text-[13px] font-bold hover:bg-[#E3E8EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
        >
          <FaFire className="w-3.5 h-3.5" /> 12-day Streak
        </Link>
        <button className="p-2 text-brand-slate hover:text-brand-ink hover:bg-[#EEF1F5] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1">
          <FaBell className="w-4 h-4" />
        </button>

        <Link
          to="/profile"
          className="flex items-center gap-2 pl-2 border-l border-[#C3C6D7] hover:opacity-80 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md"
        >
          <Avatar
            name={userName}
            picture={user?.picture}
            size="w-8 h-8"
            textSize="text-xs"
            bg="bg-brand-ink"
          />
          <span className="text-sm font-semibold text-brand-ink max-w-[120px] truncate">
            {userName}
          </span>
        </Link>

        <button
          onClick={handleLogout}
          title="Logout"
          className="ml-1 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#D9492F] bg-[#D9492F]/10 hover:bg-[#D9492F]/15 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
        >
          <FaRightFromBracket className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
      <button className="md:hidden">
        <Menu size={22}/>
      </button>
    </header>
  );
};

export default Navbar_2;
