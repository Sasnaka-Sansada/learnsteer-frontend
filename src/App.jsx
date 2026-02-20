import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import ExamInterface from './components/ExamInterface';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/exam/:examId" element={<ExamInterface />} />
        </Routes>
    );
}

export default App;