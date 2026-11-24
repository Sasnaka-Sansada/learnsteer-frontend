import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Importing Vercel Insights
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// Importing Components & Layouts
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';
import FloatingWhatsApp from './components/FloatingWhatsapp';
import SideBarLayout from './components/SideBarLayout';

// Importing Pages
import Home from './pages/Home';
import LandingPage from './pages/LandingPage';
import UserRegister from './pages/UserRegister';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import SubjectHub from './pages/SubjectHub';
import Profile from './pages/Profile';
import LessonListPage from './pages/LessonListPage';
import SubjectList from './pages/SubjectList';
import LessonView from './pages/LessonView';
import RevisionPage from './pages/RevisionPage';
import PastPaperPage from './pages/pastPaperPage';
import MCQExamRoom from './pages/MCQExamRoom';
import ExamResultsAndReview from './pages/ExamResults&Review';
import MockExamSchedullingPage from './pages/MockExamSchedullingPage';
import ProgressAchievementsDashboard from './pages/ProgressAchievementsDashboard';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import Quiz from './pages/Quiz';
import ComingSoon from './pages/ComingSoon';

function App() {
    const location = useLocation();
    const isTakingExam = location.pathname.includes('/exam') || location.pathname.includes('/mcq-exam');

    return (
        <>
            <Analytics />
            <SpeedInsights />
            {/* {!isTakingExam && <FloatingWhatsApp />} */}

            <Routes>
                {/* Public & Landing Page */}
                {/* <Route path="/" element={<Home />} /> */}
                <Route path="/" element={<LandingPage />} />   { }
                <Route path="/landing" element={<LandingPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/help" element={<ContactUs />} />
                <Route path="/forum" element={<ContactUs />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/quiz" element={<SideBarLayout><Quiz /></SideBarLayout>} />
                <Route path="/quiz/:subjectId" element={<SideBarLayout><Quiz /></SideBarLayout>} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<UserRegister />} />

                {/* Dashboard & Profile */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                
                {/* <Route path="/studentdashboard" element={<SideBarLayout><StudentDashboard /></SideBarLayout>} /> */}
                {/* <Route path="/exam/:examId" element={<ExamInterface />} /> */}

                {/* Subject and SubjectHub */}
                 
                {/* <Route path="/subjecthub/:subjectId" element={<SubjectHub />} /> */}
                {/* <Route path="/subjecthub/:subjectId/lessonlist" element={<LessonListPage />} /> */}
                {/* <Route path="/subjectlist" element={<SubjectList />} /> */}
                <Route path="/subjectlist" element={<SideBarLayout><ComingSoon/></SideBarLayout>} />
                {/* <Route path="/subjecthub/:subjectId/lessonlist/lessonview/:lessonId" element={<LessonView />} /> */}
                
                {/* Revision */}
                {/* <Route path="/revision" element={<RevisionPage />} /> */}
                 <Route path="/revision" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                {/* Resources  */}
                 <Route path="/resources" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />
                
                {/* <Route path="/pastpapers" element={<PastPaperPage />} /> */}
                <Route path="/pastpapers" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                {/* <Route path="/past-papers" element={<PastPaperPage />} /> */}

                {/* Exams & Quizzes */}
                <Route path="/mcq-exam" element={<MCQExamRoom />} />
                <Route path="/exam-results" element={<SideBarLayout><ExamResultsAndReview /></SideBarLayout>} />
                <Route path="/mock-exams" element={<SideBarLayout><MockExamSchedullingPage /></SideBarLayout>} />

                {/* Progress & Rankings */}
                {/* <Route path="/progress" element={<SideBarLayout><ProgressAchievementsDashboard /></SideBarLayout>} /> */}
                {/* <Route path="/rankings" element={<SideBarLayout><ProgressAchievementsDashboard /></SideBarLayout>} /> */}
                <Route path="/progress" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                {/* Coming Soon / Under Development Page */}
                <Route path="/coming-soon" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                {/* Compatibility / Fallback Redirects */}
                <Route path="/subjects" element={<Navigate to="/subjectlist" replace />} />
                <Route path="/subjecthub" element={<Navigate to="/subjectlist" replace />} />
                <Route path="/lessonlist" element={<Navigate to="/subjectlist" replace />} />
                <Route path="/lessonview" element={<Navigate to="/subjectlist" replace />} />

                {/* 404 Catch-All */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}

export default App;
