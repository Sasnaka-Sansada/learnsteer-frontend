import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import img1 from '../assets/images/home-img1.png'
import { FaArrowRight, FaRegPlayCircle } from "react-icons/fa";
import { Clapperboard, FileText, Notebook, FileQuestion, ArrowUpRight, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className='flex flex-row items-center gap-10 px-8 py-12'>
        <div className='flex-1 flex flex-col'>
          <div className='inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-3 rounded-full mb-4 border border-blue-200 shadow-sm w-fit'>
            <Sparkles size={18} className='text-[#004AC6] flex-shrink-0' />
            <h5 className='text-sm font-semibold text-blue-900'>Official Platform For Sri Lankan Students</h5>
          </div>
          <h1 className='text-6xl font-bold leading-tight'>Free A/L Students</h1>
          <h1 className='text-6xl font-bold leading-tight'>Sri Lanka - <span className='text-[#004AC6]'>Learn</span></h1>
          <h1 className='text-6xl font-bold leading-tight'> <span className='text-[#004AC6]'>Smarter.</span>Score</h1>
          <h1 className='text-6xl font-bold leading-tight'>Higher.</h1>

          <p className='mt-10'>
            The all-in-one free self-learning portal for Sri Lankan A/L students -
            videos, past papers, revision notes & mock exams.
          </p>

          <div className='mt-10 flex flex-row items-center gap-4'>
            <Link to="/register" className='btn-primary flex flex-row items-center gap-2 bg-[#004AC6] text-white px-6 py-3 rounded-lg hover:bg-[#003A9E] transition duration-300 font-semibold'>
              Get Started
              <FaArrowRight />
            </Link>
            <Link to="/lessonlist" className='btn-secondary flex flex-row items-center gap-2 border bg-[#F3F3FE] border-[#C3C6D7] px-6 py-3 rounded-lg hover:bg-[#003A9E] hover:text-white transition duration-300 font-semibold text-slate-700'>
              <FaRegPlayCircle />
              Watch Demo
            </Link>
          </div>

          <div className="flex flex-row items-center gap-4 mt-10">
            <div className="flex flex-col items-start gap-1 text-gray-600">
              <h4 className='text-[24px] font-bold'>10K+</h4>
              <p className="text-sm">Active Students</p>
            </div>
            <div className="w-[2px] h-12 bg-gray-300"></div>
            <div className="flex flex-col items-start gap-1 text-gray-600">
              <h4 className='text-[24px] font-bold'>4.9/5</h4>
              <p className="text-sm">Rating</p>
            </div>

          </div>
        </div>
        <div className='flex-1 '>
          <img className='w-[500px] h-auto' src={img1} alt="home-img" />
        </div>
      </div>
      <div className='bg-[#F3F3FE] py-12 px-8'>
        <div className="w-full items-center flex flex-col gap-4">
          <h2 className='text-[#0F172A] text-[48px] font-bold'>Everything You Need to Ace Your A/Ls</h2>
          <p>Comprehensive resources tailored specifically for the Sri Lankan Advanced Level</p>
        </div>

        <div className='grid gap-6 grid-cols-1 md:grid-cols-3 mt-10'>
          {/* Video Lessons */}
          <Link to="/lessonlist" className='relative overflow-hidden rounded-[28px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] md:col-span-2 flex flex-col justify-between min-h-[280px] hover:shadow-xl transition-all cursor-pointer group'>
            <div className='relative z-10'>
              <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#004AC6]'>
                <Clapperboard size={24} />
              </div>
              <h3 className='mt-6 text-2xl font-semibold text-[#0F172A] group-hover:text-[#004AC6] transition-colors'>Video Lessons</h3>
              <p className='mt-3 text-sm leading-6 text-[#475569] max-w-md'>
                Access 1000+ high-quality video tutorials covering Physics, Chemistry, Biology, and Math by expert teachers.
              </p>
            </div>
            <div className='mt-6 flex flex-wrap gap-2 relative z-10'>
              <span className='rounded-full bg-[#F1F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#475569]'>1000+ Videos</span>
              <span className='rounded-full bg-[#F1F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#475569]'>Topic-wise</span>
              <span className='rounded-full bg-[#F1F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#475569]'>HD Quality</span>
            </div>
            {/* Play Button Watermark */}
            <div className='absolute right-0 bottom-0 translate-x-12 translate-y-12 pointer-events-none select-none z-0'>
              <svg width="260" height="260" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className='text-[#F1F5F9]/80'>
                <circle cx="50" cy="50" r="50" fill="currentColor" />
                <polygon points="40,30 70,50 40,70" fill="white" />
              </svg>
            </div>
          </Link>

          {/* Past Papers */}
          <Link to="/pastpapers" className='rounded-[28px] bg-[#F1F3FF] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.03)] md:col-span-1 flex flex-col justify-between min-h-[280px] hover:shadow-xl transition-all cursor-pointer group'>
            <div>
              <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#065F46]'>
                <FileText size={24} />
              </div>
              <h3 className='mt-6 text-2xl font-semibold text-[#0F172A] group-hover:text-[#065F46] transition-colors'>Past Papers</h3>
              <p className='mt-3 text-sm leading-6 text-[#475569]'>
                Master the exam pattern with over 500+ structured and MCQ past papers from 2000-2023.
              </p>
            </div>
            <div className='mt-6 flex items-center justify-between'>
              <span className='text-xl font-bold text-[#065F46]'>500+ Papers</span>
              <ArrowUpRight size={24} className='text-[#065F46] font-bold group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
            </div>
          </Link>

          {/* Revision Notes */}
          <Link to="/revision" className='rounded-[28px] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] md:col-span-1 border-t-4 border-[#7C3AED] flex flex-col justify-between min-h-[280px] hover:shadow-xl transition-all cursor-pointer group'>
            <div>
              <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFEDD5] text-[#D97706]'>
                <Notebook size={24} />
              </div>
              <h3 className='mt-6 text-2xl font-semibold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors'>Revision Notes</h3>
              <p className='mt-3 text-sm leading-6 text-[#475569]'>
                Concise, curriculum-aligned 25 sets of revision modules for last-minute study sessions.
              </p>
            </div>
            <div className='mt-6'>
              <span className='text-xl font-bold text-[#B45309]'>25 Key Sets</span>
            </div>
          </Link>

          {/* Mock Exams */}
          <div className='rounded-[28px] bg-[#1E293B] p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] md:col-span-2 flex flex-col justify-between min-h-[280px] relative overflow-hidden'>
            <div className='grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full w-full'>
              <div className='md:col-span-7 flex flex-col justify-between h-full'>
                <div>
                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#60A5FA]'>
                    <FileQuestion size={24} />
                  </div>
                  <h3 className='mt-6 text-2xl font-semibold'>Mock Exams</h3>
                  <p className='mt-3 text-sm leading-6 text-white/70'>
                    Real-time timed exams with island-wide rankings to gauge your true potential before the real deal.
                  </p>
                </div>
                <div className='mt-6'>
                  <Link to="/mcq-exam" className='inline-block rounded-xl bg-[#004AC6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#003A9E]'>
                    Launch Exam Simulator
                  </Link>
                </div>
              </div>
              <div className='md:col-span-5 flex flex-col gap-4 w-full'>
                <div className='rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 shadow-xl'>
                  <div className='flex justify-between items-center mb-3'>
                    <span className='text-sm font-semibold text-white/90'>Biology MCQ Model #4</span>
                    <span className='text-xs font-medium text-white/60 bg-white/5 px-2 py-0.5 rounded-full'>Active</span>
                  </div>
                  <div className='w-full bg-white/10 h-1.5 rounded-full overflow-hidden'>
                    <div className='bg-[#3B82F6] h-full rounded-full w-[70%]'></div>
                  </div>
                </div>
                <div className='rounded-2xl bg-white/[0.02] border border-white/[0.03] p-4 opacity-50'>
                  <div className='flex justify-between items-center'>
                    <span className='text-sm font-semibold text-white/50'>Physics Structural #2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='container flex flex-col justify-normal items-center mx-auto mb-10'>
        <div className='bg-[#2563EB] text-center flex flex-col w-[800px] max-w-full items-center justify-center rounded-[28px] px-6 py-8'>
          <h2 className='text-white text-[48px] font-semibold'>Ready to Ace Your Exams?</h2>
          <p className='text-white'>Join thousands of Sri Lankan students who are transforming their study habits with Learn Steer.</p>
          <div className='flex gap-4 mt-10 flex-wrap justify-center'>
            <Link to="/register" className='rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#004AC6] transition hover:bg-[#004AC6] hover:text-white'>
              Create Free Account
            </Link>
            <Link to="/subjectlist" className='rounded-xl border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004AC6] hover:text-white'>
              Explore Subjects
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Home