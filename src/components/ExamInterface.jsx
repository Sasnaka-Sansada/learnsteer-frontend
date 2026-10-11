import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, Loader, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

// --- KATEX IMPORTS ---
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

const LatexText = ({ text, className }) => {
    if (!text) return null;
    const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
    return (
        <span className={className}>
            {parts.map((part, index) => {
                if (part.startsWith('$$') && part.endsWith('$$')) return <div key={index} className="my-2"><BlockMath math={part.slice(2, -2)} /></div>;
                if (part.startsWith('$') && part.endsWith('$')) return <InlineMath key={index} math={part.slice(1, -1)} />;
                return <span key={index}>{part}</span>;
            })}
        </span>
    );
};

const ExamInterface = () => {
    const { examId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quizMeta, setQuizMeta] = useState({ title: '', duration: 0 });
    const [questions, setQuestions] = useState([]);

    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [rangeStart, setRangeStart] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);

    const [startedAt, setStartedAt] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false); // NEW: Submission Lock

    const scrollContainerRef = useRef(null);

    // --- FETCH & ADAPT DATA ---
    useEffect(() => {
        const loadQuiz = async () => {
            try {
                setLoading(true);
                const data = await api.startQuiz(examId);

                setStartedAt(new Date().toISOString());

                setQuizMeta({
                    title: data.title || 'Untitled Quiz',
                    description: data.description,
                    duration: data.duration_min || 60
                });

                setTimeLeft((data.duration_min || 60) * 60);

                const adaptedQuestions = (data.questions || []).map((q, index) => {
                    const qContent = q.text_markdown || q.text || "";
                    return {
                        id: q.id,
                        localIndex: index,
                        number: index + 1,
                        type: q.type,
                        points: q.points,
                        content: qContent,
                        imageUrl: q.image_url || null,
                        options: (q.options || []).map((opt) => {
                            const optContent = opt.text_markdown || opt.text || "";
                            return {
                                id: opt.id,
                                text: optContent,
                                imageUrl: opt.image_url || null
                            };
                        })
                    };
                });

                setQuestions(adaptedQuestions);
            } catch (err) {
                console.error("Error loading quiz:", err);
                setError("Failed to load quiz. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        if (examId) loadQuiz();
    }, [examId]);

    // --- TIMER LOGIC ---
    useEffect(() => {
        if (loading || timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => Math.max(0, prev - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, [loading, timeLeft]);

    // --- NEW: AUTO-SUBMIT TRIGGER ---
    useEffect(() => {
        if (!loading && questions.length > 0 && timeLeft === 0 && !isSubmitting) {
            handleSubmitExam(true); // Pass true to indicate an automatic submission
        }
    }, [timeLeft, loading, questions.length, isSubmitting, handleSubmitExam]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleOptionSelect = (qIndex, optionId) => {
        if (isSubmitting) return; // Prevent changing answers while submitting
        setAnswers(prev => ({ ...prev, [qIndex]: optionId }));
    };

    // --- UPDATED SUBMIT LOGIC ---
    const handleSubmitExam = useCallback(async (isAutoSubmit = false) => {
        if (isSubmitting) return; // Prevent duplicate clicks

        if (isAutoSubmit !== true) {
            if (!window.confirm("Are you sure you want to submit? This cannot be undone.")) return;
        } else {
            alert("⏰ Time's up! Your exam is being automatically submitted.");
        }

        setIsSubmitting(true); // Lock the UI

        try {
            const letterToNumberMap = {
                "a": "1", "b": "2", "c": "3", "d": "4", "e": "5",
                "A": "1", "B": "2", "C": "3", "D": "4", "E": "5"
            };

            const payload = {
                quiz_id: parseInt(examId),
                started_at: startedAt || new Date().toISOString(),
                completed_at: new Date().toISOString(),
                answers: Object.entries(answers).map(([qIndex, selectedOptionId]) => {
                    const question = questions[parseInt(qIndex)];
                    let finalOptionId = selectedOptionId;

                    if (letterToNumberMap[selectedOptionId]) {
                        finalOptionId = letterToNumberMap[selectedOptionId];
                    }

                    finalOptionId = String(finalOptionId);

                    return {
                        question_id: question.id,
                        selected_option: finalOptionId
                    };
                })
            };

            console.log("🚀 Payload:", payload);

            const result = await api.submitQuiz(payload);
            console.log("Submission Result:", result);

            if (result && result.success && result.data && result.data.score !== undefined) {
                const finalScore = result.data.score;
                alert(`Quiz Submitted Successfully!\n\n🏆 Your Score: ${finalScore}`);
            } else {
                alert(result.message || "Quiz Submitted Successfully!");
            }

            navigate('/dashboard');

        } catch (err) {
            console.error("Submission Error:", err);
            alert("Failed to submit exam. Please check your connection.");
            setIsSubmitting(false); // Unlock so they can try again if it was a network error
        }
    }, [isSubmitting, examId, startedAt, answers, questions, navigate]);

    // --- RANGE TABS LOGIC ---
    useEffect(() => {
        const newRangeStart = Math.floor(currentQIndex / 10) * 10;
        if (newRangeStart !== rangeStart) setRangeStart(newRangeStart);
        if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
    }, [currentQIndex, rangeStart]);

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader className="animate-spin text-sky-600" size={40}/></div>;
    if (error) return <div className="h-screen flex flex-col items-center justify-center text-red-500"><AlertCircle size={48} className="mb-4"/><p>{error}</p><button onClick={() => navigate('/dashboard')} className="mt-4 text-sky-600 underline">Go Back</button></div>;
    if (!questions.length) return <div>No questions found.</div>;

    const question = questions[currentQIndex];
    const totalQuestions = questions.length;

    const rangeTabs = [];
    for (let i = 0; i < totalQuestions; i += 10) {
        rangeTabs.push({ start: i, label: `${i + 1}-${Math.min(i + 10, totalQuestions)}` });
    }

    return (
        <div className="fixed inset-0 bg-slate-100 flex flex-col font-sans text-slate-900">
            {/* HEADER */}
            <header className="flex-none h-16 bg-white border-b border-slate-200 shadow-sm z-20">
                <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
                    <div onClick={() => !isSubmitting && navigate('/dashboard')} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-8 h-8 bg-sasnaka-primary rounded-lg flex items-center justify-center text-white font-bold shadow-sm group-hover:bg-sasnaka-dark transition-colors">S</div>
                        <h1 className="font-bold text-lg tracking-tight text-slate-800 group-hover:text-sasnaka-primary transition-colors">
                            SME<span className="text-sasnaka-primary group-hover:text-sasnaka-dark"> Quiz Platform</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{quizMeta.title}</div>
                            <div className="text-sm font-bold text-slate-700">Student Mode</div>
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md border font-mono font-medium ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                            <Clock size={16} />
                            <span>{formatTime(timeLeft)}</span>
                        </div>

                        <button
                            onClick={() => {
                                if(window.confirm("Are you sure you want to exit? Your progress will not be saved.")) {
                                    navigate('/dashboard');
                                }
                            }}
                            disabled={isSubmitting}
                            className="text-slate-400 hover:text-red-500 font-bold text-sm px-2 transition-colors disabled:opacity-50"
                        >
                            Exit
                        </button>

                        <button
                            onClick={() => handleSubmitExam(false)}
                            disabled={isSubmitting}
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors shadow-sm ${isSubmitting ? 'bg-slate-400 text-white cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </div>
            </header>

            {/* MAIN BODY */}
            <main className="flex-1 relative flex items-center justify-center p-2 md:p-6 overflow-hidden bg-slate-100">
                <button
                    onClick={() => currentQIndex > 0 && setCurrentQIndex(i => i - 1)}
                    disabled={currentQIndex === 0 || isSubmitting}
                    className="absolute left-2 md:left-8 p-3 bg-white rounded-full shadow-lg border border-slate-100 text-slate-400 hover:text-sasnaka-primary disabled:opacity-0 transition-all z-10"
                >
                    <ChevronLeft size={28} />
                </button>

                {/* QUESTION CARD */}
                <div className="w-full max-w-4xl h-full flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
                    <div className="flex-none h-12 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-6">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question View</span>
                        <div className="bg-white border border-slate-200 px-3 py-1 rounded text-xs font-bold text-slate-600 shadow-sm">
                            Q <span className="text-sasnaka-primary text-base">{question.number}</span> / {totalQuestions}
                        </div>
                    </div>

                    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                        <div className="max-w-3xl mx-auto flex flex-col items-center">

                            {/* --- QUESTION CONTENT --- */}
                            <div className="w-full mb-8">
                                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 text-center">
                                    {question.content && (
                                        <h2 className="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed font-sinhala">
                                            <LatexText text={question.content} />
                                        </h2>
                                    )}

                                    {question.imageUrl && (
                                        <div className="mt-6 flex justify-center">
                                            <img
                                                src={question.imageUrl}
                                                alt="Question Illustration"
                                                className="max-w-full max-h-80 object-contain rounded-lg shadow-sm border border-slate-200 bg-white p-2"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* --- OPTIONS --- */}
                            <div className="w-full space-y-3">
                                <div className="text-center mb-4">
                                    <span className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em]">— Select Answer —</span>
                                </div>

                                {question.options.map((option) => {
                                    const isSelected = answers[currentQIndex] === option.id;

                                    return (
                                        <div
                                            key={option.id}
                                            onClick={() => handleOptionSelect(currentQIndex, option.id)}
                                            className={`
                                                group flex items-center p-3 md:p-4 rounded-xl border-2 cursor-pointer transition-all duration-150
                                                ${isSelected
                                                ? 'bg-sky-50 border-sasnaka-primary shadow-md transform scale-[1.01]'
                                                : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'}
                                                ${isSubmitting ? 'opacity-70 pointer-events-none' : ''}
                                            `}
                                        >
                                            <div className={`
                                                w-6 h-6 rounded-full border-2 mr-5 flex items-center justify-center flex-shrink-0 transition-colors
                                                ${isSelected ? 'border-sasnaka-primary bg-white' : 'border-slate-300 group-hover:border-slate-400'}
                                            `}>
                                                {isSelected && <div className="w-3 h-3 bg-sasnaka-primary rounded-full" />}
                                            </div>

                                            <div className="flex-1 flex flex-col text-left">
                                                {option.text && (
                                                    <span className={`font-medium text-lg font-sinhala ${isSelected ? 'text-sasnaka-dark' : 'text-slate-700'}`}>
                                                        <LatexText text={option.text} />
                                                    </span>
                                                )}

                                                {option.imageUrl && (
                                                    <div className="mt-3">
                                                        <img
                                                            src={option.imageUrl}
                                                            alt="Option Illustration"
                                                            className="max-h-32 object-contain rounded border border-slate-200 bg-white p-1"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </div>
                </div>

                <button
                    onClick={() => currentQIndex < totalQuestions - 1 && setCurrentQIndex(i => i + 1)}
                    disabled={currentQIndex === totalQuestions - 1 || isSubmitting}
                    className="absolute right-2 md:right-8 p-3 bg-white rounded-full shadow-lg border border-slate-100 text-slate-400 hover:text-sasnaka-primary disabled:opacity-0 transition-all z-10"
                >
                    <ChevronRight size={28} />
                </button>
            </main>

            {/* FOOTER */}
            <footer className="flex-none bg-white border-t border-slate-200 shadow-up z-30 p-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
                    <div className="flex flex-wrap justify-center gap-2 overflow-x-auto">
                        {rangeTabs.map((tab) => (
                            <button
                                key={tab.start}
                                onClick={() => setRangeStart(tab.start)}
                                disabled={isSubmitting}
                                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${rangeStart === tab.start ? 'bg-slate-800 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'} disabled:opacity-50`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        {questions.slice(rangeStart, rangeStart + 10).map((q, idx) => {
                            const actualIndex = rangeStart + idx;
                            const isAnswered = answers[actualIndex] !== undefined;
                            const isCurrent = currentQIndex === actualIndex;
                            return (
                                <button
                                    key={q.id}
                                    onClick={() => setCurrentQIndex(actualIndex)}
                                    disabled={isSubmitting}
                                    className={`w-9 h-9 rounded-lg text-sm font-bold transition-all flex items-center justify-center ${isCurrent ? 'bg-sasnaka-primary text-white ring-2 ring-sasnaka-primary ring-offset-2 scale-110 shadow-lg' : isAnswered ? 'bg-sky-100 text-sasnaka-dark border border-sky-200' : 'bg-white text-slate-400 border border-slate-200 hover:border-slate-400 hover:text-slate-600'} disabled:opacity-50`}
                                >
                                    {q.number}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default ExamInterface;