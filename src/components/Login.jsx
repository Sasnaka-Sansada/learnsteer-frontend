import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer_2 from './Footer_2';
import logo from '../assets/learnsteer-mark.png';

const Login = () => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Route Guard: bounce to dashboard if token exists
  useEffect(() => {
    api.wakeup();
    if (localStorage.getItem('sasnaka_token')) {
      navigate('/dashboard');
    }
  }, [navigate]);

  // Google GIS initialization
  useEffect(() => {
    const googleClientId =
      import.meta.env.VITE_GOOGLE_CLIENT_ID ||
      '1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com';

    const handleGoogleResponse = async (response) => {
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
    };

    const renderGoogleBtn = () => {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: handleGoogleResponse,
          auto_select: false,
        });

        const container = document.getElementById('googleButtonDiv');
        if (container) {
          container.innerHTML = '';
          window.google.accounts.id.renderButton(container, {
            theme: 'outline',
            size: 'large',
            width: Math.min(container.offsetWidth || 360, 400),
            text: 'signin_with',
            shape: 'pill',
          });
        }
      }
    };

    renderGoogleBtn();
    const timer = setTimeout(renderGoogleBtn, 600);
    return () => clearTimeout(timer);
  }, [navigate]);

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
    const googleClientId =
      import.meta.env.VITE_GOOGLE_CLIENT_ID ||
      '1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com';

    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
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
        },
      });

      window.google.accounts.id.prompt();
    } else {
      setError('Google Sign-In SDK is loading. Please refresh or try again in a moment.');
    }
  };

  return (
    <div className="min-h-screen bg-page flex flex-col justify-between font-sans selection:bg-sky-1/20 selection:text-brand-ink">

      <main className="flex-1 flex items-center justify-center px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="w-full max-w-[460px] bg-white rounded-2xl sm:rounded-[26px] shadow-modal border border-[#E3E8EF] p-5 sm:p-9 md:p-10 transition-all duration-300 animate-modal-in">
          {/* Brand Logo Header */}
          <div className="flex justify-center mb-5 sm:mb-6">
            <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <img
                src={logo}
                alt="Learn-Steer logo"
                className="w-11 h-11 object-contain flex-shrink-0 drop-shadow-sm"
              />
              <div className="flex flex-col leading-tight text-left">
                <span className="text-[20px] font-extrabold tracking-[-0.4px] text-brand-ink flex items-center gap-1.5">
                  Learn-Steer
                  <span className="inline-flex h-[18px] items-center px-1.5 rounded-[5px] bg-gradient-to-br from-sky-1 to-sky-2 text-white text-[10px] font-bold shadow-xs">
                    2.0
                  </span>
                </span>
                <span className="text-[11px] font-semibold text-brand-slate">
                  by Sasnaka Sansada
                </span>
              </div>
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

          {/* Google Login Container */}
          <div className="flex justify-center mb-5 sm:mb-6">
            <div id="googleButtonDiv" className="w-full max-w-full min-w-0 flex justify-center min-h-[44px]">
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border border-[#C3C6D7] rounded-full hover:bg-[#EEF1F5] font-semibold text-brand-ink text-sm transition-all hover:border-slate-300 shadow-xs cursor-pointer active:scale-[0.99]"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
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
                <span>Continue with Google</span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-5 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2E8F0]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-brand-slate font-medium">or continue with</span>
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

    </div>
  );
};

export default Login;
