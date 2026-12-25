import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { api } from './services/api';
import { getToken, isProtectedRoute, isTokenValid } from './utils/auth';

// Layout Component
import SideBarLayout from './components/SideBarLayout';
import SolarThemeController from './components/SolarThemeController';
import StreamOnboardingGate from './components/StreamOnboardingModal';

// Route-level Code Splitting for Performance
const LandingPage = lazy(() => import('./pages/LandingPage'));
const Login = lazy(() => import('./components/Login'));
const UserRegister = lazy(() => import('./pages/UserRegister'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Profile = lazy(() => import('./pages/Profile'));
const MCQExamRoom = lazy(() => import('./pages/MCQExamRoom'));
const ExamResultsAndReview = lazy(() => import('./pages/ExamResults&Review'));
const MockExamSchedullingPage = lazy(() => import('./pages/MockExamSchedullingPage'));
const ComingSoon = lazy(() => import('./pages/ComingSoon'));
const ProgressAchievementsDashboard = lazy(() => import('./pages/ProgressAchievementsDashboard'));
const AdminPlatformDashboard = lazy(() => import('./pages/AdminPlatformDashboard'));
const About = lazy(() => import('./pages/About'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const StudentDashboard = lazy(() => import('./components/StudentDashboard'))
const ExamInterface = lazy(() => import('./components/ExamInterface'))
import SubjectList from './pages/SubjectList';
import LessonView from './pages/LessonView';
import SubjectHub from './pages/SubjectHub';
import LessonListPage from './pages/LessonListPage';
// High-performance route loader
const RouteLoader = () => (
    <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
            <div className="w-9 h-9 border-[3px] border-sky-2 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-brand-slate tracking-wide">Loading Learn-Steer...</span>
        </div>
    </div>
);

function App() {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const checkTokenExpiration = () => {
            const token = getToken();
            if (token && !isTokenValid(token)) {
                api.clearExpiredSession();
                if (isProtectedRoute(location.pathname)) {
                    navigate('/login', { replace: true });
                }
            }
        };

        const handleStorage = (event) => {
            if (event.key === 'sasnaka_token' || event.key === null) {
                if (!getToken()) {
                    api.clearExpiredSession();
                } else {
                    checkTokenExpiration();
                }
            }
        };

        checkTokenExpiration();
        const intervalId = window.setInterval(checkTokenExpiration, 30000);
        window.addEventListener('storage', handleStorage);
        document.addEventListener('visibilitychange', checkTokenExpiration);

        return () => {
            window.clearInterval(intervalId);
            window.removeEventListener('storage', handleStorage);
            document.removeEventListener('visibilitychange', checkTokenExpiration);
        };
    }, [location.pathname, navigate]);

    return (
        <>
            <SolarThemeController />
            <StreamOnboardingGate />

            <Suspense fallback={<RouteLoader />}>
                <Routes>
                    {/* Public & Landing Page */}
                    <Route path="/" element={<LandingPage />} />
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
                    <Route path="/forgot-password" element={<Login initialMode="forgot" />} />
                    <Route path="/reset-password" element={<Login initialMode="reset" />} />
                    <Route path="/register" element={<UserRegister />} />

                    {/* Dashboard & Profile */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/dash" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/studentdashboard" element={<SideBarLayout><StudentDashboard /></SideBarLayout>} />
                    <Route path="/exam/:examId" element={<SideBarLayout><ExamInterface /></SideBarLayout>} />
                    <Route path="/subjecthub/:subjectId" element={<SubjectHub />} />
                    <Route path="/subjecthub/:subjectId/lessonlist" element={<LessonListPage />} />
                    {/* <Route path="/subjectlist" element={<SideBarLayout><SubjectList /></SideBarLayout>} /> */}
                    <Route path="/subjectlist" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />
                    <Route path="/subjecthub/:subjectId/lessonlist/lessonview/:lessonId" element={<SideBarLayout><LessonView /></SideBarLayout>} />
                    {/* <Route path="/revision" element={<RevisionPage />} /> */}
                    <Route path="/revision" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />
                    {/* <Route path="/pastpapers" element={<PastPaperPage />} /> */}
                    <Route path="/pastpapers" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                    {/* <Route path="/past-papers" element={<PastPaperPage />} /> */}

                    {/* Exams & Quizzes */}
                    <Route path="/mcq-exam" element={<MCQExamRoom />} />
                    <Route path="/mcq-exam/:quizId" element={<MCQExamRoom />} />
                    {/* <Route path="/exam-results" element={<SideBarLayout><ExamResultsAndReview /></SideBarLayout>} /> */}
                    {/* <Route path="/mock-exams" element={<SideBarLayout><MockExamSchedullingPage /></SideBarLayout>} /> */}

                    {/* Progress & Rankings */}
                    <Route path="/progress" element={<SideBarLayout><ProgressAchievementsDashboard /></SideBarLayout>} />
                    <Route path="/coming-soon" element={<SideBarLayout><ComingSoon /></SideBarLayout>} />

                    {/* Compatibility / Fallback Redirects */}
                    <Route path="/subjects" element={<Navigate to="/subjectlist" replace />} />
                    <Route path="/subjecthub" element={<Navigate to="/subjectlist" replace />} />
                    <Route path="/lessonlist" element={<Navigate to="/subjectlist" replace />} />
                    <Route path="/lessonview" element={<Navigate to="/subjectlist" replace />} />

                    {/* Platform Admin Console (Separate Auth) */}
                    <Route path="/admin" element={<AdminPlatformDashboard />} />

                    {/* 404 Catch-All */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Suspense>
        </>
    );
}

export default App;
