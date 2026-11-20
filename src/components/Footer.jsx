import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, AtSign, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#E2E8F0] pt-16 pb-8 px-6 lg:px-8 border-t border-slate-300/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="flex flex-col">
            <Link to="/" className="text-2xl font-bold text-[#0B56D2] tracking-tight hover:opacity-90 transition-opacity">
              Learn Steer
            </Link>
            <p className="mt-4 text-sm text-[#475569] leading-relaxed max-w-xs">
              Empowering Sri Lankan A/L students with premium learning tools, completely free of charge. Your success is our mission.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-[#0F172A] font-bold text-base mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/subjectlist" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Subjects Catalog
                </Link>
              </li>
              <li>
                <Link to="/past-papers" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Past Papers
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-[#0F172A] font-bold text-base mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/help" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/forum" className="text-sm text-[#475569] hover:text-[#0B56D2] transition-colors duration-200">
                  Student Forum
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us Column */}
          <div>
            <h4 className="text-[#0F172A] font-bold text-base mb-4">Follow Us</h4>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#475569] hover:text-[#0B56D2] shadow-sm transition-all duration-200" aria-label="Awards">
                <Award size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#475569] hover:text-[#0B56D2] shadow-sm transition-all duration-200" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#475569] hover:text-[#0B56D2] shadow-sm transition-all duration-200" aria-label="AtSign">
                <AtSign size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-slate-300/60 my-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#475569] gap-4">
          <p>© 2024 Learn Steer. Empowering Sri Lankan A/L Students.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-[#0B56D2] transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#0B56D2] transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;