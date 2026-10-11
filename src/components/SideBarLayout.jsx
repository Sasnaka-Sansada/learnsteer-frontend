import React from 'react'
import { NavLink, Link } from 'react-router-dom'

import { LayoutDashboard, BookOpen, ClipboardList, CalendarDays, BarChart3, Settings2, HelpCircle, Zap, Calendar } from 'lucide-react'
import Navbar_2 from './Navbar_2'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'My Subjects', path: '/subjectlist', icon: ClipboardList },
  { label: 'Exams Hub', path: '/exam-results', icon: Zap },
  { label: 'Mock Exams', path: '/mock-exams', icon: Calendar },
  { label: 'Progress & Achievements', path: '/progress', icon: BarChart3 },
  { label: 'Rankings', path: '/rankings', icon: BarChart3 },

]

const SideBarLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar_2 />
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex md:flex-col md:w-56 lg:w-60 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] sticky top-16">
          {/* Blue Header */}
          <Link to="/dashboard" className="bg-gradient-to-br from-[#0B56D2] to-[#1a6cf0] px-5 py-5 block hover:opacity-95 transition-opacity">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white">
                <LayoutDashboard size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-100 uppercase tracking-widest">Student Portal</p>
                <h2 className="text-sm font-bold text-white">A/L Batch 2024</h2>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${isActive
                      ? 'bg-[#0B56D2] text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Bottom Section */}
          <div className="px-3 pb-5 mt-auto space-y-3">
            {/* Start Daily Quiz Button */}
            <NavLink to="/mcq-exam" className="flex items-center justify-center gap-2 w-full bg-[#0B56D2] hover:bg-[#094bc3] text-white text-sm font-semibold py-2.5 rounded-full shadow-md shadow-blue-500/15 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 active:scale-[0.98]">
              <Zap size={16} className="fill-white" />
              Start Daily Quiz
            </NavLink>

            <div className="h-px bg-slate-100" />

            {/* Settings & Help */}
            <div className="space-y-1">
              <NavLink
                to="/profile"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <Settings2 size={16} className="text-slate-400" />
                Settings
              </NavLink>
              <NavLink
                to="/contact"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
              >
                <HelpCircle size={16} className="text-slate-400" />
                Help Center
              </NavLink>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-6 lg:p-8">
          {children}
        </section>
      </div>
    </div>
  )
}

export default SideBarLayout