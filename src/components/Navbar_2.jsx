import React, { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import {
  FaTrophy,
  FaFire,
  FaBell,
  FaRightFromBracket
} from 'react-icons/fa6'
import { api } from '../services/api'

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name = "Student User", picture, size = "w-8 h-8", textSize = "text-xs", bg = "bg-indigo-500" }) => {
  if (picture) {
    return (
      <img src={picture} alt={name} className={`${size} rounded-full object-cover border border-slate-200 flex-shrink-0`} />
    );
  }
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "ST";
  return (
    <div className={`${size} ${bg} rounded-full flex items-center justify-center font-bold text-white ${textSize} flex-shrink-0 shadow-sm`}>
      {initials}
    </div>
  );
};

const Navbar_2 = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem('sasnaka_user');
      return cached ? JSON.parse(cached) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('sasnaka_token');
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

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to log out?")) {
      try {
        await api.logout();
      } catch (err) {
        console.warn("Logout error:", err);
      } finally {
        localStorage.removeItem('sasnaka_token');
        localStorage.removeItem('sasnaka_user');
        navigate('/login');
      }
    }
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Subjects", path: "/subjectlist" },
    { name: "Exams", path: "/pastpapers" },
    { name: "Resources", path: "/revision" },
  ];

  const userName = user?.name || user?.first_name || (user?.email ? user.email.split('@')[0] : "Student User");

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-0 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-blue-600 font-extrabold text-lg tracking-tight hover:opacity-90">
          Learn Steer
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-4 text-sm font-medium transition-all relative ${isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/progress"
          className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-amber-100 transition-colors"
        >
          <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
        </Link>
        <Link
          to="/progress"
          className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-orange-100 transition-colors"
        >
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
          onClick={handleLogout}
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

export default Navbar_2;