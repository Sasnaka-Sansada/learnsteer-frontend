import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { GOOGLE_CLIENT_ID } from '../config/env';
import { Eye, EyeOff, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';
import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';

const Login = () => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const navigate = useNavigate();

  // Route Guard: bounce to dashboard if token exists
  useEffect(() => {
    if (localStorage.getItem('sasnaka_token')) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleGoogleResponse = useCallback(async (response) => {
    try {
      setLoading(true);
      setError('');
      const data = await api.googleLogin(response.credential);
      const token = data.token || data.access_token;
      if (!token) throw new Error('No authentication token received from server');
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
      console.error('Google Login Error:', err);
      setError(err.message || 'Google authentication failed');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Google GIS initialization with same-page FedCM account chooser & One Tap
  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 20;

    const renderGoogleBtn = () => {
      if (!window.google?.accounts?.id) return false;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
        auto_select: false,
        ux_mode: 'popup',
        use_fedcm_for_button: true,
        use_fedcm_for_prompt: true,
        itp_support: true,
      });

      const container = document.getElementById('googleIframeContainer');
      if (container) {
        container.innerHTML = '';
        const btnWidth = Math.max(240, Math.min(container.offsetWidth || 380, 400));
        window.google.accounts.id.renderButton(container, {
          theme: 'outline',
          size: 'large',
          width: btnWidth,
          text: 'continue_with',
          shape: 'pill',
          logo_alignment: 'left',
        });
      }

      // Show Google One Tap on the same page for signed-in Google users
      window.google.accounts.id.prompt();
      setGoogleReady(true);
      return true;
    };

    if (renderGoogleBtn()) return undefined;

    const intervalId = setInterval(() => {
      attempts += 1;
      if (renderGoogleBtn()) {
        clearInterval(intervalId);
      } else if (attempts >= maxAttempts) {
        clearInterval(intervalId);
      }
    }, 300);

    return () => {
      clearInterval(intervalId);
      window.google?.accounts?.id?.cancel?.();
    };
  }, [handleGoogleResponse]);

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

  const handleGoogleLogin = () => {
    setError('');
    if (window.google?.accounts?.id) {
      window.google.accounts.id.prompt();
    } else {
      setError('Google Sign-In SDK is loading. Please refresh or try again in a moment.');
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
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight">
              Welcome Back
            </h1>
            <p className="text-brand-slate text-xs sm:text-sm mt-1.5 font-normal">
              Sign in to continue your mock exams and progress tracking.
            </p>
          </div>

          {/* Same-page Google Sign-In (FedCM button + One Tap) */}
          <div className="relative mb-5 sm:mb-6 min-h-[44px]">
            <div
              id="googleIframeContainer"
              className="w-full min-h-[44px] flex items-center justify-center"
            />
            {!googleReady && (
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="absolute inset-0 w-full flex items-center justify-center gap-3 min-h-[44px] py-2.5 px-5 rounded-full border border-slate-200/90 bg-white hover:bg-slate-50/80 font-bold text-brand-ink text-sm transition-all duration-200 shadow-xs cursor-pointer"
              >
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-slate-300 border-t-sky-2" />
                <span className="font-bold text-brand-ink tracking-tight text-[14px]">
                  Loading Google Sign-In...
                </span>
              </button>
            )}
          </div>

          {/* Divider */}
          <div className="relative my-5 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E3E8EF]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-brand-slate/80 font-bold uppercase tracking-wider text-[11px]">
                or sign in with email
              </span>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 text-error p-3.5 text-xs rounded-xl mb-5 border border-red-200 flex items-center justify-between font-semibold animate-pulse">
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

          {/* Main Form */}
          <form onSubmit={handleLogin} autoComplete="off" className="space-y-4 sm:space-y-4.5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                Email Address or Phone
              </label>
              <input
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
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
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
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Login;
