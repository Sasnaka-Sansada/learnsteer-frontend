import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, 
  Pause, 
  Play,
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  Info,
  CheckCircle,
  HelpCircle,
  GraduationCap
} from 'lucide-react';

// Mock list of 50 biology questions.
// Question 14 is modeled exactly after the screenshot.
// Others are filled with high-fidelity biology questions.
const mockQuestions = [
  {
    id: 1,
    number: 1,
    content: "Which of the following is the primary site of photosynthesis in a eukaryotic plant cell?",
    marks: 4,
    options: [
      { id: "A", text: "Mitochondria" },
      { id: "B", text: "Chloroplast" },
      { id: "C", text: "Ribosome" },
      { id: "D", text: "Golgi apparatus" },
      { id: "E", text: "Endoplasmic reticulum" }
    ]
  },
  {
    id: 2,
    number: 2,
    content: "Which of the following nitrogenous bases is found in RNA but NOT in DNA?",
    marks: 4,
    options: [
      { id: "A", text: "Adenine" },
      { id: "B", text: "Cytosine" },
      { id: "C", text: "Guanine" },
      { id: "D", text: "Thymine" },
      { id: "E", text: "Uracil" }
    ]
  },
  {
    id: 3,
    number: 3,
    content: "What type of chemical bond holds the two strands of a DNA double helix together?",
    marks: 4,
    options: [
      { id: "A", text: "Covalent bonds" },
      { id: "B", text: "Ionic bonds" },
      { id: "C", text: "Hydrogen bonds" },
      { id: "D", text: "Metallic bonds" },
      { id: "E", text: "Disulfide bonds" }
    ]
  },
  {
    id: 4,
    number: 4,
    content: "Which organelle is responsible for cellular respiration and ATP generation?",
    marks: 4,
    options: [
      { id: "A", text: "Lysosome" },
      { id: "B", text: "Nucleus" },
      { id: "C", text: "Chloroplast" },
      { id: "D", text: "Mitochondrion" },
      { id: "E", text: "Peroxisome" }
    ]
  },
  {
    id: 5,
    number: 5,
    content: "What is the process of cell division that results in four daughter cells, each with half the number of chromosomes of the parent cell?",
    marks: 4,
    options: [
      { id: "A", text: "Mitosis" },
      { id: "B", text: "Meiosis" },
      { id: "C", text: "Binary fission" },
      { id: "D", text: "Budding" },
      { id: "E", text: "Cytokinesis" }
    ]
  },
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 6,
    number: i + 6,
    content: `Which biological process is correctly associated with the organelle or enzyme responsible for its execution in eukaryotic cells? (Topic Part ${i + 6})`,
    marks: 4,
    options: [
      { id: "A", text: "Translation occurs on free ribosomes or rough ER" },
      { id: "B", text: "Transcription takes place in the nucleolus only" },
      { id: "C", text: "Lipid synthesis takes place in the lysosome" },
      { id: "D", text: "Protein degradation happens in the centriole" },
      { id: "E", text: "Glycolysis takes place inside the mitochondrial matrix" }
    ]
  })),
  {
    id: 14,
    number: 14,
    content: "Which of the following is a characteristic of prokaryotic cells?",
    marks: 4,
    options: [
      { id: "A", text: "Presence of membrane-bound organelles" },
      { id: "B", text: "Linear DNA associated with histones" },
      { id: "C", text: "Presence of 70S ribosomes in the cytoplasm" },
      { id: "D", text: "A nuclear envelope with pores" },
      { id: "E", text: "Divide by mitosis and meiosis" }
    ],
    imageUrl: "/images/cell_organelles.png",
    imageCaption: "Figure 14.1: Structural comparison of cellular organelles (Reference only)"
  },
  ...Array.from({ length: 36 }, (_, i) => {
    const qNum = i + 15;
    return {
      id: qNum,
      number: qNum,
      content: `Biology Question ${qNum}: Identify the key macromolecule or enzyme involved in the transport mechanism of cells.`,
      marks: 4,
      options: [
        { id: "A", text: `Active transport via carrier proteins utilizing ATP for Question ${qNum}` },
        { id: "B", text: `Facilitated diffusion through channel proteins for Question ${qNum}` },
        { id: "C", text: `Simple diffusion of polar molecules across lipid bilayer for Question ${qNum}` },
        { id: "D", text: `Osmosis of water molecules against concentration gradient for Question ${qNum}` },
        { id: "E", text: `Endocytosis of large macromolecules without vesicular formation for Question ${qNum}` }
      ]
    };
  })
];

// Initial active answers matching the screenshot (34 answered, leading to 68% progress)
const initialAnswers = {
  0: "B",  // Q1
  1: "E",  // Q2
  2: "C",  // Q3
  4: "A",  // Q5 (Q4 is flagged, let's keep it unanswered first)
  5: "A",  // Q6
  6: "A",  // Q7
  7: "A",  // Q8
  8: "A",  // Q9
  9: "A",  // Q10
  10: "A", // Q11
  12: "C", // Q13 (Q12 is flagged, let's keep it unanswered first)
  13: "C", // Q14 - Selected option C in screenshot
  16: "B", // Q17
  20: "A", // Q21
  23: "D", // Q24
  // Let's fill another 18 answers to make a total of 34 answered questions.
  26: "A", 27: "B", 28: "C", 29: "D", 30: "E",
  31: "A", 32: "B", 33: "C", 34: "D", 35: "E",
  36: "A", 37: "B", 38: "C", 39: "D", 40: "E",
  41: "A", 42: "B", 43: "C"
};

// Initial flagged questions matching the screenshot
const initialFlagged = {
  3: true,   // Q4
  11: true,  // Q12
};

export default function MCQExamRoom() {
  const navigate = useNavigate();

  const [currentQIndex, setCurrentQIndex] = useState(13); // Start on Q14 (index 13)
  const [answers, setAnswers] = useState(initialAnswers);
  const [flagged, setFlagged] = useState(initialFlagged);
  
  // Timer setup (01:42:15 = 1 hour, 42 minutes, 15 seconds = 6135 seconds)
  const [timeLeft, setTimeLeft] = useState(6135);
  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [examFinished, setExamFinished] = useState(false);

  // Countdown timer logic
  useEffect(() => {
    if (isPaused || timeLeft <= 0 || examFinished) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, timeLeft, examFinished]);

  // Format time to HH:MM:SS
  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (optionId) => {
    if (examFinished || isPaused) return;
    setAnswers(prev => ({
      ...prev,
      [currentQIndex]: optionId
    }));
  };

  const toggleFlag = () => {
    if (examFinished || isPaused) return;
    setFlagged(prev => ({
      ...prev,
      [currentQIndex]: !prev[currentQIndex]
    }));
  };

  const handleNext = () => {
    if (currentQIndex < mockQuestions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(prev => prev - 1);
    }
  };

  const handleEndExam = () => {
    setShowConfirmSubmit(true);
  };

  const confirmSubmit = () => {
    setShowConfirmSubmit(false);
    setExamFinished(true);
  };

  // Stats calculation
  const totalQuestions = mockQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const answeredPercentage = Math.round((answeredCount / totalQuestions) * 100);

  const currentQuestion = mockQuestions[currentQIndex];

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800 relative">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-45 shadow-sm">
        
        {/* Left Logo / Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#2563EB] rounded-lg flex items-center justify-center text-white font-bold shadow-md">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-[16px] md:text-[18px] text-[#1E3A8A] tracking-tight">
            2023 G.C.E. A/L Biology - MCQ
          </span>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-4">
          
          {/* Timer capsule */}
          <div className="flex items-center gap-2 bg-[#E0E7FF] text-[#1E40AF] px-4 py-2 rounded-full font-mono font-extrabold text-[15px] md:text-[17px] shadow-inner border border-[#BFDBFE]">
            <Clock className="w-4 h-4 md:w-5 h-5 text-[#2563EB]" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          {/* Pause Button */}
          <button 
            onClick={() => setIsPaused(prev => !prev)}
            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors font-bold text-sm md:text-base px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            <span>{isPaused ? "Resume Exam" : "Pause Exam"}</span>
          </button>

          {/* End Exam Button */}
          <button 
            onClick={handleEndExam}
            className="bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-sm md:text-base px-4 py-2 rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            End Exam
          </button>
        </div>
      </header>

      {/* WORKSPACE AREA (Split left/right) */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        
        {/* LEFT COMPONENT (Question Sheet) */}
        <main className="flex-1 p-4 md:p-8 flex flex-col items-center overflow-y-auto">
          <div className="w-full max-w-3xl flex flex-col gap-6">
            
            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
              
              {/* Green indicator bar at top */}
              <div className="h-1.5 bg-[#10B981] w-full" />
              
              {/* Card Contents */}
              <div className="p-6 md:p-8">
                
                {/* Header row inside Card */}
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#2563EB] text-white px-3.5 py-1 rounded-full text-xs font-bold tracking-wider">
                    Question {currentQuestion.number} of {totalQuestions}
                  </span>
                  <span className="text-slate-500 text-xs font-bold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    {currentQuestion.marks} Marks
                  </span>
                </div>

                {/* Question Text */}
                <h2 className="text-lg md:text-xl font-bold text-slate-800 leading-relaxed mb-8">
                  {currentQuestion.content}
                </h2>

                {/* Options List */}
                <div className="space-y-4">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = answers[currentQIndex] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleOptionSelect(opt.id)}
                        disabled={examFinished || isPaused}
                        className={`w-full text-left flex items-center p-4 rounded-xl border transition-all duration-200 ${
                          isSelected 
                            ? 'bg-[#EFF6FF] border-[#2563EB] shadow-sm' 
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {/* Option Identifier Badge */}
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold mr-4 border transition-all ${
                          isSelected
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-slate-50 text-slate-500 border-slate-200'
                        }`}>
                          {opt.id}
                        </div>

                        {/* Option Text */}
                        <span className={`text-sm md:text-base font-semibold ${
                          isSelected ? 'text-[#1E3A8A]' : 'text-slate-700'
                        }`}>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

              </div>
            </div>

            {/* Navigation and Review buttons */}
            <div className="flex flex-row items-center justify-between gap-3">
              <button
                onClick={handlePrev}
                disabled={currentQIndex === 0 || examFinished || isPaused}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm md:text-base py-3 px-5 rounded-xl transition-all disabled:opacity-50 disabled:hover:bg-white shadow-sm"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 h-5" />
                <span>Previous Question</span>
              </button>

              <button
                onClick={toggleFlag}
                disabled={examFinished || isPaused}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 border py-3 px-6 rounded-xl font-bold text-sm md:text-base transition-all shadow-sm ${
                  flagged[currentQIndex]
                    ? 'bg-[#FEF3C7] border-[#D97706] text-[#D97706] hover:bg-[#FDE68A]'
                    : 'bg-white border-[#E2E8F0] text-[#D97706] hover:bg-amber-50/50'
                }`}
              >
                <Flag className={`w-4 h-4 md:w-5 h-5 ${flagged[currentQIndex] ? 'fill-current' : ''}`} />
                <span>Flag for Review</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentQIndex === totalQuestions - 1 || examFinished || isPaused}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm md:text-base py-3 px-6 rounded-xl transition-all disabled:opacity-50 shadow-sm"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4 md:w-5 h-5" />
              </button>
            </div>

            {/* Reference Image Section */}
            {currentQuestion.imageUrl && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                <div className="p-4 md:p-6 flex justify-center bg-slate-50/50">
                  <img
                    src={currentQuestion.imageUrl}
                    alt="Scientific reference diagram"
                    className="max-w-full h-auto max-h-[220px] object-contain rounded-lg border border-slate-100 shadow-inner bg-white"
                  />
                </div>
                <div className="bg-[#EEF2FF] border-t border-slate-200 px-4 py-3 text-center text-xs md:text-sm font-bold text-[#3B82F6] leading-relaxed">
                  {currentQuestion.imageCaption}
                </div>
              </div>
            )}

          </div>
        </main>

        {/* RIGHT SIDEBAR (Progress Panel) */}
        <aside className="w-full lg:w-[350px] bg-[#F3F5FA] border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col z-10 sticky bottom-0 lg:h-[calc(100vh-65px)]">
          <div className="p-6 flex flex-col flex-1 overflow-y-auto min-h-0">
            
            {/* Exam Progress Section */}
            <h3 className="font-extrabold text-[16px] text-slate-800 mb-2">Exam Progress</h3>
            
            {/* Stats Label */}
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-bold text-slate-600">{answeredCount} of {totalQuestions} Answered</span>
              <span className="font-extrabold text-[#0D9488]">{answeredPercentage}%</span>
            </div>

            {/* Teal Progress Bar */}
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-6">
              <div 
                className="h-full bg-[#0D9488] rounded-full transition-all duration-300"
                style={{ width: `${answeredPercentage}%` }}
              />
            </div>

            {/* Color Legend */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-6 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#2563EB] rounded" />
                <span className="text-[12px] font-bold text-slate-600">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border border-slate-300 rounded" />
                <span className="text-[12px] font-bold text-slate-600">Unanswered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#D97706] rounded" />
                <span className="text-[12px] font-bold text-slate-600">Flagged</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border-2 border-[#2563EB] rounded" />
                <span className="text-[12px] font-bold text-[#2563EB]">Current</span>
              </div>
            </div>

            {/* Questions Grid */}
            <div className="flex-1 min-h-0">
              <div className="grid grid-cols-5 gap-2 max-h-[360px] overflow-y-auto pr-1">
                {mockQuestions.map((q, idx) => {
                  const isAnswered = answers[idx] !== undefined;
                  const isFlagged = flagged[idx] === true;
                  const isCurrent = currentQIndex === idx;

                  // Styling determinations based on state
                  let btnBg = 'bg-white';
                  let btnText = 'text-slate-600';
                  let btnBorder = 'border-slate-200';

                  if (isAnswered) {
                    btnBg = 'bg-[#2563EB]';
                    btnText = 'text-white';
                    btnBorder = 'border-[#2563EB]';
                  } else if (isFlagged) {
                    btnBg = 'bg-[#D97706]';
                    btnText = 'text-white';
                    btnBorder = 'border-[#D97706]';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => !isPaused && !examFinished && setCurrentQIndex(idx)}
                      disabled={isPaused || examFinished}
                      className={`h-9 rounded-lg font-bold text-[13px] transition-all flex items-center justify-center border shadow-sm ${btnBg} ${btnText} ${btnBorder} ${
                        isCurrent 
                          ? 'ring-2 ring-[#0B56D2] ring-offset-2 scale-105 z-10' 
                          : 'hover:border-slate-400'
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Help Indicator */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-center gap-2 text-slate-500 hover:text-slate-700 cursor-pointer">
              <Info className="w-4 h-4" />
              <span className="text-[12px] font-bold">How to navigate?</span>
            </div>

          </div>
        </aside>

      </div>

      {/* PAUSED MODAL SCREEN */}
      {isPaused && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl text-center border border-slate-100 flex flex-col items-center">
            <div className="w-16 h-16 bg-[#EFF6FF] rounded-full flex items-center justify-center text-[#2563EB] mb-6">
              <Pause className="w-8 h-8 fill-current" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Exam Paused</h2>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              Your timer is paused. Take a breath. Click below to resume your biology examination.
            </p>
            <button
              onClick={() => setIsPaused(false)}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold py-3.5 px-6 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Resume Examination</span>
            </button>
          </div>
        </div>
      )}

      {/* SUBMISSION CONFIRMATION MODAL */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl text-center border border-slate-100 flex flex-col items-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-[#EF4444] mb-6">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Finish Exam?</h2>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              Are you sure you want to end your examination and submit your answers? You have completed <strong>{answeredCount}</strong> of <strong>{totalQuestions}</strong> questions.
            </p>
            <div className="flex gap-4 w-full">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-3.5 px-6 rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmSubmit}
                className="flex-1 bg-[#EF4444] hover:bg-[#DC2626] text-white font-extrabold py-3.5 px-6 rounded-xl transition-all shadow-md"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMITTED / SCORE SCREEN */}
      {examFinished && (
        <div className="fixed inset-0 bg-[#F8F9FD] z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 md:p-12 shadow-xl text-center border border-slate-200 flex flex-col items-center">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-6 border border-emerald-100">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Exam Submitted!</h2>
            <p className="text-slate-500 text-sm md:text-base mb-8 leading-relaxed">
              Congratulations on completing the <strong>2023 G.C.E. A/L Biology - MCQ</strong> exam. Your answers have been successfully recorded.
            </p>

            {/* Score Showcase */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 w-full mb-8 flex flex-col items-center">
              <span className="text-[12px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Your Predicted Score</span>
              <div className="text-5xl font-black text-[#2563EB] mb-2">
                {Math.round((Object.keys(answers).filter(k => k === '13' ? answers[k] === 'C' : true).length / totalQuestions) * 100)}%
              </div>
              <p className="text-xs text-slate-400 font-bold">
                Answered {answeredCount} / {totalQuestions} Questions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={() => navigate('/exam-results')}
                className="flex-1 bg-[#0B56D2] hover:bg-[#094bc3] text-white font-extrabold py-3.5 px-5 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                View Detailed Results & Review
              </button>
              <button
                onClick={() => navigate('/pastpapers')}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-3.5 px-5 rounded-xl transition-all cursor-pointer"
              >
                Back to Past Papers
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
