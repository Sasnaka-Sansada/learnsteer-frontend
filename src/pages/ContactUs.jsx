import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer_2';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Clock,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const faqs = [
  {
    q: 'Is Learn Steer completely free for all students?',
    a: 'Yes! Learn Steer is 100% free forever. There are no subscription fees, premium paywalls, or hidden charges. The platform is supported by volunteer educators and non-profit initiatives to help every Sri Lankan A/L student succeed.'
  },
  {
    q: 'How does the Mock Exam room work and how is my time tracked?',
    a: 'Our mock exam rooms simulate real exam conditions. You have a timed countdown matching official G.C.E. A/L duration, interactive question navigation, option selection, and flagging. Once submitted, your score is calculated with instant breakdown by topic.'
  },
  {
    q: 'How is the predicted Z-Score calculated?',
    a: 'Predicted Z-Scores are calculated using standardized statistical distribution models based on historical examination grade cutoffs, standard deviation across peer attempts, and topic weighting.'
  },
  {
    q: 'Can I retake past papers or review past attempts?',
    a: 'Yes, you can retake any past paper or mock exam at any time. You can also view comprehensive answer wiwarana (detailed explanations) with correct answers highlighted for every single question.'
  },
  {
    q: 'What should I do if I notice an error in a question or answer?',
    a: 'Please use the contact form on this page or flag the question during the exam. Our academic review board checks student reports daily and updates question wiwarana promptly.'
  }
];

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    stream: 'Bio Science',
    category: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    // Simulate successful form submission
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <Navbar />

      {/* HEADER SECTION */}
      <section className="bg-gradient-to-b from-blue-50/80 via-white to-[#F8F9FD] py-14 md:py-20 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100/70 border border-blue-200 px-4 py-1.5 rounded-full mb-4 text-xs font-bold text-[#0B56D2] uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Support & Help Desk</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            How Can We <span className="text-[#0B56D2]">Help You?</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Have questions about taking mock exams, navigating subjects, or accessing wiwarana? Reach out to our student support team or check our frequently asked questions below.
          </p>
        </div>
      </section>

      {/* CONTACT INFO TILES */}
      <section className="py-10 max-w-7xl mx-auto px-6 lg:px-8 w-full -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: WhatsApp Hotline */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Student Hotline</h3>
              <p className="text-xs text-slate-400 mt-0.5">Direct Voice & WhatsApp</p>
              <a 
                href="https://wa.me/94703445342" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block mt-2 text-sm font-bold text-[#0B56D2] hover:underline"
              >
                +94 70 344 5342
              </a>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <Clock size={11} /> 8:00 AM - 8:00 PM (Daily)
              </p>
            </div>
          </div>

          {/* Card 2: Email Support */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B56D2] flex items-center justify-center flex-shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Official Email</h3>
              <p className="text-xs text-slate-400 mt-0.5">Academic & Technical Inquiries</p>
              <a 
                href="mailto:contact@learnsteer.lk" 
                className="inline-block mt-2 text-sm font-bold text-[#0B56D2] hover:underline"
              >
                contact@learnsteer.lk
              </a>
              <p className="text-[11px] text-slate-400 mt-1">Average response: &lt; 24 Hours</p>
            </div>
          </div>

          {/* Card 3: Head Office */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Sasnaka Sansada</h3>
              <p className="text-xs text-slate-400 mt-0.5">Education & Innovation Centre</p>
              <p className="text-xs font-semibold text-slate-700 mt-2">
                Colombo & Gampaha, Sri Lanka
              </p>
              <p className="text-[11px] text-slate-400 mt-1">Island-wide Student Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* FORM & FAQ SPLIT SECTION */}
      <section className="py-12 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: INQUIRY FORM (7 COLS) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-10 border border-slate-200/80 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900">Send Us a Message</h2>
            <p className="text-slate-500 text-sm mt-1 mb-8">
              Fill in your details and our academic coordination team will get back to you promptly.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-extrabold text-emerald-900">Message Received!</h3>
                <p className="text-sm text-emerald-700 mt-2 max-w-md leading-relaxed">
                  Thank you for reaching out, <strong>{formData.name}</strong>. Our student support coordinator has received your message and will reply via <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', stream: 'Bio Science', category: 'General Inquiry', message: '' });
                  }}
                  className="mt-6 px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-full hover:bg-emerald-700 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kasun Bandara"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0B56D2] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. kasun@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0B56D2] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      A/L Stream
                    </label>
                    <select
                      value={formData.stream}
                      onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#0B56D2] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Bio Science">Bio Science</option>
                      <option value="Physical Science">Physical Science (Maths)</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Technology">Technology</option>
                      <option value="Arts">Arts</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#0B56D2] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Question / Wiwarana Feedback">Question / Wiwarana Feedback</option>
                      <option value="Login / Account Help">Login / Account Help</option>
                      <option value="Mock Exam Scheduling">Mock Exam Scheduling</option>
                      <option value="Volunteer / Tutor Collaboration">Volunteer / Tutor Collaboration</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Message / Question Details *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Type your message, question ID, or inquiry here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0B56D2] focus:bg-white transition-all resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#0B56D2] hover:bg-[#094bc3] text-white px-8 py-3.5 rounded-xl text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={16} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: FAQ ACCORDION (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <HelpCircle size={20} className="text-[#0B56D2]" />
                <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Quick answers to common questions about Learn Steer.
              </p>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200/80 rounded-2xl overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 bg-slate-50 hover:bg-slate-100/70 transition-colors"
                      >
                        <span className="text-[13px] font-bold text-slate-800 leading-snug">
                          {faq.q}
                        </span>
                        {isOpen ? (
                          <ChevronUp size={16} className="text-[#0B56D2] flex-shrink-0" />
                        ) : (
                          <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 py-3.5 text-xs text-slate-600 bg-white leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct WhatsApp Callout Banner */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-md flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider">Fastest Response</p>
                <h3 className="text-base font-extrabold text-white mt-0.5">Need immediate assistance?</h3>
                <p className="text-xs text-emerald-100 mt-1">Chat directly with a student support mentor on WhatsApp.</p>
              </div>
              <a
                href="https://wa.me/94703445342"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-emerald-800 hover:bg-emerald-50 px-4 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 flex-shrink-0"
              >
                <span>WhatsApp</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}