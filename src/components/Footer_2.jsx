import React from 'react';
import { Link } from 'react-router-dom';

const Footer_2 = () => {
  return (
    <footer className="pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 md:px-8 border-t border-[#E2E8F0] bg-[#F8FAFC] text-brand-slate">
      <div className="max-w-6xl mx-auto">
        {/* Main 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Logos & Social Icons (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Dual Logo: Learn-Steer 2.0 & Sasnaka Sansada */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              {/* Learn-Steer 2.0 Brand Logo */}
              <Link to="/" className="inline-flex items-center gap-2.5 group flex-none">
                <img
                  src="/learnsteer-mark.png"
                  alt="Learn-Steer 2.0 logo"
                  loading="lazy"
                  decoding="async"
                  className="w-[52px] h-[52px] object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300 ease-out"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-heading font-extrabold text-[19px] text-brand-ink flex items-center gap-1.5 tracking-tight">
                    Learn-Steer
                    <span className="inline-flex h-4 items-center px-1.5 rounded-[5px] bg-gradient-to-br from-sky-1 to-sky-2 text-white text-[10px] font-bold shadow-xs">
                      2.0
                    </span>
                  </span>
                  <span className="mt-1 text-[10.5px] font-semibold text-brand-slate tracking-wide">
                    by Sasnaka Sansada
                  </span>
                </div>
              </Link>

              {/* Section Line Divider */}
              <div className="hidden sm:block h-9 w-[1.5px] bg-slate-300 flex-none" aria-hidden="true" />
              <div className="block sm:hidden w-28 border-t border-slate-200" aria-hidden="true" />

              {/* Sasnaka Sansada Foundation Emblem/Wordmark */}
              <a
                href="https://sasnaka.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:opacity-85 transition-opacity duration-300 ease-out flex-none"
                aria-label="Visit Sasnaka Sansada Foundation"
              >
                <img
                  src="/sasnaka-logo.png"
                  alt="Sasnaka Sansada Foundation"
                  loading="lazy"
                  decoding="async"
                  className="h-[60px] max-h-[80px] w-auto object-contain"
                />
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-4 text-brand-slate pt-1">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/SasnakaSansada/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/sasnaka_sansada/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.203.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@sasnaka_sansada"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.86-4.46V8.71a8.18 8.18 0 0 0 4.91 1.63V6.89a4.85 4.85 0 0 1-1-.2z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/sasnaka-sansada/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@SasnakaSansada"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: QUICK LINKS (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#team" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  Our Team
                </Link>
              </li>
              <li>
                <a
                  href="https://sasnaka.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-deep hover:underline transition-colors duration-200"
                >
                  Support Us
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: LEGAL (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
              Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/terms" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT US (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
              Contact Us
            </h4>
            <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
              <div>
                <a
                  href="tel:+94112882015"
                  className="hover:text-sky-deep transition-colors duration-200 font-medium text-brand-navy"
                >
                  +94 112 882 015
                </a>
              </div>
              <div>
                <a
                  href="mailto:info@sasnaka.org"
                  className="hover:text-sky-deep transition-colors duration-200 font-medium text-sky-2 hover:underline"
                >
                  info@sasnaka.org
                </a>
              </div>
              <div className="text-brand-slate pt-1">
                Sasnaka Sansada Foundation,
                <br />
                155/34, Pannipitiya Road,
                <br />
                Battaramulla,
                <br />
                Sri Lanka.
              </div>
            </div>
          </div>
        </div>

        {/* Clean Horizontal Divider */}
        <div className="my-6 sm:my-8 border-t border-[#E2E8F0]" />

        {/* Centered Copyright Bar */}
        <div className="text-center text-[11px] sm:text-xs text-brand-slate font-normal">
          © 2026 Sasnaka Sansada. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer_2;
