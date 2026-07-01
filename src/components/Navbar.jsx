import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Subjects', path: '/subjects' },
    { name: 'Contact', path: '/contact' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#F8F9FD] border-b border-slate-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-xl sm:text-2xl font-bold text-[#0B56D2] tracking-tight hover:opacity-90 transition-opacity">
              Learn Steer
            </Link>
          </div>

          {/* Center Links - Desktop */}
          <div className="hidden md:flex space-x-8 items-center justify-center flex-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-all duration-300 relative py-1 hover:text-[#0B56D2] ${isActive
                    ? 'text-[#0B56D2] border-b-2 border-[#0B56D2] pb-1'
                    : 'text-[#4A5568]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Section - Search & Login (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Search Bar / Icon */}
            <div className="relative flex items-center">
              <div
                className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out ${searchOpen ? 'w-48 pr-2 opacity-100' : 'w-0 opacity-0 pointer-events-none'
                  }`}
              >
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm bg-white border border-slate-200 rounded-full px-4 py-1.5 focus:outline-none focus:border-[#0B56D2] text-slate-800"
                />
              </div>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-slate-500 hover:text-[#0B56D2] transition-colors p-1.5 rounded-full hover:bg-slate-100"
                aria-label="Search"
              >
                <Search size={20} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Login Button */}
            <Link
              to="/login"
              className="text-sm font-semibold text-[#0B56D2] hover:text-[#094bc3] px-4 py-2 rounded-full border border-[#0B56D2] hover:bg-blue-50 transition-all duration-300"
            >
              Login
            </Link>

            {/* Signup Button */}
            <Link
              to="/register"
              className="bg-[#0B56D2] hover:bg-[#094bc3] text-white px-7 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 transform hover:-translate-y-[1px] active:translate-y-[0px] transition-all duration-300"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center space-x-4">
            {/* Search Mobile */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (isOpen) setIsOpen(false);
              }}
              className="text-slate-500 hover:text-[#0B56D2] transition-colors p-1.5 rounded-full"
            >
              <Search size={20} className="stroke-[2.5]" />
            </button>

            {/* Hamburger Menu */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                if (searchOpen) setSearchOpen(false);
              }}
              className="text-slate-600 hover:text-[#0B56D2] transition-colors p-1.5 rounded-md focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Input */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-100 bg-white">
          <div className="relative">
            <input
              type="text"
              placeholder="Search subjects, quizzes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-full pl-4 pr-10 py-2 focus:outline-none focus:border-[#0B56D2]"
            />
            <button className="absolute right-3 top-2.5 text-slate-400">
              <Search size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-slate-100 bg-white ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive
                  ? 'text-[#0B56D2] bg-blue-50 font-semibold'
                  : 'text-slate-600 hover:text-[#0B56D2] hover:bg-slate-50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#0B56D2] hover:bg-[#094bc3] text-white px-4 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-all duration-200"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;