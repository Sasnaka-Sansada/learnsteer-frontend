import { useState } from 'react'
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
  const navItems = ["Dashboard", "Subjects", "Exams", "Resources"];
  const [active, setActive] = useState("Dashboard");
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-0 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-8">
            <span className="text-blue-600 font-extrabold text-lg tracking-tight">Learn Steer</span>
            <nav className="flex items-center gap-1">
              {navItems.map(item => (
                <button key={item} onClick={() => setActive(item)}
                  className={`px-4 py-4 text-sm font-medium transition-all relative ${active === item ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}`}>
                  {item}
                  {active === item && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-semibold">
              <FaTrophy className="w-3.5 h-3.5" /> Island Rank #24
            </div>
            <div className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-xs font-semibold">
              <FaFire className="w-3.5 h-3.5" /> 12-day Streak
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <FaBell className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 pl-1">
              <Avatar name="Kasun Perera" size="w-8 h-8" textSize="text-xs" bg="bg-indigo-500" />
              <span className="text-sm font-semibold text-gray-700">Kasun Perera</span>
            </div>
          </div>
        </header>
  )
}

export default Navbar_2