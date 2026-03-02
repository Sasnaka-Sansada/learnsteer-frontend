import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';

function App() {
    return (
        <Routes>
            {/* 1. Tell React to load the Login component on /login */}
            <Route path="/login" element={<Login />} />

            {/* 2. Optional: Automatically redirect the base URL (/) to /login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Your other routes */}
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/exam/:examId" element={<ExamInterface />} />
        </Routes>
    );
}

export default App;