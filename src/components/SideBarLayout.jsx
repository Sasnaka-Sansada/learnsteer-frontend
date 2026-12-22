import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  BadgeQuestionMark,
  FileText,
  Layers,
  BarChart3,
  Settings2,
  HelpCircle,
  ChevronLeft,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import Navbar_2 from './Navbar_2'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'My Subjects', path: '/subjectlist', icon: ClipboardList },
  { label: 'Exams', path: '/pastpapers', icon: FileText },
  { label: 'Quiz', path: '/mcq-exam', icon: BadgeQuestionMark },
  { label: 'Resources', path: '/revision', icon: Layers },
  { label: 'Progress & Achievements', path: '/progress', icon: BarChart3 },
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
    <div className="min-h-screen bg-white overflow-x-clip">
      <Navbar_2 />
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`sticky top-[70px] h-[calc(100vh-70px)] self-start hidden md:flex md:flex-col ${isCollapsed ? 'md:w-20' : 'md:w-60'
            } bg-white border-r border-slate-200 transition-[width] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[width] motion-reduce:transition-none flex-shrink-0 z-10`}
        >
          {/* Floating Expand/Collapse Button on Border */}
          <button
            type="button"
            onClick={toggleSidebar}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!isCollapsed}
            className="absolute -right-3.5 top-5 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:shadow hover:bg-slate-50 hover:text-brand-ink active:scale-95 transition-[transform,background-color,color,box-shadow] duration-200 focus:outline-none focus:ring-2 focus:ring-sky-1 cursor-pointer"
          >
            <ChevronLeft
              size={14}
              className={`transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCollapsed ? 'rotate-180' : 'rotate-0'
                }`}
            />
          </button>


          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={isCollapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `group relative flex items-center rounded-full text-[13px] px-2 py-2.5 w-full transition-[background-color,color,box-shadow] duration-200 ${isActive
                      ? 'bg-gradient-to-r from-[#0F5FA8]/[0.14] via-[#3BA9E0]/[0.10] to-[#3BA9E0]/[0.03] text-brand-navy font-semibold shadow-[inset_0_0_0_1px_rgba(30,120,200,0.14)]'
                      : 'text-brand-slate font-medium hover:bg-[#3BA9E0]/[0.07] hover:text-brand-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        aria-hidden="true"
                        className={`absolute -left-3 top-1/2 -translate-y-1/2 w-[4px] rounded-r-full bg-gradient-to-b from-sky-1 to-sky-2 shadow-[0_0_10px_rgba(59,169,224,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? 'h-6 opacity-100 scale-y-100' : 'h-0 opacity-0 scale-y-50'
                          }`}
                      />
                      <span className="flex h-5 w-[39px] flex-shrink-0 items-center justify-center">
                        <Icon
                          size={18}
                          className={`transition-[transform,color] duration-200 group-hover:scale-105 ${isActive ? 'text-sky-2' : 'text-brand-slate group-hover:text-sky-2'
                            }`}
                        />
                      </span>
                      <span
                        className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCollapsed
                          ? 'max-w-0 opacity-0 -translate-x-2 pointer-events-none'
                          : 'max-w-[200px] opacity-100 translate-x-0'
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
          <div className="px-3 pb-5 mt-auto space-y-3">

            <div className="h-px bg-slate-100" />

            {/* Settings & Help */}
            <div className="space-y-1">
              <NavLink
                to="/profile"
                title={isCollapsed ? 'Settings' : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center rounded-full text-[13px] px-2 py-2 w-full transition-[background-color,color,box-shadow] duration-200 ${isActive
                    ? 'bg-gradient-to-r from-[#0F5FA8]/[0.14] via-[#3BA9E0]/[0.10] to-[#3BA9E0]/[0.03] text-brand-navy font-semibold shadow-[inset_0_0_0_1px_rgba(30,120,200,0.14)]'
                    : 'text-brand-slate font-medium hover:bg-[#3BA9E0]/[0.07] hover:text-brand-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-3 top-1/2 -translate-y-1/2 w-[4px] rounded-r-full bg-gradient-to-b from-sky-1 to-sky-2 shadow-[0_0_10px_rgba(59,169,224,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? 'h-5 opacity-100 scale-y-100' : 'h-0 opacity-0 scale-y-50'
                        }`}
                    />
                    <span className="flex h-5 w-[39px] flex-shrink-0 items-center justify-center">
                      <Settings2
                        size={16}
                        className={`transition-colors duration-200 ${isActive ? 'text-sky-2' : 'text-brand-slate group-hover:text-sky-2'
                          }`}
                      />
                    </span>
                    <span
                      className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform,margin] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCollapsed
                        ? 'max-w-0 opacity-0 -translate-x-2 ml-0 pointer-events-none'
                        : 'max-w-[140px] opacity-100 translate-x-0 ml-1'
                        }`}
                    >
                      Settings
                    </span>
                  </>
                )}
              </NavLink>
              <NavLink
                to="/contact"
                title={isCollapsed ? 'Help Center' : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center rounded-full text-[13px] px-2 py-2 w-full transition-[background-color,color,box-shadow] duration-200 ${isActive
                    ? 'bg-gradient-to-r from-[#0F5FA8]/[0.14] via-[#3BA9E0]/[0.10] to-[#3BA9E0]/[0.03] text-brand-navy font-semibold shadow-[inset_0_0_0_1px_rgba(30,120,200,0.14)]'
                    : 'text-brand-slate font-medium hover:bg-[#3BA9E0]/[0.07] hover:text-brand-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-3 top-1/2 -translate-y-1/2 w-[4px] rounded-r-full bg-gradient-to-b from-sky-1 to-sky-2 shadow-[0_0_10px_rgba(59,169,224,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? 'h-5 opacity-100 scale-y-100' : 'h-0 opacity-0 scale-y-50'
                        }`}
                    />
                    <span className="flex h-5 w-[39px] flex-shrink-0 items-center justify-center">
                      <HelpCircle
                        size={16}
                        className={`transition-colors duration-200 ${isActive ? 'text-sky-2' : 'text-brand-slate group-hover:text-sky-2'
                          }`}
                      />
                    </span>
                    <span
                      className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform,margin] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCollapsed
                        ? 'max-w-0 opacity-0 -translate-x-2 ml-0 pointer-events-none'
                        : 'max-w-[140px] opacity-100 translate-x-0 ml-1'
                        }`}
                    >
                      Help Center
                    </span>
                  </>
                )}
              </NavLink>
            </div>

            {/* Bottom Collapse/Expand Action */}
            <div className="pt-1 border-t border-slate-100">
              <button
                type="button"
                onClick={toggleSidebar}
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                aria-expanded={!isCollapsed}
                className="group flex items-center rounded-full text-[13px] font-medium text-brand-slate hover:bg-[#3BA9E0]/[0.07] hover:text-brand-ink px-2 py-2 w-full transition-colors duration-200 cursor-pointer"
              >
                <span className="flex h-5 w-[39px] flex-shrink-0 items-center justify-center">
                  {isCollapsed ? (
                    <PanelLeftOpen size={16} className="text-brand-slate group-hover:text-sky-2 transition-colors duration-200" />
                  ) : (
                    <PanelLeftClose size={16} className="text-brand-slate group-hover:text-sky-2 transition-colors duration-200" />
                  )}
                </span>
                <span
                  className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform,margin] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isCollapsed
                    ? 'max-w-0 opacity-0 -translate-x-2 ml-0 pointer-events-none'
                    : 'max-w-[140px] opacity-100 translate-x-0 ml-1'
                    }`}
                >
                  {isCollapsed ? 'Expand' : 'Collapse'}
                </span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-3.5 sm:p-6 lg:p-8 min-w-0">
          {children}
        </section>
      </div>
    </div>
  )
}

export default SideBarLayout
