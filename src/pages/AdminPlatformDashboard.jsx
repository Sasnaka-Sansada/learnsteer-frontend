import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  KeyRound,
  Copy,
  Plus,
  Ban,
  Sliders,
} from 'lucide-react';
import { api } from '../services/api';
import SriLankaHeatmap from '../components/SriLankaHeatmap';
import LogoutConfirmModal from '../components/LogoutConfirmModal';

const ADMIN_FEATURES = [
  { key: 'overview', label: 'Overview & Usage' },
  { key: 'onboarding', label: 'Onboarding Funnel' },
  { key: 'next_feature', label: 'Next Feature Lab' },
  { key: 'data_analysis', label: 'Data Analysis' },
  { key: 'photo_approvals', label: 'Photo Approvals' },
  { key: 'invite_codes', label: 'Invite Codes' },
];

const ADMIN_ROLES = [
  { value: 'super_admin', label: 'Super Admin', badge: 'bg-purple-50 text-purple-700 border-purple-200' },
  { value: 'admin', label: 'Admin', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
  { value: 'developer', label: 'Developer', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { value: 'data_analyst', label: 'Data Analyst', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'academic_team', label: 'Academic Team', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
];

const getRoleMeta = (role) =>
  ADMIN_ROLES.find((r) => r.value === role) || {
    value: role || 'admin',
    label: (role || 'Admin').replace(/_/g, ' '),
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
  };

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
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const raw = localStorage.getItem('sasnaka_admin_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [signupRole, setSignupRole] = useState('admin');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showAdminLogoutModal, setShowAdminLogoutModal] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');
  const [metrics, setMetrics] = useState(null);
  const [pendingPictures, setPendingPictures] = useState([]);
  const [inviteCodes, setInviteCodes] = useState([]);
  const [roleMatrix, setRoleMatrix] = useState({});
  const [savingRole, setSavingRole] = useState('');
  const [roleSaveMsg, setRoleSaveMsg] = useState('');
  const [inviteRole, setInviteRole] = useState('admin');
  const [inviteNote, setInviteNote] = useState('');
  const [inviteExpiryHours, setInviteExpiryHours] = useState(24);
  const [creatingInvite, setCreatingInvite] = useState(false);
  const [newlyGeneratedCode, setNewlyGeneratedCode] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [actionBusyId, setActionBusyId] = useState(null);
  const fetchInFlightRef = useRef(false);
  const lastFetchedTokenRef = useRef('');
  const loadedTabsRef = useRef(new Set());

  const fetchTabData = useCallback(async (tabId, force = false) => {
    const token = localStorage.getItem('sasnaka_admin_token');
    if (!token) return;
    if (!force && loadedTabsRef.current.has(tabId)) return;

    try {
      if (tabId === 'photo_approvals') {
        const res = await api.getPendingProfilePictures();
        setPendingPictures(Array.isArray(res?.data) ? res.data : []);
        loadedTabsRef.current.add(tabId);
      } else if (tabId === 'invite_codes') {
        const res = await api.getAdminInviteCodes();
        setInviteCodes(Array.isArray(res?.data) ? res.data : []);
        loadedTabsRef.current.add(tabId);
      } else if (tabId === 'role_access') {
        const res = await api.getAdminRolePermissions();
        if (res?.data) {
          setRoleMatrix(res.data);
        }
        loadedTabsRef.current.add(tabId);
      }
    } catch (err) {
      const msg = err?.message || 'Failed to load tab data';
      if (/401|403|token|authentication/i.test(msg)) {
        api.adminLogout();
        setAdminToken('');
        setAuthError('Admin session expired. Please sign in again.');
      } else {
        setDataError(msg);
      }
    }
  }, []);

  const fetchAllAdminData = useCallback(async (force = false) => {
    const token = localStorage.getItem('sasnaka_admin_token');
    if (!token) return;
    if (fetchInFlightRef.current) return;
    if (!force && lastFetchedTokenRef.current === token) return;
    fetchInFlightRef.current = true;
    lastFetchedTokenRef.current = token;
    setLoadingData(true);
    setDataError('');
    try {
      const [meRes, metricsRes] = await Promise.all([
        api.getAdminMe(),
        api.getAdminMetrics(),
      ]);
      const me = meRes?.data || {};
      const perms = Array.isArray(me.permissions) ? me.permissions : ['overview'];
      const updatedAdminUser = { username: me.username, role: me.role, permissions: perms };
      setAdminUser(updatedAdminUser);
      localStorage.setItem('sasnaka_admin_user', JSON.stringify(updatedAdminUser));
      setMetrics(metricsRes?.data || null);

      if (force) {
        loadedTabsRef.current.clear();
        await fetchTabData(activeTab, true);
      }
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
      fetchInFlightRef.current = false;
      setLoadingData(false);
    }
  }, [activeTab, fetchTabData]);

  useEffect(() => {
    if (adminToken) {
      fetchAllAdminData(false);
    } else {
      lastFetchedTokenRef.current = '';
      loadedTabsRef.current.clear();
    }
  }, [adminToken, fetchAllAdminData]);

  useEffect(() => {
    if (!adminToken) return;
    if (
      activeTab === 'photo_approvals' ||
      activeTab === 'invite_codes' ||
      (activeTab === 'role_access' && adminUser?.role === 'super_admin')
    ) {
      fetchTabData(activeTab, false);
    }
  }, [adminToken, activeTab, adminUser?.role, fetchTabData]);

  const handleAdminAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res =
        authMode === 'signup'
          ? await api.adminSignup({
              username,
              full_name: fullName,
              email,
              password,
              role: signupRole,
              invite_code: inviteCode,
            })
          : await api.adminLogin(username, password);
      if (res?.token) {
        setAdminToken(res.token);
        if (res.admin) setAdminUser(res.admin);
        setPassword('');
        setInviteCode('');
      }
    } catch (err) {
      setAuthError(
        err?.message || (authMode === 'signup' ? 'Admin sign up failed' : 'Invalid admin credentials')
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = () => {
    setShowAdminLogoutModal(true);
  };

  const confirmAdminLogout = () => {
    api.adminLogout();
    setShowAdminLogoutModal(false);
    setAdminToken('');
    setAdminUser(null);
    setMetrics(null);
    setPendingPictures([]);
    setInviteCodes([]);
    setNewlyGeneratedCode('');
  };

  const handleGenerateInvite = async (e) => {
    e.preventDefault();
    setCreatingInvite(true);
    setDataError('');
    try {
      const res = await api.createAdminInviteCode({
        role: inviteRole,
        note: inviteNote,
        expires_in_hours: Number(inviteExpiryHours) || 24,
      });
      if (res?.data) {
        setInviteCodes((prev) => [res.data, ...prev]);
        setNewlyGeneratedCode(res.data.code);
        setInviteNote('');
      }
    } catch (err) {
      setDataError(err?.message || 'Failed to generate invite code');
    } finally {
      setCreatingInvite(false);
    }
  };

  const handleRevokeInvite = async (id) => {
    setActionBusyId(`invite-${id}`);
    setDataError('');
    try {
      await api.revokeAdminInviteCode(id);
      setInviteCodes((prev) =>
        prev.map((inv) => (inv.id === id ? { ...inv, status: 'revoked' } : inv))
      );
    } catch (err) {
      setDataError(err?.message || 'Failed to revoke invite code');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const handleToggleRoleFeature = async (roleKey, featureKey) => {
    const current = Array.isArray(roleMatrix[roleKey]) ? roleMatrix[roleKey] : [];
    const next = current.includes(featureKey)
      ? current.filter((f) => f !== featureKey)
      : [...current, featureKey];

    setRoleMatrix((prev) => ({ ...prev, [roleKey]: next }));
    setSavingRole(roleKey);
    setRoleSaveMsg('');
    setDataError('');
    try {
      await api.updateAdminRolePermissions(roleKey, next);
      setRoleSaveMsg(`Updated permissions for ${getRoleMeta(roleKey).label}`);
      setTimeout(() => setRoleSaveMsg(''), 2500);
    } catch (err) {
      setRoleMatrix((prev) => ({ ...prev, [roleKey]: current }));
      setDataError(err?.message || 'Failed to update role permissions');
    } finally {
      setSavingRole('');
    }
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

          {/* Mode Toggle */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 mb-5">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'login'
                  ? 'bg-white text-brand-ink shadow-xs'
                  : 'text-brand-slate hover:text-brand-ink'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setAuthError('');
              }}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-white text-brand-ink shadow-xs'
                  : 'text-brand-slate hover:text-brand-ink'
              }`}
            >
              Sign Up
            </button>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
            {authMode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-brand-ink mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sasnaka Admin"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-ink mb-1.5">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@sasnaka.org"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-ink mb-1.5">
                    Admin Role
                  </label>
                  <select
                    value={signupRole}
                    onChange={(e) => setSignupRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm font-semibold text-brand-ink bg-white focus:outline-none focus:border-sky-2"
                  >
                    {ADMIN_ROLES.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-brand-ink mb-1.5">
                {authMode === 'login' ? 'Admin Username or Email' : 'Admin Username'}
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
                minLength={authMode === 'signup' ? 6 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
              />
            </div>

            {authMode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-brand-ink mb-1.5">
                  Admin Invite Code
                </label>
                <input
                  type="password"
                  required
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Enter platform invite code"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-full bg-brand-ink text-white text-sm font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
            >
              <Lock size={15} />
              {authLoading
                ? authMode === 'signup'
                  ? 'Creating account...'
                  : 'Signing in...'
                : authMode === 'signup'
                ? 'Create Admin Account'
                : 'Sign In to Admin Console'}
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

  const isSuperAdmin = adminUser?.role === 'super_admin';
  const allowedFeatures = isSuperAdmin
    ? ADMIN_FEATURES.map((f) => f.key)
    : Array.isArray(adminUser?.permissions)
    ? adminUser.permissions
    : ['overview'];

  const allTabs = [
    { id: 'overview', label: 'Overview & Usage', icon: BarChart3 },
    { id: 'onboarding', label: 'Onboarding Funnel', icon: UserPlus },
    { id: 'next_feature', label: 'Next Feature Lab', icon: Sparkles },
    { id: 'data_analysis', label: 'Data Analysis', icon: Database },
    { id: 'photo_approvals', label: 'Photo Approvals', icon: ImageIcon, badge: pendingPictures.length },
    { id: 'invite_codes', label: 'Invite Codes', icon: KeyRound },
    ...(isSuperAdmin ? [{ id: 'role_access', label: 'Role Access', icon: Sliders }] : []),
  ];

  const tabs = allTabs.filter((t) => t.id === 'role_access' || allowedFeatures.includes(t.id));
  const effectiveTab = tabs.some((t) => t.id === activeTab) ? activeTab : tabs[0]?.id || 'overview';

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
            {adminUser?.role && (
              <span
                className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                  getRoleMeta(adminUser.role).badge
                }`}
              >
                {getRoleMeta(adminUser.role).label}
              </span>
            )}
            <button
              type="button"
              onClick={() => fetchAllAdminData(true)}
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
            const active = effectiveTab === tab.id;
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
        {effectiveTab === 'overview' && (
          <>
            {/* Highlighted Live Active Users Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-brand-ink via-[#12263F] to-[#0E3A47] text-white rounded-2xl p-5 sm:p-6 shadow-pill-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center flex-shrink-0">
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400" />
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold tracking-wider uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Live
                    </span>
                    <span className="text-xs font-bold text-slate-200">
                      Currently Active Users
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-300 mt-1">
                    Active in the last {usage.active_window_min ?? 15} min · {usage.timezone || 'Asia/Colombo'}
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-2 sm:text-right">
                <span className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums leading-none">
                  {(usage.active_now ?? 0).toLocaleString()}
                </span>
                <span className="text-xs font-bold text-emerald-300">online</span>
              </div>
            </div>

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

              <div className="overflow-x-auto pb-1">
                <div className="min-w-[540px] grid grid-cols-[repeat(14,minmax(0,1fr))] gap-2 items-end h-44 pt-4 border-b border-slate-100 pb-2">
                  {dailySeries.map((day) => {
                    const signupPct = day.signups > 0 ? Math.max(8, Math.round((day.signups / maxDaily) * 100)) : 3;
                    const subPct = day.submissions > 0 ? Math.max(8, Math.round((day.submissions / maxDaily) * 100)) : 3;
                    return (
                      <div key={day.date} className="flex flex-col items-center h-full justify-end">
                        <div className="w-full flex items-end justify-center gap-1 flex-1">
                          <div
                            title={`${day.date}: ${day.signups} signups`}
                            className="w-2.5 sm:w-3 rounded-t-md bg-sky-2/90 transition-all"
                            style={{ height: `${signupPct}%` }}
                          />
                          <div
                            title={`${day.date}: ${day.submissions} submissions`}
                            className="w-2.5 sm:w-3 rounded-t-md bg-emerald-500/90 transition-all"
                            style={{ height: `${subPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="min-w-[540px] grid grid-cols-[repeat(14,minmax(0,1fr))] gap-2 pt-2">
                  {dailySeries.map((day) => (
                    <span
                      key={`${day.date}-label`}
                      className="text-[10px] font-semibold text-brand-slate text-center tabular-nums"
                    >
                      {day.date.slice(5)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <BreakdownCard title="Students by A/L Stream" items={breakdowns.streams} barClass="bg-sky-2" />
              <SriLankaHeatmap title="Top Districts" items={breakdowns.districts} />
              <BreakdownCard title="Study Medium Distribution" items={breakdowns.mediums} barClass="bg-violet-500" />
              <BreakdownCard title="A/L Batch Year & Attempts" items={[...(breakdowns.al_years || []), ...(breakdowns.al_attempts || [])]} barClass="bg-amber-500" />
            </div>
          </>
        )}

        {/* TAB 2: ONBOARDING FUNNEL */}
        {effectiveTab === 'onboarding' && (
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
        {effectiveTab === 'next_feature' && (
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
        {effectiveTab === 'data_analysis' && (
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
        {effectiveTab === 'photo_approvals' && (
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
        {/* TAB 6: ONE-TIME INVITE CODES */}
        {effectiveTab === 'invite_codes' && (
          <div className="flex flex-col gap-5">
            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <div className="flex items-center gap-2.5 mb-1">
                <KeyRound size={18} className="text-sky-2" />
                <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink">
                  Generate One-Time Admin Invite Code
                </h2>
              </div>
              <p className="text-xs text-brand-slate mb-4">
                Single-use codes automatically expire after the selected window and can only be redeemed once on the `/admin` Sign Up screen.
              </p>

              <form onSubmit={handleGenerateInvite} className="grid grid-cols-1 sm:grid-cols-[170px_1fr_150px_auto] gap-3">
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-[#C3C6D7] text-sm font-semibold text-brand-ink bg-white focus:outline-none focus:border-sky-2"
                >
                  {ADMIN_ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={inviteNote}
                  onChange={(e) => setInviteNote(e.target.value)}
                  placeholder="Optional note (e.g. For Kasun - Content Lead)"
                  className="px-3.5 py-2.5 rounded-xl border border-[#C3C6D7] text-sm text-brand-ink focus:outline-none focus:border-sky-2"
                />
                <select
                  value={inviteExpiryHours}
                  onChange={(e) => setInviteExpiryHours(Number(e.target.value))}
                  className="px-3 py-2.5 rounded-xl border border-[#C3C6D7] text-sm font-semibold text-brand-ink bg-white focus:outline-none focus:border-sky-2"
                >
                  <option value={6}>Expires in 6h</option>
                  <option value={24}>Expires in 24h</option>
                  <option value={72}>Expires in 3 days</option>
                  <option value={168}>Expires in 7 days</option>
                </select>
                <button
                  type="submit"
                  disabled={creatingInvite}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-ink text-white text-xs sm:text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
                >
                  <Plus size={15} />
                  {creatingInvite ? 'Generating...' : 'Generate Code'}
                </button>
              </form>

              {newlyGeneratedCode && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      New One-Time Code Ready
                    </p>
                    <p className="font-mono text-lg font-extrabold text-brand-ink mt-0.5">
                      {newlyGeneratedCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(newlyGeneratedCode)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedCode === newlyGeneratedCode ? <Check size={14} /> : <Copy size={14} />}
                    {copiedCode === newlyGeneratedCode ? 'Copied!' : 'Copy Code'}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-base font-extrabold text-brand-ink">
                  Invite Code History
                </h3>
                <span className="text-xs font-semibold text-brand-slate">
                  {inviteCodes.filter((i) => i.status === 'active').length} active
                </span>
              </div>

              {inviteCodes.length === 0 ? (
                <div className="text-center py-10 px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-sm font-bold text-brand-ink">No invite codes generated yet</p>
                  <p className="text-xs text-brand-slate mt-1">
                    Generate a one-time code above to onboard another platform admin.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {inviteCodes.map((inv) => {
                    const isActive = inv.status === 'active';
                    const statusPill =
                      inv.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : inv.status === 'used'
                        ? 'bg-sky-50 text-sky-700 border-sky-200'
                        : inv.status === 'revoked'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200';

                    return (
                      <div
                        key={inv.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-sm font-extrabold text-brand-ink">
                              {inv.code}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getRoleMeta(inv.role).badge}`}>
                              {getRoleMeta(inv.role).label}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${statusPill}`}>
                              {inv.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-brand-slate mt-1">
                            Created by <span className="font-bold text-brand-ink">{inv.created_by}</span>
                            {inv.note ? ` · ${inv.note}` : ''}
                            {inv.used_by ? ` · Used by ${inv.used_by}` : ` · Expires ${new Date(inv.expires_at).toLocaleString()}`}
                          </p>
                        </div>

                        {isActive && (
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopyCode(inv.code)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#C3C6D7] hover:bg-slate-100 text-xs font-bold text-brand-ink cursor-pointer"
                            >
                              {copiedCode === inv.code ? <Check size={13} /> : <Copy size={13} />}
                              {copiedCode === inv.code ? 'Copied' : 'Copy'}
                            </button>
                            <button
                              type="button"
                              disabled={actionBusyId === `invite-${inv.id}`}
                              onClick={() => handleRevokeInvite(inv.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-bold text-rose-700 cursor-pointer disabled:opacity-60"
                            >
                              <Ban size={13} />
                              Revoke
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
        {/* TAB 7: SUPER ADMIN ROLE ACCESS CONTROL */}
        {effectiveTab === 'role_access' && isSuperAdmin && (
          <div className="bg-white border border-[#C3C6D7]/80 rounded-2xl p-5 sm:p-6 shadow-pill-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <Sliders size={18} className="text-sky-2" />
                  <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink">
                    Role Feature Access Control
                  </h2>
                </div>
                <p className="text-xs text-brand-slate mt-0.5">
                  Choose which admin dashboard features each role can access. Super Admin always retains full access.
                </p>
              </div>
              {roleSaveMsg && (
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  {roleSaveMsg}
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="py-3 pr-4 text-xs font-extrabold uppercase tracking-wider text-brand-slate">
                      Role
                    </th>
                    {ADMIN_FEATURES.map((feat) => (
                      <th
                        key={feat.key}
                        className="py-3 px-2 text-center text-[11px] font-extrabold uppercase tracking-wider text-brand-slate"
                      >
                        {feat.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ADMIN_ROLES.map((r) => {
                    const isSuperRow = r.value === 'super_admin';
                    const rolePerms = isSuperRow
                      ? ADMIN_FEATURES.map((f) => f.key)
                      : Array.isArray(roleMatrix[r.value])
                      ? roleMatrix[r.value]
                      : [];
                    return (
                      <tr key={r.value} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3.5 pr-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${r.badge}`}>
                            {r.label}
                          </span>
                        </td>
                        {ADMIN_FEATURES.map((feat) => {
                          const enabled = rolePerms.includes(feat.key);
                          return (
                            <td key={feat.key} className="py-3.5 px-2 text-center">
                              <button
                                type="button"
                                disabled={isSuperRow || savingRole === r.value}
                                onClick={() => handleToggleRoleFeature(r.value, feat.key)}
                                aria-label={`Toggle ${feat.label} for ${r.label}`}
                                className={`w-10 h-6 rounded-full transition-colors inline-flex items-center p-0.5 ${
                                  enabled ? 'bg-sky-2' : 'bg-slate-200'
                                } ${isSuperRow ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                              >
                                <span
                                  className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform ${
                                    enabled ? 'translate-x-4' : 'translate-x-0'
                                  }`}
                                />
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <LogoutConfirmModal
        isOpen={showAdminLogoutModal}
        title="Log out of Admin Console?"
        message="Are you sure you want to end your administrator session?"
        onCancel={() => setShowAdminLogoutModal(false)}
        onConfirm={confirmAdminLogout}
      />
    </div>
  );
};

export default AdminPlatformDashboard;
