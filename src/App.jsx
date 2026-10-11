import React from 'react';

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

//Importing Vercel Insights
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react"

//Importing Components
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';
import FloatingWhatsApp from './components/FloatingWhatsapp';

import SideBarLayout from './components/SideBarLayout';
import Home from './pages/Home';
import UserRegister from './pages/UserRegister';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Sample from './pages/Sample';
import Profile from './pages/Profile';
import SubjectBiology from './pages/SubjectBiology';
import LessonListPage from './pages/LessonListPage';
import SubjectList from './pages/SubjectList';
import LessonView from './pages/LessonView';
import RevisionPage from './pages/RevisionPage';
import PastPaperPage from './pages/pastPaperPage';
import MCQExamRoom from './pages/MCQExamRoom';
import ExamResultsAndReview from './pages/ExamResults&Review';
import MockExamSchedullingPage from './pages/MockExamSchedullingPage';
import ProgressAchievementsDashboard from './pages/ProgressAchievementsDashboard';




function App() {

    const location = useLocation();

    const isTakingExam = location.pathname.includes('/exam');

    return (
        <>
            <Analytics />
            <SpeedInsights />
            {!isTakingExam && <FloatingWhatsApp />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dash" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/register" element={<UserRegister />} />

                {/* Student Dashboard */}
                <Route path="/studentdashboard" element={<SideBarLayout><StudentDashboard /></SideBarLayout>} />
                <Route path="/exam/:examId" element={<ExamInterface />} />
                <Route path="/subjecthub" element={<SubjectBiology />} />
                <Route path="/lessonlist" element={<LessonListPage />} />
                <Route path="/subjectlist" element={<SubjectList />} />
                <Route path="/subjects" element={<SubjectList />} />
                <Route path="/lessonview" element={<LessonView />} />
                <Route path="/revision" element={<RevisionPage />} />
                <Route path="/pastpapers" element={<PastPaperPage />} />
                <Route path="/past-papers" element={<PastPaperPage />} />
                <Route path="/mcq-exam" element={<MCQExamRoom />} />
                <Route path="/exam-results" element={<SideBarLayout><ExamResultsAndReview /></SideBarLayout>} />

                <Route path="/mock-exams" element={<SideBarLayout><MockExamSchedullingPage /></SideBarLayout>} />
                <Route path="/progress" element={<SideBarLayout><ProgressAchievementsDashboard /></SideBarLayout>} />
                <Route path="/rankings" element={<SideBarLayout><ProgressAchievementsDashboard /></SideBarLayout>} />
                <Route path="/settings" element={<Profile />} />
                <Route path="/help" element={<ContactUs />} />
                <Route path="/privacy" element={<About />} />
                <Route path="/terms" element={<About />} />
                <Route path="/forum" element={<Dashboard />} />

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactUs />} />

                {/* Catch-all fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}

export default App;