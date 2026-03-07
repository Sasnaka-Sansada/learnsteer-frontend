import React from 'react';

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { Analytics } from "@vercel/analytics/react";

import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';


import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {

    const location = useLocation();

    const isTakingExam = location.pathname.includes('/exam');

    return (
        <>
            <Analytics />
            {!isTakingExam && <FloatingWhatsApp />}

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/dashboard" element={<StudentDashboard />} />
                <Route path="/exam/:examId" element={<ExamInterface />} />
            </Routes>
        </>
    );
}

export default App;