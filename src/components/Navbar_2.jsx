import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  FaTrophy,
  FaFire,
  FaChartBar,
  FaBell
} from 'react-icons/fa6'

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name, size = "w-8 h-8", textSize = "text-xs", bg = "bg-indigo-200" }) => {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("");
  return (
    <div className={`${size} ${bg} rounded-full flex items-center justify-center font-bold text-indigo-800 ${textSize} flex-shrink-0`}>
      {initials}
    </div>
  );
};

const Navbar_2 = () => {
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Subjects", path: "/subjectlist" },
    { name: "Exams", path: "/pastpapers" },
    { name: "Resources", path: "/revision" },
  ];
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-0 flex items-center justify-between sticky top-0 z-20">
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
            <Link to="/progress" className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-amber-100 transition-colors">
              <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
            </Link>
            <Link to="/progress" className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-orange-100 transition-colors">
              <FaFire className="w-3.5 h-3.5" /> 12-day Streak
            </Link>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <FaBell className="w-4 h-4" />
            </button>
            <Link to="/profile" className="flex items-center gap-2 pl-1 hover:opacity-80 transition-opacity">
              <Avatar name="Kasun Perera" size="w-8 h-8" textSize="text-xs" bg="bg-indigo-500" />
              <span className="text-sm font-semibold text-gray-700">Kasun Perera</span>
            </Link>
          </div>
        </header>
  )
}

export default Navbar_2