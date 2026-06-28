import React from 'react';

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

//Importing Vercel Insights
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react"

//Importing Components
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';
import FloatingWhatsApp from './components/FloatingWhatsapp';
import LessonListPage from './components/lesson_list/LessonListPage';

function App() {

    const location = useLocation();

    const isTakingExam = location.pathname.includes('/exam');

    return (
        <>
            <Analytics />
            <SpeedInsights />
            {!isTakingExam && <FloatingWhatsApp />}

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/dashboard" element={<StudentDashboard />} />
                <Route path="/exam/:examId" element={<ExamInterface />} />
                <Route path="/lessonlist" element={<LessonListPage />} />
                
            </Routes>
        </>
    );
}

export default App;