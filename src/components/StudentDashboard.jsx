import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, ChevronRight, Atom, LogOut, Loader, WifiOff } from 'lucide-react';
import { api } from '../services/api';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                // Direct API call - No timeouts, No mock data
                const data = await api.getQuizzes(1, 100);
                console.log("API RESPONSE:", data); // Check console to see real data

                // Handle different response structures
                let quizList = [];
                if (Array.isArray(data)) {
                    quizList = data;
                } else if (data.data && Array.isArray(data.data)) {
                    quizList = data.data;
                } else if (data.quizzes && Array.isArray(data.quizzes)) {
                    quizList = data.quizzes;
                }

                setExams(quizList);
            } catch (err) {
                console.error("Dashboard Error:", err);
                const isAuthError = err.message && (err.message.includes('401') || err.message.toLowerCase().includes('unauthorized') || err.message.toLowerCase().includes('token expired'));
                if (isAuthError) {
                    localStorage.removeItem('sasnaka_token');
                    navigate('/login');
                } else {
                    setError("Failed to load quizzes");
                    setExams([]);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchQuizzes();
    }, [navigate]);

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            localStorage.removeItem('sasnaka_token');
            navigate('/');
        }
    };

    const handleStartExam = (examId) => {
        // Navigate to the Exam Interface with the REAL ID
        navigate(`/exam/${examId}`);
    };

    if (loading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center space-y-4 bg-slate-50">
                <Loader className="animate-spin text-sky-600" size={40}/>
                <p className="text-slate-500 font-medium">Loading Dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-screen flex flex-col items-center justify-center text-red-500">
                <p className="font-bold mb-2">Failed to load quizzes</p>
                <p className="text-sm text-slate-600 mb-4">{error}</p>
                <button onClick={() => window.location.reload()} className="px-4 py-2 bg-slate-200 rounded text-slate-800 font-bold">Retry</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

            {/* HEADER */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {/* REPLACED THE "S" DIV WITH AN IMAGE */}
                        <img
                            src="/sasnaka_favicon.png"
                            alt="SME Logo"
                            className="w-8 h-8 object-contain rounded-lg shadow-sm"
                        />
                        <h1 className="font-bold text-lg tracking-tight text-slate-800">
                            SME<span className="text-sasnaka-primary"> Quiz Platform</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:block text-right">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Student Mode</div>
                        </div>
                        <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                            <img src={`https://api.dicebear.com/7.x/initials/svg?seed=Student`} alt="Profile" />
                        </div>
                        <button onClick={handleLogout} className="ml-2 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="bg-gradient-to-r from-sky-600 to-sasnaka-primary rounded-2xl p-6 md:p-10 text-white shadow-lg mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Available Exams</h2>
                    <p className="text-sky-100">Select a paper to start.</p>
                </div>

                {exams.length === 0 ? (
                    <div className="text-center py-20 text-slate-400 bg-white rounded-xl border border-dashed border-slate-300">
                        <p className="font-medium">No quizzes found.</p>
                        <p className="text-sm mt-2">Ask your administrator to create a quiz.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {exams.map((exam) => (
                            <div key={exam.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
                                        <Atom size={24} />
                                    </div>
                                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-50 text-slate-400">
                                        {exam.subject || 'Exam'}
                                    </span>
                                </div>

                                <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-sasnaka-primary transition-colors flex-1">
                                    {exam.title || exam.name || 'Untitled Quiz'}
                                </h3>

                                <div className="flex items-center gap-4 text-slate-400 text-xs font-semibold mb-6">
                                    <div className="flex items-center gap-1">
                                        <Clock size={14} />
                                        <span>{exam.duration_min || exam.duration || 60} mins</span>
                                    </div>
                                </div>

                                {/* BUTTONS CONTAINER */}
                                <div className="mt-auto">
                                    <button
                                        onClick={() => handleStartExam(exam.id)}
                                        className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all bg-slate-50 text-slate-600 hover:bg-sasnaka-primary hover:text-white"
                                    >
                                        Start Exam
                                        <ChevronRight size={18} />
                                    </button>

                                    {/* 2. NEW: AWAIT WIWARANA BUTTON (Currently Disabled with mt-3 for spacing) */}
                                    <button
                                        disabled
                                        className="mt-3 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-sm opacity-70"
                                    >
                                        Await Wiwarana
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </main>
        </div>
    );
};

export default StudentDashboard;