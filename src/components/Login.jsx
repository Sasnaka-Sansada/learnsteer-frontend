import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { GOOGLE_CLIENT_ID } from '../config/env';
import { isTokenValid } from '../utils/auth';
import {
  shouldPromptStreamSelection,
  setPendingStreamSelection,
  hasPendingStreamSelection,
} from '../utils/streamOnboarding';
import { Eye, EyeOff, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';

const Login = ({ initialMode = 'login' }) => {
  const [searchParams] = useSearchParams();
  const urlToken = searchParams.get('token') || '';

  const [authMode, setAuthMode] = useState(() => (urlToken ? 'reset' : initialMode));
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot / Reset Password state
  const [resetEmail, setResetEmail] = useState('');
  const [cooldownSec, setCooldownSec] = useState(0);
  const [resetToken, setResetToken] = useState(urlToken);
  const [tokenStatus, setTokenStatus] = useState(urlToken ? 'verifying' : 'idle'); // 'idle' | 'verifying' | 'valid' | 'invalid'
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const navigate = useNavigate();

  // Route Guard: bounce to dashboard if token exists (unless verifying/resetting
  // password via email link, or the stream/medium pop-up is still pending)
  useEffect(() => {
    if (isTokenValid(localStorage.getItem('sasnaka_token')) && !urlToken && initialMode === 'login' && !hasPendingStreamSelection()) {
      navigate('/dashboard');
    }
  }, [navigate, urlToken, initialMode]);

  // Sync mode if route changes between /login, /forgot-password, /reset-password
  useEffect(() => {
    if (urlToken) {
      setResetToken(urlToken);
      setAuthMode('reset');
    } else {
      setAuthMode(initialMode);
    }
  }, [initialMode, urlToken]);

  // Verify reset token automatically when arriving from email link (?token=...)
  useEffect(() => {
    if (!urlToken) return;
    let cancelled = false;
    setTokenStatus('verifying');
    setError('');

    api.verifyResetToken(urlToken)
      .then((res) => {
        if (cancelled) return;
        if (res?.valid === false) {
          setTokenStatus('invalid');
          setError('This password reset link is invalid or has expired.');
        } else {
          setTokenStatus('valid');
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setTokenStatus('invalid');
        setError(err?.message || 'This password reset link is invalid or has expired.');
      });

    return () => {
      cancelled = true;
    };
  }, [urlToken]);

  // 60-second resend cooldown timer (matches backend rate limit)
  useEffect(() => {
    if (cooldownSec <= 0) return undefined;
    const id = setTimeout(() => setCooldownSec((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldownSec]);

  // Move focus to the new screen's heading when the mode changes (keyboard and screen reader users)
  const headingRef = useRef(null);
  const previousMode = useRef(authMode);
  useEffect(() => {
    if (previousMode.current === authMode) return;
    previousMode.current = authMode;
    headingRef.current?.focus();
  }, [authMode]);

  // The reset link carries a secret token: do not send it as a Referer while the reset screen is shown
  useEffect(() => {
    if (!urlToken && authMode !== 'reset') return undefined;
    const meta = document.createElement('meta');
    meta.name = 'referrer';
    meta.content = 'no-referrer';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [urlToken, authMode]);

  const handleGoogleResponse = useCallback(async (response) => {
    try {
      setLoading(true);
      setError('');
      const data = await api.googleLogin(response.credential);
      const token = data.token || data.access_token;
      if (!token) throw new Error('No authentication token received from server');
      localStorage.setItem('sasnaka_token', token);
      let user = data.user || data.data?.user || (data.data && typeof data.data === 'object' && data.data.email ? data.data : null);
      if (!user) {
        try {
          user = await api.getMe({ force: true });
        } catch {
          // proceed with token payload if getMe fails
        }
      }
      if (user) {
        const resolvedPicture =
          user.picture ||
          user.profile_picture ||
          user.avatar ||
          user.avatar_url ||
          user.profile_image ||
          user.photo_url ||
          '';
        localStorage.setItem('sasnaka_user', JSON.stringify({ ...user, picture: resolvedPicture }));
        window.dispatchEvent(new Event('sasnaka_user_updated'));
      }
      if (shouldPromptStreamSelection(data, user, token)) {
        setPendingStreamSelection(true);
        return;
      }
      setPendingStreamSelection(false);
      navigate('/dashboard');
    } catch (err) {
      console.error('Google Login Error:', err);
      setError(err.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Google GIS initialization (waits reliably for async GIS script load)
  useEffect(() => {
    // The Google button only exists on the sign-in screen, so draw it again each time that screen shows
    if (authMode !== 'login') return undefined;

    let attempts = 0;
    const maxAttempts = 20;

    const renderGoogleBtn = () => {
      if (!window.google?.accounts?.id) return false;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
        auto_select: false,
      });

      const container = document.getElementById('googleIframeContainer');
      if (container) {
        container.innerHTML = '';
        window.google.accounts.id.renderButton(container, {
          theme: 'outline',
          size: 'large',
          width: Math.min(container.offsetWidth || 380, 400),
          text: 'continue_with',
          shape: 'pill',
        });
      }
      return true;
    };

    if (renderGoogleBtn()) return undefined;

    const intervalId = setInterval(() => {
      attempts += 1;
      if (renderGoogleBtn() || attempts >= maxAttempts) {
        clearInterval(intervalId);
      }
    }, 300);

    return () => clearInterval(intervalId);
  }, [handleGoogleResponse, authMode]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await api.login(emailOrPhone, password);
      const token = data.access_token || data.token;

      if (!token) throw new Error('No token received from server');

      localStorage.setItem('sasnaka_token', token);
      const user = data.user || data.data?.user || (data.data && typeof data.data === 'object' && data.data.email ? data.data : null);
      if (user) {
        const resolvedPicture =
          user.picture ||
          user.profile_picture ||
          user.avatar ||
          user.avatar_url ||
          user.profile_image ||
          user.photo_url ||
          '';
        localStorage.setItem('sasnaka_user', JSON.stringify({ ...user, picture: resolvedPicture }));
        window.dispatchEvent(new Event('sasnaka_user_updated'));
      }
      navigate('/dashboard');
    } catch (err) {
      console.error('Login Error:', err);
      setError(err.message || 'Invalid email/phone or password');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });

      window.google.accounts.id.prompt();
    } else {
      setError('Google Sign-In SDK is loading. Please refresh or try again in a moment.');
    }
  };

  const openForgotMode = () => {
    setError('');
    setSuccessMsg('');
    if (!resetEmail && emailOrPhone.includes('@')) {
      setResetEmail(emailOrPhone.trim());
    }
    setAuthMode('forgot');
  };

  const backToLogin = () => {
    setError('');
    setAuthMode('login');
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    const email = resetEmail.trim();
    if (!email) {
      setError('Please enter your registered email address.');
      return;
    }
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const res = await api.forgotPassword(email);
      setSuccessMsg(
        res?.message ||
          'If an account with that email exists, a 15-minute password reset link has been sent.'
      );
      setCooldownSec(60);
    } catch (err) {
      setError(err?.message || 'Failed to send password reset email.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    const token = resetToken.trim();
    if (!token) {
      setError('Please enter the password reset token from your email.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const verifyRes = await api.verifyResetToken(token);
      if (verifyRes?.valid === false) {
        throw new Error('This reset token is invalid or has expired.');
      }
      const res = await api.resetPassword(token, newPassword);
      setSuccessMsg(
        res?.message ||
          'Password has been reset successfully. You can now log in with your new password.'
      );
      setNewPassword('');
      setConfirmPassword('');
      setResetToken('');
      setTokenStatus('idle');
      setAuthMode('login');
      // Leave the ?token=... address so a reload does not show "invalid link"
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err?.message || 'Could not reset password. Please request a new reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ls-public min-h-screen bg-page flex flex-col justify-between font-sans selection:bg-sky-1/20 selection:text-brand-ink">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="w-full max-w-[460px] bg-white rounded-2xl sm:rounded-[26px] shadow-modal border border-[#E3E8EF] p-5 sm:p-9 md:p-10 transition-all duration-300 animate-modal-in">
          {/* Back to Landing Page */}
          <div className="mb-5 sm:mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-slate hover:text-sky-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight focus:outline-none"
            >
              {authMode === 'forgot'
                ? 'Forgot Password'
                : authMode === 'reset'
                ? 'Set New Password'
                : 'Welcome Back'}
            </h1>
            <p className="text-brand-slate text-xs sm:text-sm mt-1.5 font-normal">
              {authMode === 'forgot'
                ? 'Enter your registered email and we will send a 15-minute reset link.'
                : authMode === 'reset'
                ? 'Choose a new password (at least 6 characters).'
                : 'Sign in to continue your mock exams and progress tracking.'}
            </p>
          </div>

          {/* Modern Google Login Button */}
          <div className={`relative mb-5 sm:mb-6 ${authMode === 'login' ? '' : 'hidden'}`}>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="relative w-full flex items-center justify-center gap-3 min-h-[48px] py-3 px-5 rounded-full border border-slate-200/90 bg-white hover:bg-slate-50/80 hover:border-slate-300 active:bg-slate-100 font-bold text-brand-ink text-sm transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] cursor-pointer group"
            >
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              <span className="font-bold text-brand-ink tracking-tight text-[14.5px]">
                Continue with Google
              </span>
            </button>

            {/* Invisible Google GIS Overlay: forwards native click safely to GIS */}
            <div
              id="googleIframeContainer"
              className="absolute inset-0 w-full h-full opacity-0 overflow-hidden cursor-pointer z-10 pointer-events-auto flex items-center justify-center [&>div]:!w-full [&>div]:!h-full [&>div>iframe]:!w-full [&>div>iframe]:!h-full [&>div>iframe]:!scale-125"
              aria-hidden="true"
            />
          </div>

          {/* Divider */}
          <div className={`relative my-5 sm:my-6 ${authMode === 'login' ? '' : 'hidden'}`}>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E3E8EF]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-brand-slate/80 font-bold uppercase tracking-wider text-[11px]">
                or sign in with email
              </span>
            </div>
          </div>

          {/* Success Banner */}
          {successMsg && (
            <div role="status" className="bg-emerald-50 text-emerald-800 p-3.5 text-xs rounded-xl mb-5 border border-emerald-200 flex items-center justify-between font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setSuccessMsg('')}
                className="text-emerald-600 hover:text-emerald-800 font-bold ml-2 p-1 cursor-pointer"
                aria-label="Dismiss message"
              >
                ✕
              </button>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div role="alert" className="bg-red-50 text-error p-3.5 text-xs rounded-xl mb-5 border border-red-200 flex items-center justify-between font-semibold animate-pulse">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-error flex-shrink-0" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => setError('')}
                className="text-red-400 hover:text-red-600 font-bold ml-2 p-1 cursor-pointer"
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          )}

          {/* Forgot Password Form */}
          {authMode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label htmlFor="forgot-email" className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-slate/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="forgot-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#C3C6D7] text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 hover:border-slate-400"
                    placeholder="kasun@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!resetEmail.trim() || loading || cooldownSec > 0}
                className="w-full bg-brand-ink hover:bg-brand-navy text-white min-h-[48px] py-3.5 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                ) : cooldownSec > 0 ? (
                  <span>Resend available in {cooldownSec}s</span>
                ) : (
                  <>
                    <span>Send Reset Link</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-start pt-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={backToLogin}
                  className="inline-flex items-center gap-1.5 text-brand-slate hover:text-sky-2 transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Sign In</span>
                </button>
              </div>
            </form>
          )}

          {/* Reset Password Form (only via email link ?token=...) */}
          {authMode === 'reset' && (
            tokenStatus === 'verifying' ? (
              <div className="py-10 flex flex-col items-center gap-3 text-center">
                <div className="w-8 h-8 border-3 border-sky-2 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-semibold text-brand-slate">Verifying reset link...</p>
              </div>
            ) : (!urlToken || tokenStatus === 'invalid') ? (
              <div className="space-y-4 text-center py-2">
                <p className="text-xs sm:text-sm text-brand-slate">
                  {!urlToken
                    ? 'Please use the password reset link sent to your email address.'
                    : 'Reset links expire after 15 minutes and can only be used once.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setTokenStatus('idle');
                    setAuthMode('forgot');
                  }}
                  className="w-full bg-brand-ink hover:bg-brand-navy text-white min-h-[46px] py-3 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-pill-sm transition-all cursor-pointer"
                >
                  <span>Request a New Reset Link</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={backToLogin}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate hover:text-sky-2 transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Sign In</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">

                <div>
                  <label htmlFor="reset-new-password" className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="reset-new-password"
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      minLength={6}
                      className="w-full px-3.5 sm:px-4 py-2.5 pr-11 rounded-xl border border-[#C3C6D7] text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 hover:border-slate-400"
                      placeholder="At least 6 characters"
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-brand-slate hover:text-brand-ink cursor-pointer"
                      aria-label="Toggle new password visibility"
                    >
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="reset-confirm-password" className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    id="reset-confirm-password"
                    type={showNewPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    minLength={6}
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-[#C3C6D7] text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 hover:border-slate-400"
                    placeholder="Re-enter new password"
                    autoComplete="new-password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !newPassword || !confirmPassword || !resetToken.trim()}
                  className="w-full bg-brand-ink hover:bg-brand-navy text-white min-h-[48px] py-3.5 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
                >
                  {loading ? (
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Reset Password</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between pt-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={backToLogin}
                    className="inline-flex items-center gap-1.5 text-brand-slate hover:text-sky-2 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Back to Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setAuthMode('forgot');
                    }}
                    className="text-sky-2 hover:text-sky-deep transition-colors cursor-pointer"
                  >
                    Request new link
                  </button>
                </div>
              </form>
            )
          )}

          {/* Main Form */}
          {authMode === 'login' && (
          <form onSubmit={handleLogin} autoComplete="off" className="space-y-4 sm:space-y-4.5">
            <div>
              <label htmlFor="login-identifier" className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                Email Address or Phone
              </label>
              <input
                id="login-identifier"
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border border-[#C3C6D7] text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 hover:border-slate-400"
                placeholder="Enter email or phone number"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-xs font-bold uppercase tracking-wider text-brand-slate">
                  Password
                </label>
                <button
                  type="button"
                  onClick={openForgotMode}
                  className="text-xs font-bold text-sky-2 hover:text-sky-deep transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 sm:px-4 py-2.5 pr-11 rounded-xl border border-[#C3C6D7] text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 hover:border-slate-400"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-brand-slate hover:text-brand-ink active:scale-95 transition-transform cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!emailOrPhone || !password || loading}
              className="w-full bg-brand-ink hover:bg-brand-navy active:bg-brand-ink text-white min-h-[48px] py-3.5 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer group mt-2"
            >
              {loading ? (
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <span>Sign In to Learn-Steer</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 duration-200" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E2E8F0]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-brand-slate font-medium">New to Learn-Steer?</span>
              </div>
            </div>

            {/* Register Option Button */}
            <Link
              to="/register"
              id="register-login-link"
              className="w-full flex items-center justify-center min-h-[44px] py-2.5 sm:py-3 rounded-full text-sm font-bold text-brand-ink border border-[#C3C6D7] bg-white hover:bg-[#EEF1F5] hover:border-slate-300 transition-all duration-300 shadow-xs"
            >
              Create Free Account
            </Link>
          </form>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Login;
