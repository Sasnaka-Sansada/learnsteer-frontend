import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  Download, 
  Lock, 
  Sun, 
  Flame, 
  FlaskConical, 
  FileText, 
  Sparkles,
  Calendar,
  BookOpen,
  Info
} from 'lucide-react';

const ProgressAchievementsDashboard = () => {
  const [trendView, setTrendView] = useState('6months'); // '6months' | 'yearly'
  const [animate, setAnimate] = useState(false);
  const [hoveredBadge, setHoveredBadge] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [downloadingReport, setDownloadingReport] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Trigger animations on load
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Custom Chart Data
  const monthlyChartData = [
    { label: 'JAN', value: 1.10, height: '40%' },
    { label: 'FEB', value: 1.25, height: '48%' },
    { label: 'MAR', value: 1.45, height: '60%' },
    { label: 'APR', value: 1.35, height: '55%' },
    { label: 'MAY', value: 1.60, height: '70%' },
    { label: 'JUN', value: 1.84, height: '85%', highlighted: true },
  ];

  const yearlyChartData = [
    { label: '2021', value: 0.85, height: '30%' },
    { label: '2022', value: 1.12, height: '45%' },
    { label: '2023', value: 1.34, height: '58%' },
    { label: '2024', value: 1.58, height: '72%' },
    { label: '2025', value: 1.84, height: '85%', highlighted: true },
    { label: '2026', value: 1.95, height: '92%' },
  ];

  const activeChartData = trendView === '6months' ? monthlyChartData : yearlyChartData;

  // Curriculum Mastery Data
  const masteryData = [
    { subject: 'Biology', percentage: 72, color: 'bg-emerald-500', barColor: '#10B981' },
    { subject: 'Chemistry', percentage: 58, color: 'bg-purple-500', barColor: '#8B5CF6' },
    { subject: 'Physics', percentage: 45, color: 'bg-orange-500', barColor: '#F97316' },
    { subject: 'Combined Maths', percentage: 30, color: 'bg-blue-600', barColor: '#2563EB' },
  ];

  // Contribution Grid Data (4 weeks x 7 days)
  // Level definitions: 0 (lightest) to 4 (darkest)
  const weeklyActivityGrid = [
    [
      { day: 'Mon', hrs: 1.2, level: 1 },
      { day: 'Tue', hrs: 2.0, level: 2 },
      { day: 'Wed', hrs: 0.5, level: 1 },
      { day: 'Thu', hrs: 4.5, level: 4 },
      { day: 'Fri', hrs: 3.5, level: 3 },
      { day: 'Sat', hrs: 5.0, level: 4 },
      { day: 'Sun', hrs: 0.8, level: 1 },
    ],
    [
      { day: 'Mon', hrs: 1.8, level: 2 },
      { day: 'Tue', hrs: 1.5, level: 1 },
      { day: 'Wed', hrs: 2.5, level: 2 },
      { day: 'Thu', hrs: 4.8, level: 4 },
      { day: 'Fri', hrs: 4.0, level: 3 },
      { day: 'Sat', hrs: 5.5, level: 4 },
      { day: 'Sun', hrs: 1.2, level: 1 },
    ],
    [
      { day: 'Mon', hrs: 0.0, level: 0 },
      { day: 'Tue', hrs: 1.0, level: 1 },
      { day: 'Wed', hrs: 2.2, level: 2 },
      { day: 'Thu', hrs: 4.2, level: 3 },
      { day: 'Fri', hrs: 3.8, level: 3 },
      { day: 'Sat', hrs: 6.0, level: 4 },
      { day: 'Sun', hrs: 1.5, level: 1 },
    ],
    [
      { day: 'Mon', hrs: 2.2, level: 2 },
      { day: 'Tue', hrs: 2.8, level: 2 },
      { day: 'Wed', hrs: 1.2, level: 1 },
      { day: 'Thu', hrs: 5.2, level: 4 },
      { day: 'Fri', hrs: 4.5, level: 4 },
      { day: 'Sat', hrs: 5.8, level: 4 },
      { day: 'Sun', hrs: 2.0, level: 2 },
    ]
  ];

  // Badges Data
  const badges = [
    {
      id: 'bio-whiz',
      name: 'Bio Whiz',
      unlocked: true,
      icon: FlaskConical,
      colorClass: 'text-emerald-500 bg-emerald-50 border-emerald-500',
      description: 'Scored above 75% in 3 consecutive biology papers.'
    },
    {
      id: 'streak-master',
      name: 'Streak Master',
      unlocked: true,
      icon: Flame,
      colorClass: 'text-amber-500 bg-amber-50 border-amber-500',
      description: 'Maintained a 7-day study streak by completing a daily task.'
    },
    {
      id: 'early-bird',
      name: 'Early Bird',
      unlocked: true,
      icon: Sun,
      colorClass: 'text-blue-500 bg-blue-50 border-blue-500',
      description: 'Completed a quiz or logged in before 6:00 AM.'
    },
    {
      id: 'island-top-10',
      name: 'Island Top 10',
      unlocked: false,
      icon: Lock,
      colorClass: 'text-slate-400 bg-slate-50 border-slate-200 border-dashed',
      description: 'Unlock by ranking in the top 10 nationally on a mock exam.'
    },
    {
      id: 'exam-pro',
      name: 'Exam Pro',
      unlocked: false,
      icon: Lock,
      colorClass: 'text-slate-400 bg-slate-50 border-slate-200 border-dashed',
      description: 'Unlock by completing 50 full-length mock exams.'
    }
  ];

  const handleDownloadReport = () => {
    setDownloadingReport(true);
    setTimeout(() => {
      setDownloadingReport(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12 font-sans text-slate-800">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Progress & Achievements Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Track your z-score trends, curriculum mastery levels, and unlocked achievement badges.
          </p>
        </div>
      </div>

      {/* Row 1: Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: CURRENT Z-SCORE */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 border-l-4 border-l-[#0B56D2] relative overflow-hidden transition-all duration-300 hover:shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Current Z-Score
              </p>
              <h3 className="text-3xl font-extrabold text-slate-800 mt-2">1.842</h3>
            </div>
            <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-600 text-xs font-bold px-2 py-1 rounded-full">
              <TrendingUp size={12} />
              +0.122
            </span>
          </div>
          {/* Progress bar */}
          <div className="mt-8">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#0B56D2] h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: animate ? '72%' : '0%' }}
              />
            </div>
          </div>
        </div>

        {/* Card 2: ISLAND RANK */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 border-l-4 border-l-amber-500 relative overflow-hidden transition-all duration-300 hover:shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Island Rank
              </p>
              <h3 className="text-3xl font-extrabold text-slate-800 mt-2">#24</h3>
            </div>
            <span className="bg-[#4F46E5]/10 text-[#4F46E5] text-xs font-bold px-2.5 py-1 rounded-full">
              Top 0.1%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 mt-8">
            Next milestone: <span className="text-amber-600 font-semibold">Top 10 in District</span>
          </p>
        </div>

        {/* Card 3: OVERALL COMPLETION */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 border-l-4 border-l-emerald-500 relative overflow-hidden transition-all duration-300 hover:shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Overall Completion
              </p>
              <h3 className="text-3xl font-extrabold text-slate-800 mt-2">68%</h3>
            </div>
            <div className="text-emerald-500 p-1 bg-emerald-50 rounded-full">
              <CheckCircle2 size={22} className="fill-emerald-100" />
            </div>
          </div>
          {/* Segmented progress bar */}
          <div className="mt-8 flex gap-1.5">
            {[1, 2, 3, 4].map((seg, idx) => (
              <div 
                key={idx} 
                className={`h-1.5 flex-1 rounded-full transition-all duration-700 ease-out`}
                style={{
                  backgroundColor: animate && idx < 3 ? '#10B981' : '#F1F5F9',
                  transitionDelay: `${idx * 150}ms`
                }}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Row 2: Z-Score Trend Chart & Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Z-Score Trend Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 lg:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-extrabold text-slate-800 text-lg">Z-Score Performance Trend</h3>
            </div>
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1 text-xs font-bold">
              <button 
                onClick={() => setTrendView('6months')}
                className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${trendView === '6months' ? 'bg-[#0B56D2] text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                6 Months
              </button>
              <button 
                onClick={() => setTrendView('yearly')}
                className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${trendView === 'yearly' ? 'bg-[#0B56D2] text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Yearly
              </button>
            </div>
          </div>

          {/* Bar Chart Container */}
          <div className="flex items-end justify-between h-64 px-4 pt-8 border-b border-slate-100 relative">
            {activeChartData.map((data, index) => (
              <div key={data.label} className="flex flex-col items-center flex-1 group">
                <div className="w-full max-w-[48px] flex flex-col justify-end h-48 relative">
                  
                  {/* Bar Value Tooltip / Label */}
                  {data.highlighted ? (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-800 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm">
                      {data.value}
                    </span>
                  ) : (
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-800 text-white px-2 py-0.5 rounded pointer-events-none">
                      {data.value}
                    </span>
                  )}

                  {/* Visual Bar */}
                  <div 
                    className={`w-full rounded-t-xl transition-all duration-700 ease-out cursor-pointer ${data.highlighted ? 'bg-[#0B56D2] hover:bg-[#094bc3]' : 'bg-[#C2D6FF] hover:bg-[#A3C2FF]'}`}
                    style={{ 
                      height: animate ? data.height : '0%'
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400 mt-3 tracking-wider">{data.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity Heatmap */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-extrabold text-slate-800 text-lg">Weekly Activity</h3>
            <span className="text-xs font-bold text-slate-500">24.5 hrs total</span>
          </div>

          {/* Activity Matrix Grid */}
          <div className="relative flex flex-col items-center justify-center flex-1 py-4">
            
            {/* Grid Container */}
            <div className="grid grid-cols-7 gap-2.5 w-full max-w-[280px]">
              {weeklyActivityGrid.map((week, wIdx) => (
                <React.Fragment key={wIdx}>
                  {week.map((dayData, dIdx) => {
                    // Decide shade based on level
                    let bgShade = 'bg-slate-50 border-slate-100';
                    if (dayData.level === 1) bgShade = 'bg-blue-100/70 hover:bg-blue-200/80';
                    if (dayData.level === 2) bgShade = 'bg-blue-200 hover:bg-blue-300';
                    if (dayData.level === 3) bgShade = 'bg-blue-400/80 hover:bg-blue-400';
                    if (dayData.level === 4) bgShade = 'bg-[#0B56D2] hover:bg-[#094bc3]';

                    const isCellHovered = hoveredCell === `${wIdx}-${dIdx}`;

                    return (
                      <div 
                        key={dIdx}
                        className={`aspect-square rounded-md border transition-all duration-200 cursor-pointer ${bgShade}`}
                        onMouseEnter={() => setHoveredCell(`${wIdx}-${dIdx}`)}
                        onMouseLeave={() => setHoveredCell(null)}
                        style={{
                          transform: isCellHovered ? 'scale(1.15)' : 'scale(1)',
                          boxShadow: isCellHovered ? '0 4px 10px rgba(11, 86, 210, 0.2)' : 'none',
                          zIndex: isCellHovered ? 10 : 1
                        }}
                      />
                    );
                  })}
                </React.Fragment>
              ))}
            </div>

            {/* Labels Mon-Sun */}
            <div className="grid grid-cols-7 gap-2.5 w-full max-w-[280px] mt-3">
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => (
                <div key={day} className="text-[9px] font-bold text-slate-400 text-center tracking-wider">
                  {day}
                </div>
              ))}
            </div>

            {/* Micro Activity Tooltip */}
            <div className="h-6 mt-4 w-full flex justify-center">
              {hoveredCell ? (
                (() => {
                  const [wIdx, dIdx] = hoveredCell.split('-').map(Number);
                  const cell = weeklyActivityGrid[wIdx][dIdx];
                  return (
                    <span className="text-xs font-semibold text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 animate-fade-in">
                      Week {wIdx + 1}, {cell.day}: <strong className="text-slate-800">{cell.hrs} hrs</strong> spent
                    </span>
                  );
                })()
              ) : (
                <span className="text-[10px] text-slate-400 font-medium italic">
                  Hover over blocks to see study duration
                </span>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Row 3: Curriculum Mastery & Recent Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Curriculum Mastery */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 lg:col-span-2 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-extrabold text-slate-800 text-lg">Curriculum Mastery</h3>
          </div>

          <div className="space-y-5 flex-1 flex flex-col justify-around py-2">
            {masteryData.map((subject, idx) => (
              <div key={subject.subject} className="space-y-1.5">
                <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                  <span>{subject.subject}</span>
                  <span style={{ color: subject.barColor }}>{subject.percentage}%</span>
                </div>
                <div className="w-full bg-slate-50 h-3 rounded-full overflow-hidden border border-slate-100">
                  <div 
                    className={`${subject.color} h-full rounded-full transition-all duration-1000 ease-out`}
                    style={{ 
                      width: animate ? `${subject.percentage}%` : '0%',
                      transitionDelay: `${idx * 150}ms`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports List */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-extrabold text-slate-800 text-lg">Recent Reports</h3>
          </div>

          {/* List of reports */}
          <div className="space-y-3.5 flex-1 mb-5">
            {[
              { title: 'June Monthly Analysis', date: 'Generated June 30, 2024', color: 'bg-rose-50 text-rose-500' },
              { title: 'Mock Exam #4 Performance', date: 'Generated June 15, 2024', color: 'bg-blue-50 text-blue-500' },
              { title: 'Subject Strength Map', date: 'Generated June 01, 2024', color: 'bg-slate-100 text-slate-500' },
            ].map((report, idx) => (
              <div key={idx} className="flex justify-between items-center p-2 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${report.color}`}>
                    <FileText size={18} />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-700 leading-tight group-hover:text-slate-900 transition-colors">
                      {report.title}
                    </h4>
                    <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{report.date}</p>
                  </div>
                </div>
                <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 group-hover:bg-[#0B56D2]/10 group-hover:text-[#0B56D2] transition-all">
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <button 
            onClick={handleDownloadReport}
            disabled={downloadingReport}
            className={`w-full py-2.5 rounded-xl border-2 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
              downloadSuccess 
                ? 'bg-emerald-600 border-emerald-600 text-white' 
                : 'border-[#0B56D2] text-[#0B56D2] hover:bg-[#0B56D2] hover:text-white'
            }`}
          >
            {downloadingReport ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Compiling Report...
              </>
            ) : downloadSuccess ? (
              <>
                <CheckCircle2 size={15} />
                Report Downloaded!
              </>
            ) : (
              <>
                <Download size={15} />
                Download Detailed Report
              </>
            )}
          </button>
        </div>

      </div>

      {/* Row 4: Achievements & Badges & Daily Motivation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Achievements & Badges Rack */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 lg:col-span-2 relative">
          <div className="flex items-center gap-2 mb-6">
            <h3 className="font-extrabold text-slate-800 text-lg">Achievements & Badges</h3>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 text-[10px] font-bold">
              3
            </span>
          </div>

          {/* Badges Display */}
          <div className="flex flex-wrap items-center justify-start gap-6 py-2">
            {badges.map((badge) => {
              const BadgeIcon = badge.icon;
              const isHovered = hoveredBadge === badge.id;

              return (
                <div 
                  key={badge.id}
                  className="flex flex-col items-center gap-2 relative group cursor-pointer"
                  onMouseEnter={() => setHoveredBadge(badge.id)}
                  onMouseLeave={() => setHoveredBadge(null)}
                >
                  {/* Circular Badge Body */}
                  <div 
                    className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${badge.colorClass} ${
                      badge.unlocked ? 'hover:scale-110 hover:shadow-lg hover:shadow-blue-500/10' : 'opacity-70'
                    }`}
                  >
                    <BadgeIcon size={22} className={badge.unlocked ? '' : 'text-slate-300'} />
                  </div>

                  {/* Badge Title */}
                  <span className={`text-[11px] font-bold tracking-tight ${badge.unlocked ? 'text-slate-700' : 'text-slate-400 font-semibold'}`}>
                    {badge.name}
                  </span>

                  {/* Premium Hover Tooltip */}
                  {isHovered && (
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 w-48 bg-slate-900 text-white rounded-xl p-3 shadow-xl text-center border border-slate-800 animate-fade-in pointer-events-none">
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
                      <h5 className="font-bold text-xs flex items-center justify-center gap-1.5 text-amber-400">
                        {badge.unlocked && <Sparkles size={11} />}
                        {badge.name}
                      </h5>
                      <p className="text-[10px] text-slate-300 mt-1 font-medium leading-relaxed">
                        {badge.description}
                      </p>
                      <div className="mt-2 text-[9px] font-bold uppercase tracking-wider">
                        {badge.unlocked ? (
                          <span className="text-emerald-400">Unlocked</span>
                        ) : (
                          <span className="text-slate-400">Locked</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Motivation Widget */}
        <div className="bg-gradient-to-br from-[#0B56D2] to-[#004AC6] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col justify-between min-h-[180px] group">
          {/* Background shapes */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
          <div className="absolute right-12 bottom-12 w-16 h-16 rounded-full bg-white/5 border border-white/5 group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
          
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest">
              Daily Motivation
            </span>
            <p className="text-[13px] font-medium leading-relaxed italic text-white/95 mt-3">
              "Success is not final, failure is not fatal: it is the courage to continue that counts."
            </p>
          </div>

          <div className="flex justify-between items-center mt-4 z-10">
            <span className="text-xs font-bold text-blue-100">
              — Winston Churchill
            </span>
            <BookOpen size={16} className="text-white/20" />
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProgressAchievementsDashboard;
