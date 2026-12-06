import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Activity,
  FileCheck2,
  Image as ImageIcon,
  Check,
  X,
  RefreshCw,
  LogOut,
  Lock,
  ArrowLeft,
  BarChart3,
  UserPlus,
  Sparkles,
  Database,
  TrendingUp,
  Clock,
  Smartphone,
  ThumbsUp,
} from 'lucide-react';
import { api } from '../services/api';

const BreakdownCard = ({ title, items = [], barClass = 'bg-sky-2', emptyText = 'No data available yet.' }) => {
  const max = Math.max(1, ...items.map((i) => i.count || 0));
  return (
    <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
      <h3 className="font-heading text-base font-extrabold text-brand-ink mb-4">{title}</h3>
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-xs text-brand-slate">{emptyText}</p>
        ) : (
          items.map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-brand-ink truncate pr-2">{item.label}</span>
                <span className="text-brand-slate tabular-nums">{item.count}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${barClass}`}
                  style={{ width: `${Math.round(((item.count || 0) / max) * 100)}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const AdminPlatformDashboard = () => {
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('sasnaka_admin_token') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('metrics'); // 'metrics' | 'onboarding' | 'next_feature' | 'data_science' | 'approvals'
  const [metrics, setMetrics] = useState(null);
  const [pendingPictures, setPendingPictures] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [actionBusyId, setActionBusyId] = useState(null);

  const fetchAllAdminData = useCallback(async () => {
    if (!localStorage.getItem('sasnaka_admin_token')) return;
    setLoadingData(true);
    setDataError('');
    try {
      const [metricsRes, pendingRes] = await Promise.all([
        api.getAdminMetrics(),
        api.getPendingProfilePictures(),
      ]);
      setMetrics(metricsRes?.data || null);
      setPendingPictures(Array.isArray(pendingRes?.data) ? pendingRes.data : []);
    } catch (err) {
      const msg = err?.message || 'Failed to load admin data';
      if (/401|403|token|authentication/i.test(msg)) {
        api.adminLogout();
        setAdminToken('');
        setAuthError('Admin session expired. Please sign in again.');
      } else {
        setDataError(msg);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (adminToken) {
      fetchAllAdminData();
    }
  }, [adminToken, fetchAllAdminData]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await api.adminLogin(username, password);
      if (res?.token) {
        setAdminToken(res.token);
        setPassword('');
      }
    } catch (err) {
      setAuthError(err?.message || 'Invalid admin credentials');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = () => {
    api.adminLogout();
    setAdminToken('');
    setMetrics(null);
    setPendingPictures([]);
  };

  const handleApprove = async (userId) => {
    setActionBusyId(userId);
    try {
      await api.approveProfilePicture(userId);
      setPendingPictures((prev) => prev.filter((item) => item.user_id !== userId));
      setMetrics((prev) =>
        prev?.usage
          ? {
              ...prev,
              usage: {
                ...prev.usage,
                pending_pictures: Math.max(0, (prev.usage.pending_pictures || 1) - 1),
              },
            }
          : prev
      );
    } catch (err) {
      setDataError(err?.message || 'Failed to approve profile picture');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleReject = async (userId) => {
    setActionBusyId(userId);
    try {
      await api.rejectProfilePicture(userId);
      setPendingPictures((prev) => prev.filter((item) => item.user_id !== userId));
      setMetrics((prev) =>
        prev?.usage
          ? {
              ...prev,
              usage: {
                ...prev.usage,
                pending_pictures: Math.max(0, (prev.usage.pending_pictures || 1) - 1),
              },
            }
          : prev
      );
    } catch (err) {
      setDataError(err?.message || 'Failed to reject profile picture');
    } finally {
      setActionBusyId(null);
    }
  };

  // Separate Admin Sign-In Gate
  if (!adminToken) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#C3C6D7]/80 shadow-modal p-6 sm:p-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate hover:text-sky-2 transition-colors mb-5"
          >
            <ArrowLeft size={14} />
            Back to LearnSteer
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-brand-ink text-white flex items-center justify-center shadow-sm">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="font-heading text-xl font-extrabold text-brand-ink">
                LS Platform Admin
              </h1>
              <p className="text-xs text-brand-slate">
                Product Analytics, Onboarding & Moderation
              </p>
            </div>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-brand-ink mb-1.5">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-ink mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-full bg-brand-ink text-white text-sm font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
            >
              <Lock size={15} />
              {authLoading ? 'Signing in...' : 'Sign In to Admin Console'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const usage = metrics?.usage || {};
  const onboarding = metrics?.onboarding || {};
  const funnel = onboarding.funnel || [];
  const authMethods = onboarding.auth_methods || {};
  const ttfq = onboarding.ttfq || {};
  const fieldCompletion = onboarding.field_completion || [];

  const nextFeat = metrics?.next_feature_signals || {};
  const recommendedNext = nextFeat.recommended_next || null;
  const featureDemand = nextFeat.feature_demand || [];
  const learningSignals = nextFeat.learning_signals || {};

  const ds = metrics?.data_science || {};
  const dailySeries = ds.daily_series_14d || [];
  const scoreDist = ds.score_distribution || [];
  const studyHours = ds.study_hour_buckets || [];
  const maxDaily = Math.max(1, ...dailySeries.map((d) => Math.max(d.signups || 0, d.submissions || 0)));

  const breakdowns = metrics?.breakdowns || {};
  const totalAuth = Math.max(1, (authMethods.google || 0) + (authMethods.password || 0));

  const tabs = [
    { id: 'metrics', label: 'Overview & Usage', icon: BarChart3 },
    { id: 'onboarding', label: 'Onboarding Funnel', icon: UserPlus },
    { id: 'next_feature', label: 'Next Feature Lab', icon: Sparkles },
    { id: 'data_science', label: 'Data Analysis', icon: Database },
    { id: 'approvals', label: 'Photo Approvals', icon: ImageIcon, badge: pendingPictures.length },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-brand-navy font-sans pb-12">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-ink text-white flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h1 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink leading-tight">
                LS Platform Usage & Analytics
              </h1>
              <p className="text-[11px] font-medium text-brand-slate hidden sm:block">
                Onboarding Intelligence, Next Feature Lab & Data Analysis
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchAllAdminData}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#C3C6D7] hover:bg-[#EEF2F7] text-xs font-bold text-brand-ink cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={13} className={loadingData ? 'animate-spin' : ''} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleAdminLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-bold text-rose-700 cursor-pointer"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col gap-6">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-brand-ink text-white shadow-sm'
                    : 'bg-white border border-[#C3C6D7] text-brand-slate hover:text-brand-ink'
                }`}
              >
                <Icon size={15} />
                {tab.label}
                {tab.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-coral text-white text-[11px] font-extrabold">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {dataError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            {dataError}
          </div>
        )}

        {/* TAB 1: OVERVIEW & USAGE */}
        {activeTab === 'metrics' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Total Students',
                  value: (usage.total_users ?? 0).toLocaleString(),
                  sub: `+${usage.new_users_7d ?? 0} last 7d · +${usage.new_users_today ?? 0} today`,
                  icon: Users,
                  color: 'text-sky-2 bg-sky-1/15',
                },
                {
                  label: 'Active Learners (7d / 30d)',
                  value: `${(usage.active_learners_7d ?? 0).toLocaleString()} / ${(usage.active_learners_30d ?? 0).toLocaleString()}`,
                  sub: `DAU today: ${usage.dau_today ?? 0} · Stickiness: ${usage.stickiness_dau_mau_pct ?? 0}%`,
                  icon: Activity,
                  color: 'text-emerald-600 bg-emerald-50',
                },
                {
                  label: 'Quiz Submissions',
                  value: (usage.total_submissions ?? 0).toLocaleString(),
                  sub: `${usage.submissions_7d ?? 0} this week · Avg score: ${Number(usage.avg_quiz_score ?? 0).toFixed(1)}`,
                  icon: FileCheck2,
                  color: 'text-violet-600 bg-violet-50',
                },
                {
                  label: 'Lessons & Q&A',
                  value: (usage.completed_lessons ?? 0).toLocaleString(),
                  sub: `${usage.lesson_qa_total ?? 0} Q&A (${usage.lesson_qa_unanswered ?? 0} unanswered)`,
                  icon: TrendingUp,
                  color: 'text-amber-600 bg-amber-50',
                },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-brand-slate">{kpi.label}</span>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${kpi.color}`}>
                        <Icon size={17} />
                      </div>
                    </div>
                    <p className="font-heading text-2xl font-extrabold text-brand-ink">{kpi.value}</p>
                    <p className="text-[11px] font-medium text-brand-slate mt-1">{kpi.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* 14-Day Trend */}
            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-heading text-base font-extrabold text-brand-ink">
                    14-Day Growth & Engagement Trend
                  </h2>
                  <p className="text-xs text-brand-slate">
                    Daily new student registrations vs quiz submissions
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 text-sky-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-2" /> Signups
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Submissions
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-14 gap-1.5 sm:gap-2 items-end h-40 pt-4">
                {dailySeries.map((day) => (
                  <div key={day.date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 flex-1">
                      <div
                        title={`${day.date}: ${day.signups} signups`}
                        className="w-2 sm:w-3 rounded-t bg-sky-2/85 transition-all"
                        style={{ height: `${Math.max(4, Math.round(((day.signups || 0) / maxDaily) * 100))}%` }}
                      />
                      <div
                        title={`${day.date}: ${day.submissions} submissions`}
                        className="w-2 sm:w-3 rounded-t bg-emerald-500/85 transition-all"
                        style={{ height: `${Math.max(4, Math.round(((day.submissions || 0) / maxDaily) * 100))}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-brand-slate">
                      {day.date.slice(5)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <BreakdownCard title="Students by A/L Stream" items={breakdowns.streams} barClass="bg-sky-2" />
              <BreakdownCard title="Top Districts" items={breakdowns.districts} barClass="bg-emerald-500" />
              <BreakdownCard title="Study Medium Distribution" items={breakdowns.mediums} barClass="bg-violet-500" />
              <BreakdownCard title="A/L Batch Year & Attempts" items={[...(breakdowns.al_years || []), ...(breakdowns.al_attempts || [])]} barClass="bg-amber-500" />
            </div>
          </>
        )}

        {/* TAB 2: ONBOARDING FUNNEL */}
        {activeTab === 'onboarding' && (
          <>
            {/* Top Onboarding KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-brand-slate">Median Time-to-First-Quiz</span>
                  <Clock size={16} className="text-sky-2" />
                </div>
                <p className="font-heading text-2xl font-extrabold text-brand-ink">
                  {ttfq.median_minutes ?? 0} min
                </p>
                <p className="text-[11px] font-medium text-brand-slate mt-1">
                  Mean: {ttfq.avg_minutes ?? 0} min · {ttfq.total_converted_users ?? 0} converted
                </p>
              </div>

              <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-brand-slate">24h Quiz Activation</span>
                  <Activity size={16} className="text-emerald-600" />
                </div>
                <p className="font-heading text-2xl font-extrabold text-brand-ink">
                  {ttfq.converted_within_24h_pct ?? 0}%
                </p>
                <p className="text-[11px] font-medium text-brand-slate mt-1">
                  Of quiz-takers started within 24h of signup
                </p>
              </div>

              <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-brand-slate">Google OAuth Share</span>
                  <UserPlus size={16} className="text-violet-600" />
                </div>
                <p className="font-heading text-2xl font-extrabold text-brand-ink">
                  {Math.round(((authMethods.google || 0) / totalAuth) * 100)}%
                </p>
                <p className="text-[11px] font-medium text-brand-slate mt-1">
                  {authMethods.google ?? 0} Google · {authMethods.password ?? 0} Email/Password
                </p>
              </div>

              <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-brand-slate">Multi-Session Retention</span>
                  <TrendingUp size={16} className="text-amber-600" />
                </div>
                <p className="font-heading text-2xl font-extrabold text-brand-ink">
                  {funnel[4]?.pct_of_total ?? 0}%
                </p>
                <p className="text-[11px] font-medium text-brand-slate mt-1">
                  {funnel[4]?.count ?? 0} students returned for 2+ days/quizzes
                </p>
              </div>
            </div>

            {/* 5-Step Funnel */}
            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink mb-1">
                5-Step User Onboarding Conversion Funnel
              </h2>
              <p className="text-xs text-brand-slate mb-5">
                Identifies exact drop-off points between registration, profile enrichment, first quiz, and repeat retention.
              </p>

              <div className="space-y-4">
                {funnel.map((step, idx) => (
                  <div key={step.step} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-brand-ink text-white text-xs font-extrabold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-brand-ink">{step.label}</span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {idx > 0 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold">
                            -{step.dropoff_pct}% step drop-off
                          </span>
                        )}
                        <span className="text-sm font-extrabold text-sky-2 tabular-nums">
                          {step.count} ({step.pct_of_total}%)
                        </span>
                      </div>
                    </div>

                    <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-1 to-sky-2 transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.max(2, step.pct_of_total || 0))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Field Completion */}
            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <h2 className="font-heading text-base font-extrabold text-brand-ink mb-1">
                Profile Enrichment Field Completion
              </h2>
              <p className="text-xs text-brand-slate mb-4">
                Shows which student attributes are being filled vs skipped after signup.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fieldCompletion.map((f) => (
                  <div key={f.field}>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-brand-ink">{f.label}</span>
                      <span className="text-brand-slate tabular-nums">
                        {f.filled} ({f.pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${f.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* TAB 3: NEXT FEATURE LAB */}
        {activeTab === 'next_feature' && (
          <>
            {recommendedNext && (
              <div className="relative overflow-hidden bg-brand-ink text-white rounded-2xl sm:rounded-[26px] p-6 shadow-pill-sm">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-sky-1/25 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-sky-1 text-[11px] font-extrabold uppercase tracking-wide mb-2">
                      <Sparkles size={12} /> Recommended Next Feature to Build
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
                      {recommendedNext.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-2xl">
                      {recommendedNext.signal_reason}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="px-4 py-2.5 rounded-2xl bg-white/10 text-center">
                      <p className="text-[10px] uppercase tracking-wider text-white/70 font-bold">Priority Score</p>
                      <p className="font-heading text-2xl font-extrabold text-emerald-400">
                        {recommendedNext.priority_score}
                      </p>
                    </div>
                    <div className="px-4 py-2.5 rounded-2xl bg-white/10 text-center">
                      <p className="text-[10px] uppercase tracking-wider text-white/70 font-bold">Votes / Views</p>
                      <p className="font-heading text-xl font-extrabold">
                        {recommendedNext.votes} / {recommendedNext.views}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Behavioral Pain-Point Signals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Overall MCQ Accuracy',
                  value: `${learningSignals.overall_mcq_accuracy_pct ?? 0}%`,
                  sub: 'Lower accuracy signals revision/explanation demand',
                  icon: Activity,
                },
                {
                  label: 'Quiz Retake Rate',
                  value: `${learningSignals.quiz_retake_rate_pct ?? 0}%`,
                  sub: `Avg quiz duration: ${learningSignals.avg_quiz_duration_min ?? 0} min`,
                  icon: RefreshCw,
                },
                {
                  label: 'Mobile Session Share',
                  value: `${learningSignals.mobile_traffic_pct ?? 0}%`,
                  sub: `Desktop: ${learningSignals.desktop_traffic_pct ?? 0}%`,
                  icon: Smartphone,
                },
                {
                  label: 'Unanswered Lesson Q&A',
                  value: `${learningSignals.unanswered_qa_pct ?? 0}%`,
                  sub: `${usage.lesson_qa_unanswered ?? 0} questions awaiting answers`,
                  icon: ThumbsUp,
                },
              ].map((sig) => {
                const Icon = sig.icon;
                return (
                  <div key={sig.label} className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 shadow-pill-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-brand-slate">{sig.label}</span>
                      <Icon size={16} className="text-sky-2" />
                    </div>
                    <p className="font-heading text-2xl font-extrabold text-brand-ink">{sig.value}</p>
                    <p className="text-[11px] font-medium text-brand-slate mt-1">{sig.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Ranked Feature Priority Matrix */}
            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink mb-1">
                Feature Demand & Priority Ranking
              </h2>
              <p className="text-xs text-brand-slate mb-4">
                Combines real student visits and priority votes on Coming Soon pages with behavioral signals.
              </p>

              <div className="space-y-3">
                {featureDemand.map((feat, idx) => (
                  <div
                    key={feat.key}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-xl bg-brand-ink text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5">
                        #{idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-extrabold text-brand-ink">{feat.title}</h3>
                          <span className="px-2 py-0.5 rounded-full bg-sky-1/15 text-sky-2 text-[10px] font-bold">
                            {feat.status}
                          </span>
                        </div>
                        <p className="text-xs text-brand-slate mt-0.5">{feat.signal_reason}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-5 flex-shrink-0 text-xs font-bold">
                      <div className="text-center">
                        <p className="text-[10px] text-brand-slate uppercase">Views</p>
                        <p className="text-brand-ink text-sm font-extrabold">{feat.views}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-brand-slate uppercase">Votes</p>
                        <p className="text-emerald-600 text-sm font-extrabold">{feat.votes}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-brand-slate uppercase">Score</p>
                        <p className="text-sky-2 text-sm font-extrabold">{feat.priority_score}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* TAB 4: DATA ANALYSIS */}
        {activeTab === 'data_science' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <BreakdownCard
              title="Quiz Score Distribution (Histogram)"
              items={scoreDist}
              barClass="bg-violet-500"
            />
            <BreakdownCard
              title="Peak Study Hours (24h Buckets)"
              items={studyHours}
              barClass="bg-amber-500"
            />
          </div>
        )}

        {/* TAB 5: PROFILE PICTURE APPROVALS */}
        {activeTab === 'approvals' && (
          <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink">
                  Pending Profile Picture Approvals
                </h2>
                <p className="text-xs text-brand-slate mt-0.5">
                  Review user-uploaded profile pictures before they go live across the platform.
                </p>
              </div>
            </div>

            {pendingPictures.length === 0 ? (
              <div className="text-center py-12 px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-brand-ink">All caught up!</p>
                <p className="text-xs text-brand-slate mt-1">
                  There are no pending profile pictures waiting for approval.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendingPictures.map((item) => {
                  const displayName =
                    `${item.first_name || ''} ${item.last_name || ''}`.trim() ||
                    item.nickname ||
                    item.email ||
                    `User #${item.user_id}`;
                  const busy = actionBusyId === item.user_id;

                  return (
                    <div
                      key={item.user_id}
                      className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col gap-3.5"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={item.pending_picture}
                          alt={displayName}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm flex-shrink-0 bg-white"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-extrabold text-brand-ink truncate">
                            {displayName}
                          </p>
                          <p className="text-[11px] font-medium text-brand-slate truncate">
                            {item.email || item.student_id}
                          </p>
                          {(item.stream || item.district) && (
                            <p className="text-[11px] font-semibold text-sky-2 mt-0.5 truncate">
                              {[item.stream, item.district].filter(Boolean).join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleApprove(item.user_id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                        >
                          <Check size={14} />
                          Approve
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleReject(item.user_id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPlatformDashboard;
