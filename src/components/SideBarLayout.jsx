import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  BadgeQuestionMark,
  BarChart3,
  Settings2,
  HelpCircle,
  Zap,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import Navbar_2 from './Navbar_2'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'My Subjects', path: '/subjectlist', icon: ClipboardList },
  { label: 'Quiz', path: '/quiz', icon: BadgeQuestionMark },
  // { label: 'Exams Hub', path: '/exam-results', icon: Zap },
  // { label: 'Mock Exams', path: '/mock-exams', icon: Calendar },
  { label: 'Progress & Achievements', path: '/progress', icon: BarChart3 },
  // { label: 'Rankings', path: '/rankings', icon: BarChart3 },
]

const SideBarLayout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sasnaka_sidebar_collapsed') === 'true'
    } catch {
      return false
    }
  })

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev
      try {
        localStorage.setItem('sasnaka_sidebar_collapsed', String(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar_2 />
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`relative hidden md:flex md:flex-col ${
            isCollapsed ? 'md:w-20' : 'md:w-56 lg:w-60'
          } bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] sticky top-16 transition-[width] duration-300 ease-in-out flex-shrink-0 z-10`}
        >
          {/* Floating Expand/Collapse Button on Border */}
          <button
            type="button"
            onClick={toggleSidebar}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="absolute -right-3.5 top-5 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:shadow hover:bg-slate-50 hover:text-brand-ink transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-1 cursor-pointer"
          >
            {isCollapsed ? (
              <ChevronRight size={14} className="transition-transform duration-200" />
            ) : (
              <ChevronLeft size={14} className="transition-transform duration-200" />
            )}
          </button>

          {/* Blue Header */}
          <Link
            to="/dashboard"
            title="Student Portal - A/L Batch 2024"
            className="bg-brand-ink p-4 block transition-colors overflow-hidden"
          >
            <div
              className={`flex items-center ${
                isCollapsed ? 'justify-center' : 'gap-3'
              } transition-all duration-300`}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/20 text-white shadow-sm">
                <LayoutDashboard size={20} />
              </div>
              <div
                className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                  isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[160px] opacity-100'
                }`}
              >
                <p className="text-xs font-semibold text-blue-100 uppercase tracking-widest truncate">
                  Student Portal
                </p>
                <h2 className="text-sm font-bold text-white truncate">A/L Batch 2024</h2>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-x-hidden">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={isCollapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `group flex items-center rounded-lg text-[13px] font-medium transition-all duration-200 ${
                      isCollapsed ? 'justify-center px-0 py-2.5 h-10 w-full' : 'gap-3 px-3 py-2.5'
                    } ${
                      isActive
                        ? 'bg-brand-ink text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={18}
                        className={`flex-shrink-0 transition-colors duration-200 ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                      />
                      <span
                        className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                          isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[180px] opacity-100'
                        }`}
                      >
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Bottom Section */}
          <div className="px-3 pb-5 mt-auto space-y-3 overflow-x-hidden">
            {/* Start Daily Quiz Button */}
            <NavLink
              to="/mcq-exam"
              title="Start Daily Quiz"
              className={`flex items-center justify-center bg-brand-ink hover:-translate-y-0.5 text-white text-sm font-semibold rounded-full shadow-md shadow-blue-500/15 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 active:scale-[0.98] ${
                isCollapsed ? 'h-10 w-10 mx-auto p-0' : 'w-full gap-2 py-2.5 px-3'
              }`}
            >
              <Zap size={16} className="fill-white flex-shrink-0" />
              <span
                className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                  isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[150px] opacity-100'
                }`}
              >
                Start Daily Quiz
              </span>
            </NavLink>

            <div className="h-px bg-slate-100" />

            {/* Settings & Help */}
            <div className="space-y-1">
              <NavLink
                to="/profile"
                title={isCollapsed ? 'Settings' : undefined}
                className={`group flex items-center rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors ${
                  isCollapsed ? 'justify-center px-0 py-2 h-9 w-full' : 'gap-3 px-3 py-2'
                }`}
              >
                <Settings2
                  size={16}
                  className="text-slate-400 group-hover:text-slate-600 flex-shrink-0"
                />
                <span
                  className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                    isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[140px] opacity-100'
                  }`}
                >
                  Settings
                </span>
              </NavLink>
              <NavLink
                to="/contact"
                title={isCollapsed ? 'Help Center' : undefined}
                className={`group flex items-center rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors ${
                  isCollapsed ? 'justify-center px-0 py-2 h-9 w-full' : 'gap-3 px-3 py-2'
                }`}
              >
                <HelpCircle
                  size={16}
                  className="text-slate-400 group-hover:text-slate-600 flex-shrink-0"
                />
                <span
                  className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                    isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[140px] opacity-100'
                  }`}
                >
                  Help Center
                </span>
              </NavLink>
            </div>

            {/* Bottom Collapse/Expand Action */}
            <div className="pt-1 border-t border-slate-100">
              <button
                type="button"
                onClick={toggleSidebar}
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className={`flex items-center rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer w-full ${
                  isCollapsed ? 'justify-center px-0 py-2 h-9' : 'gap-3 px-3 py-2'
                }`}
              >
                {isCollapsed ? (
                  <PanelLeftOpen size={16} className="text-slate-400 flex-shrink-0" />
                ) : (
                  <>
                    <PanelLeftClose size={16} className="text-slate-400 flex-shrink-0" />
                    <span
                      className={`overflow-hidden transition-all duration-300 whitespace-nowrap ${
                        isCollapsed ? 'max-w-0 opacity-0 pointer-events-none' : 'max-w-[140px] opacity-100'
                      }`}
                    >
                      Collapse
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-6 lg:p-8 min-w-0 transition-all duration-300">
          {children}
        </section>
      </div>
    </div>
  )
}

export default SideBarLayout
