import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Compass, Home, LayoutDashboard, BookOpen, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-6">
        <div className="max-w-xl w-full text-center flex flex-col items-center">
          {/* Glowing 404 Badge */}
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B56D2] shadow-sm">
              <Compass size={48} className="animate-pulse" />
            </div>
            <span className="absolute -bottom-2 -right-2 bg-[#0B56D2] text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md">
              404 ERROR
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Page Not Found
          </h1>

          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed max-w-md">
            Oops! The page you were looking for doesn&#39;t seem to exist or may have been moved. Let&#39;s get you back on track with your study session.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-3.5 justify-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all"
            >
              <ArrowLeft size={16} />
              <span>Go Back</span>
            </button>

            <Link
              to="/dashboard"
              className="flex items-center gap-2 bg-[#0B56D2] hover:bg-[#094bc3] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-lg transition-all"
            >
              <LayoutDashboard size={16} />
              <span>Student Dashboard</span>
            </Link>

            <Link
              to="/"
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
            >
              <Home size={16} />
              <span>Home</span>
            </Link>
          </div>

          {/* Quick links to core study hubs */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 w-full">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              Explore Popular Sections
            </p>
            <div className="flex flex-wrap gap-3 justify-center text-xs font-semibold">
              <Link to="/subjectlist" className="text-[#0B56D2] hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                Subjects Catalog
              </Link>
              <Link to="/pastpapers" className="text-[#0B56D2] hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                A/L Past Papers
              </Link>
              <Link to="/revision" className="text-[#0B56D2] hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                Revision Notes
              </Link>
              <Link to="/mock-exams" className="text-[#0B56D2] hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                Mock Exams
              </Link>
              <Link to="/contact" className="text-[#0B56D2] hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
