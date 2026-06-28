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
import SubjectBiology from './components/subject_hubs/SubjectBiology';

import LessonListPage from './components/lesson_list/LessonListPage';
import SideBarLayout from './components/SideBarLayout';
import Home from './pages/Home';
import UserRegister from './pages/UserRegister';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import Sample from './pages/Sample';


function App() {

    const location = useLocation();

    const isTakingExam = location.pathname.includes('/exam');

    return (
        <>
            <Analytics />
            <SpeedInsights />
            {!isTakingExam && <FloatingWhatsApp />}

            <Routes>``
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dash" element={<Dashboard />} />
                <Route path="/register" element={<UserRegister />} />

                {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
                <Route path="/dashboard" element={<SideBarLayout><StudentDashboard /></SideBarLayout>} />
                <Route path="/exam/:examId" element={<ExamInterface />} />

                <Route path="/subjecthub" element={<SubjectBiology />} />

                <Route path="/lessonlist" element={<LessonListPage />} />
                

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/sample" element={<SideBarLayout><Sample /></SideBarLayout>} />


            </Routes>
        </>
    );
}

export default App;