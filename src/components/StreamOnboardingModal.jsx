import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { GraduationCap, ChevronDown, AlertCircle, LogOut, ArrowRight, IdCard } from 'lucide-react';
import { api } from '../services/api';
import { selectCurrentUser, setUser } from '../store/authSlice';
import {
  STREAM_OPTIONS,
  MEDIUM_OPTIONS,
  STREAM_STATUS_EVENT,
  hasPendingStreamSelection,
  markStreamConfirmed,
  setPendingStreamSelection,
  isStreamMissing,
  isNicMissing,
  isValidSriLankanNic,
  normalizeNic,
} from '../utils/streamOnboarding';

export default function StreamOnboardingGate() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const reduxUser = useSelector(selectCurrentUser);

  const [isOpen, setIsOpen] = useState(() => hasPendingStreamSelection());
  const [selectedStream, setSelectedStream] = useState('');
  const [selectedMedium, setSelectedMedium] = useState('Sinhala');
  const [nic, setNic] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const syncState = () => {
      const pending = hasPendingStreamSelection();
      setIsOpen(pending);
      if (pending) {
        try {
          const cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
          if (cached?.stream && !isStreamMissing(cached.stream)) {
            setSelectedStream(cached.stream);
          }
          if (cached?.medium && MEDIUM_OPTIONS.some((m) => m.value === cached.medium)) {
            setSelectedMedium(cached.medium);
          }
          if (cached?.nic && !isNicMissing(cached.nic)) {
            setNic(normalizeNic(cached.nic));
          }
        } catch {
          // ignore
        }
      }
    };

    syncState();
    window.addEventListener(STREAM_STATUS_EVENT, syncState);
    window.addEventListener('sasnaka_user_updated', syncState);
    window.addEventListener('sasnaka_auth_cleared', syncState);
    window.addEventListener('storage', syncState);

    return () => {
      window.removeEventListener(STREAM_STATUS_EVENT, syncState);
      window.removeEventListener('sasnaka_user_updated', syncState);
      window.removeEventListener('sasnaka_auth_cleared', syncState);
      window.removeEventListener('storage', syncState);
    };
  }, [location.pathname]);

  // Lock background scroll while mandatory stream modal is active
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  let cachedUser = reduxUser || {};
  try {
    const raw = localStorage.getItem('sasnaka_user');
    if (raw) {
      cachedUser = { ...JSON.parse(raw), ...reduxUser };
    }
  } catch {
    // ignore
  }

  const firstName =
    cachedUser?.first_name ||
    cachedUser?.name?.split(' ')?.[0] ||
    cachedUser?.nickname ||
    'Student';

  const hasRealNicOnRecord = Boolean(cachedUser?.nic) && !isNicMissing(cachedUser.nic);
  const needsNic = !hasRealNicOnRecord;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedNic = normalizeNic(nic);

    if (needsNic) {
      if (!cleanedNic) {
        setError('Please enter your NIC number to continue.');
        return;
      }
      if (!isValidSriLankanNic(cleanedNic)) {
        setError('Please enter a valid Sri Lankan NIC (e.g. 200512345678 or 991234567V).');
        return;
      }
    }

    if (!selectedStream) {
      setError('Please select your A/L subject stream to continue.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const payload = {
        ...(cachedUser?.first_name ? { first_name: cachedUser.first_name } : {}),
        ...(cachedUser?.last_name ? { last_name: cachedUser.last_name } : {}),
        ...(cachedUser?.phone || cachedUser?.whatsapp_number
          ? {
              phone: cachedUser.phone || cachedUser.whatsapp_number,
              whatsapp_number: cachedUser.whatsapp_number || cachedUser.phone,
            }
          : {}),
        ...(needsNic ? { nic: cleanedNic } : {}),
        stream: selectedStream,
        medium: selectedMedium,
      };

      const res = await api.updateProfile(payload);
      const updatedFromServer = res?.user || res?.data || res || {};
      const token = localStorage.getItem('sasnaka_token');

      const mergedUser = {
        ...cachedUser,
        ...(typeof updatedFromServer === 'object' ? updatedFromServer : {}),
        ...(needsNic ? { nic: cleanedNic } : {}),
        stream: selectedStream,
        medium: selectedMedium,
      };

      localStorage.setItem('sasnaka_user', JSON.stringify(mergedUser));
      dispatch(setUser({ user: mergedUser, fromServer: true }));
      markStreamConfirmed(mergedUser, token);
      window.dispatchEvent(new Event('sasnaka_user_updated'));
      window.dispatchEvent(new Event('sasnaka_dashboard_invalidate'));

      setIsOpen(false);
      if (location.pathname === '/login' || location.pathname === '/register') {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Onboarding update error:', err);
      setError(err?.message || 'Could not save your details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSwitchAccount = async () => {
    setPendingStreamSelection(false);
    try {
      await api.logout();
    } catch {
      localStorage.removeItem('sasnaka_token');
      localStorage.removeItem('sasnaka_user');
    }
    setIsOpen(false);
    navigate('/login', { replace: true });
  };

  const selectedStreamMeta = STREAM_OPTIONS.find((opt) => opt.value === selectedStream);

  return (
    <div
      className="fixed inset-0 z-[120] bg-brand-ink/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stream-onboarding-title"
    >
      <div className="w-full max-w-md bg-white rounded-2xl sm:rounded-[26px] border border-[#C3C6D7] shadow-modal p-5 sm:p-7 text-left animate-modal-in my-auto">
        {/* Header */}
        <div className="flex items-start gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-sky-2 bg-sky-2/10 px-2.5 py-0.5 rounded-full mb-1.5">
              Required Step
            </span>
            <h2
              id="stream-onboarding-title"
              className="font-heading text-xl sm:text-2xl font-extrabold text-brand-ink tracking-tight leading-tight"
            >
              Welcome, {firstName}! Complete your profile
            </h2>
            <p className="text-xs sm:text-[13px] text-brand-slate mt-1 leading-relaxed">
              Enter your NIC number, subject stream, and study medium to unlock the right past papers, quizzes, and rankings.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-error text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NIC Number */}
          <div>
            <label
              htmlFor="onboarding-nic"
              className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
            >
              NIC Number <span className="text-error">*</span>
            </label>
            <div className="relative">
              <IdCard
                className="w-4 h-4 text-brand-slate pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="onboarding-nic"
                name="nic"
                type="text"
                value={hasRealNicOnRecord ? normalizeNic(cachedUser.nic) : nic}
                onChange={(e) => {
                  setNic(e.target.value.replace(/\s+/g, '').toUpperCase());
                  if (error) setError('');
                }}
                disabled={hasRealNicOnRecord}
                required={needsNic}
                maxLength={12}
                autoComplete="off"
                placeholder="e.g. 200512345678 or 991234567V"
                className="w-full pl-10 pr-3.5 sm:pr-4 py-2.5 rounded-xl border border-[#C3C6D7] hover:border-slate-400 text-base sm:text-sm font-medium text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 disabled:bg-slate-50 disabled:text-brand-slate disabled:cursor-not-allowed"
              />
            </div>
            <p className="text-[11px] text-brand-slate/80 mt-1">
              {hasRealNicOnRecord
                ? 'Your NIC is already linked to this account.'
                : 'Enter your 12-digit new NIC or 9 digits followed by V / X.'}
            </p>
          </div>

          {/* A/L Subject Stream Dropdown */}
          <div>
            <label
              htmlFor="onboarding-stream"
              className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
            >
              A/L Subject Stream <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select
                id="onboarding-stream"
                name="stream"
                value={selectedStream}
                onChange={(e) => {
                  setSelectedStream(e.target.value);
                  if (error) setError('');
                }}
                required
                className="w-full appearance-none px-3.5 sm:px-4 py-2.5 pr-10 rounded-xl border border-[#C3C6D7] hover:border-slate-400 text-base sm:text-sm font-medium text-brand-ink bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 cursor-pointer"
              >
                <option value="" disabled>
                  Select your A/L stream...
                </option>
                {STREAM_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-brand-slate pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
            {selectedStreamMeta && (
              <p className="text-[11.5px] font-medium text-sky-2 mt-1.5">
                Subjects: {selectedStreamMeta.subjects}
              </p>
            )}
          </div>

          {/* Study Medium Dropdown */}
          <div>
            <label
              htmlFor="onboarding-medium"
              className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
            >
              Study Medium
            </label>
            <div className="relative">
              <select
                id="onboarding-medium"
                name="medium"
                value={selectedMedium}
                onChange={(e) => setSelectedMedium(e.target.value)}
                className="w-full appearance-none px-3.5 sm:px-4 py-2.5 pr-10 rounded-xl border border-[#C3C6D7] hover:border-slate-400 text-base sm:text-sm font-medium text-brand-ink bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 cursor-pointer"
              >
                {MEDIUM_OPTIONS.map((med) => (
                  <option key={med.value} value={med.value}>
                    {med.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-brand-slate pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="submit"
              disabled={!selectedStream || (needsNic && !nic.trim()) || submitting}
              className="w-full min-h-[46px] py-3 px-5 rounded-full bg-brand-ink hover:bg-brand-navy text-white font-bold text-sm flex items-center justify-center gap-2 shadow-pill-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? (
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <span>Submit &amp; Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSwitchAccount}
              disabled={submitting}
              className="self-center inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate hover:text-error transition-colors py-1 cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Use a different account</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
