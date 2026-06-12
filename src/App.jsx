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
import Home from './pages/Home';
import UserRegister from './pages/UserRegister';
import About from './pages/About';
import ContactUs from './pages/ContactUs';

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
                <Route path="/register" element={<UserRegister />} />
                {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
                <Route path="/dashboard" element={<StudentDashboard />} />
                <Route path="/exam/:examId" element={<ExamInterface />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactUs />} />
            </Routes>
        </>
    );
}

export default App;