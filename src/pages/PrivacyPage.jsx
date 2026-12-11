import React from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import { Shield, Lock, Eye, FileText, CheckCircle2, ChevronRight } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="ls-public min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <SiteHeader />

      <main id="main-content" className="flex flex-1 flex-col">
        {/* HEADER */}
        <section className="bg-gradient-to-b from-blue-50/70 via-white to-[#F8F9FD] py-12 md:py-16 border-b border-slate-200/60">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100/70 border border-blue-200 px-4 py-1.5 rounded-full mb-4 text-xs font-bold text-[#0B56D2] uppercase tracking-wider">
              <Shield size={14} />
              <span>Privacy & Data Protection</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-3 text-slate-500 text-sm">
              Last Updated: October 2024 · Effective for all Learn Steer students & users
            </p>
          </div>
        </section>

        {/* CONTENT */}
        <section className="py-12 max-w-4xl mx-auto px-6 w-full flex-1">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200/80 shadow-sm space-y-8">
          
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">1</span>
                Our Commitment to Student Privacy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn Steer, operated under the Sasnaka Sansada educational initiative, is strictly dedicated to safeguarding the personal information and learning analytics of our student community. As a non-profit educational platform, <strong>we never sell, rent, or trade your personal data to commercial third parties or advertisers</strong>.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">2</span>
                Information We Collect
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                We collect only the minimum required information necessary to provide tailored educational tracking and accurate peer benchmark analytics:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Account Information:</strong> Full name, email address, password hash, and optional profile photo.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Academic Profile:</strong> A/L examination batch year, study stream (e.g. Bio Science, Physical Science), school name, and home district.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Exam & Practice Analytics:</strong> MCQ choices, completion times, score histories, flagged questions, and unit progress.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">3</span>
                How We Use Your Information
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your data is exclusively utilized for educational and platform purposes:
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
                <li>Personalizing dashboard progress tracking and recommending weak-area revision sets.</li>
                <li>Calculating island rank context and statistical predicted Z-Score estimates.</li>
                <li>Authenticating your session and securely maintaining your test history.</li>
                <li>Notifying you regarding scheduled mock exams, new past paper uploads, or system updates.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">4</span>
                Security & Storage
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We employ industry-standard encryption protocols (including HTTPS/TLS transport encryption and secure password hashing algorithms) to prevent unauthorized access or disclosure of your account.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0B56D2] flex items-center justify-center text-xs font-black">5</span>
                Your Rights & Account Deletion
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                You maintain full ownership of your data. You may view or update your profile details at any time through the <Link to="/profile" className="text-[#0B56D2] font-bold hover:underline">Profile Settings</Link> page. If you wish to permanently delete your account and associated quiz records, please contact our support desk at <a href="mailto:info@sasnaka.org" className="text-[#0B56D2] font-bold hover:underline">info@sasnaka.org</a>.
              </p>
            </div>

          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
