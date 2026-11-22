import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import BrandCard from './BrandCard';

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
    <nav className="sticky top-0 z-50 w-full bg-white  py-2 md:py-6  transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0 flex items-center">
            {/* <Link to="/" className="text-xl sm:text-2xl font-bold text-brand-ink tracking-tight hover:opacity-90 transition-opacity flex gap-3 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md">
               <img src={logo} className='w-10 md:w-16 md:h-16 h-10 object-contain flex-shrink-0' ></img> <p className="flex flex-col leading-tight">
                      <span className="text-[20px] font-extrabold tracking-[-0.4px] text-brand-ink"> Learn-Steer</span>
                      <span className="text-[11px] font-semibold text-brand-slate">by Sasnaka Sansada</span>
                     </p>
            </Link> */}
            <BrandCard path="/"/>
          </div>

          {/* Center Links - Desktop */}
          <div className="hidden md:flex space-x-8 items-center justify-center flex-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-all duration-300 relative py-1 hover:text-sky-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${isActive
                    ? 'text-sky-2 border-b-2 border-sky-2 pb-1'
                    : 'text-brand-slate'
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
                  className="w-full text-[14.5px] bg-white border border-[#C3C6D7] rounded-full px-4 py-1.5 focus:outline-none focus:border-sky-2 focus:ring-2 focus:ring-sky-1/30 text-brand-ink placeholder:text-brand-slate"
                />
              </div>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-brand-slate hover:text-sky-2 transition-colors p-1.5 rounded-full hover:bg-[#EEF1F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
                aria-label="Search"
              >
                <Search size={20} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Login Button */}
            <Link
              to="/login"
              className="text-sm font-bold text-brand-ink px-5 py-2 rounded-full border border-[#C3C6D7] bg-white hover:bg-[#EEF1F5] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              Login
            </Link>

            {/* Signup Button */}
            <Link
              to="/register"
              className="bg-brand-ink text-white px-7 py-2.5 rounded-full text-sm font-bold shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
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
              className="text-brand-slate hover:text-sky-2 transition-colors p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <Search size={20} className="stroke-[2.5]" />
            </button>

            {/* Hamburger Menu */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                if (searchOpen) setSearchOpen(false);
              }}
              className="text-brand-ink hover:text-sky-2 transition-colors p-1.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Input */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-[#C3C6D7] bg-white">
          <div className="relative">
            <input
              type="text"
              placeholder="Search subjects, quizzes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-[14.5px] bg-[#EEF1F5] border border-[#C3C6D7] rounded-full pl-4 pr-10 py-2 focus:outline-none focus:border-sky-2 focus:ring-2 focus:ring-sky-1/30 text-brand-ink placeholder:text-brand-slate"
            />
            <button className="absolute right-3 top-2.5 text-brand-slate">
              <Search size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-[#C3C6D7] bg-white ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-[13px] text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 ${isActive
                  ? 'text-sky-2 bg-sky-2/10 font-bold'
                  : 'text-brand-slate hover:text-sky-2 hover:bg-[#EEF1F5]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-[#C3C6D7]">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-brand-ink text-white px-4 py-2.5 rounded-full text-sm font-bold shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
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