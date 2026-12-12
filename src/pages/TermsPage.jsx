import React from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import { FileCheck, BookOpen, AlertCircle, ShieldAlert, Award, ChevronRight } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="ls-public min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <SiteHeader />

      <main id="main-content" className="flex flex-1 flex-col">
        {/* HEADER */}
        <section className="bg-gradient-to-b from-blue-50/70 via-white to-[#F8F9FD] py-12 md:py-16 border-b border-slate-200/60">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100/70 border border-blue-200 px-4 py-1.5 rounded-full mb-4 text-xs font-bold text-[#0B56D2] uppercase tracking-wider">
              <FileCheck size={14} />
              <span>Student Agreement</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
              Terms of Service
            </h1>
            <p className="mt-3 text-slate-500 text-sm">
              Last Updated: October 2024 · Effective for all registered students and visitors
            </p>
          </div>
        </section>

        {/* CONTENT */}
        <section className="py-12 max-w-4xl mx-auto px-6 w-full flex-1">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200/80 shadow-sm space-y-8">
          
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">1</span>
                Acceptance of Terms
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                By registering an account, accessing educational resources, or attempting mock quizzes on Learn Steer, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please discontinue using the platform.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">2</span>
                Educational Purpose & Fair Use
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All learning materials, videos, lesson notes, and past paper wiwarana provided on Learn Steer are strictly for individual, non-commercial educational study. Redistribution, mass downloading, scraping, or reselling of platform content without explicit written consent from Sasnaka Sansada is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">3</span>
                Academic Integrity in Mock Exams
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn Steer maintains competitive island-wide rankings and simulated Z-Scores to help candidates measure their genuine readiness for the official G.C.E. Advanced Level. Users must undertake timed mock exams honestly without automated bots, unauthorized scripts, or illicit answer-sharing. Accounts found compromising leaderboard integrity may have their exam records reset.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">4</span>
                Account Security & User Obligations
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                You are responsible for safeguarding your login credentials. You agree to notify us immediately of any unauthorized access to your account. You agree not to upload harmful content, defamatory comments in discussion forums, or disrupt the operation of the platform.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">5</span>
                Disclaimer & Predictive Analytics
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                The predicted Z-Score and Island Rank contexts provided on this platform are advisory statistical estimates designed for revision guidance. While calculated carefully using historical distribution models, they do not guarantee official results released by the Department of Examinations, Sri Lanka.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">6</span>
                Questions & Contact
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                For any legal or terms-related questions, please visit our <Link to="/contact" className="text-[#0B56D2] font-bold hover:underline">Contact Us</Link> page or email <a href="mailto:info@sasnaka.org" className="text-[#0B56D2] font-bold hover:underline">info@sasnaka.org</a>.
              </p>
            </div>

          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
