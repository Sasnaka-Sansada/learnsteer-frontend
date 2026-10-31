import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [emailOrPhone, setEmailOrPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // --- THE TRAFFIC COP (Route Guard) ---
    useEffect(() => {
        // Fire the wakeup ping in the background
        api.wakeup();

        // If the user already has a token, instantly bounce them to the dashboard
        if (localStorage.getItem('sasnaka_token')) {
            navigate('/dash');
        }
    }, [navigate]);

    // Initialize Google GIS on mount and render official account-chooser button
    useEffect(() => {
        const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com";

        const handleGoogleResponse = async (response) => {
            try {
                setLoading(true);
                setError('');
                const data = await api.googleLogin(response.credential);
                const token = data.token || data.access_token;
                if (!token) throw new Error("No authentication token received from server");
                localStorage.setItem('sasnaka_token', token);
                if (data.user) {
                    localStorage.setItem('sasnaka_user', JSON.stringify(data.user));
                }
                navigate('/dash');
            } catch (err) {
                console.error("Google Login Error:", err);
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
                    auto_select: false
                });

                const container = document.getElementById("googleButtonDiv");
                if (container) {
                    container.innerHTML = '';
                    window.google.accounts.id.renderButton(container, {
                        theme: "outline",
                        size: "large",
                        width: Math.min(container.offsetWidth,400),
                        text: "signin_with",
                        shape: "pill"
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

            if (!token) throw new Error("No token received from server");

            localStorage.setItem('sasnaka_token', token);
            if (data.user) {
                localStorage.setItem('sasnaka_user', JSON.stringify(data.user));
            }
            navigate('/dash');
        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || 'Invalid email/phone or password');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "1024151991715-88jsidl68p1u2qbam53m0df5nhpul6k9.apps.googleusercontent.com";

        if (window.google?.accounts?.id) {
            window.google.accounts.id.initialize({
                client_id: googleClientId,
                callback: async (response) => {
                    try {
                        setLoading(true);
                        setError('');
                        const data = await api.googleLogin(response.credential);
                        const token = data.token || data.access_token;
                        if (!token) throw new Error("No authentication token received from server");
                        localStorage.setItem('sasnaka_token', token);
                        if (data.user) {
                            localStorage.setItem('sasnaka_user', JSON.stringify(data.user));
                        }
                        navigate('/dash');
                    } catch (err) {
                        console.error("Google Login Error:", err);
                        setError(err.message || 'Google authentication failed');
                    } finally {
                        setLoading(false);
                    }
                }
            });

            // Prompt Google Sign-In overlay
            window.google.accounts.id.prompt();
        } else {
            setError('Google Sign-In SDK is loading. Please refresh or try again in a moment.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-page p-4 font-sans">
           <div className="bg-white p-8 sm:p-10 rounded-[26px] shadow-modal w-full max-w-md border border-[#E3E8EF] transition-all duration-300">
                {/* Brand / Logo Icon */}
                <div className="flex justify-center mb-6">
                    <img src="logo.png" alt="sslogo" className="h-20 w-auto object-contain" />
                </div>

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Sign in to LearnSteer Platform</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back! Please sign in to continue</p>
                </div>

                {/* Social Login Buttons */}
                <div className="flex justify-center mb-6">
                    <div id="googleButtonDiv" className=" w-full max-w-full min-w-0 flex justify-center min-h-[44px]">
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 font-medium text-slate-700 text-sm transition-all hover:border-slate-300 shadow-sm cursor-pointer "
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                            </svg>
                            <span>Google</span>
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-1 border-t border-slate-200"></div>
                    <span className="px-4 text-xs font-medium text-slate-400">or</span>
                    <div className="flex-1 border-t border-slate-200"></div>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-3.5 text-xs rounded-xl mb-5 border border-red-100 flex items-center justify-between">
                        <span>{error}</span>
                        <button type="button" onClick={() => setError('')} className="text-red-400 hover:text-red-600 font-bold ml-2">
                            ✕
                        </button>
                    </div>
                )}

                {/* Main Form */}
                <form onSubmit={handleLogin} autoComplete="off">
                    <div className="mb-4">
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                            Email address or phone number
                        </label>
                        <input
                            type="text"
                            value={emailOrPhone}
                            onChange={(e) => setEmailOrPhone(e.target.value)}
                            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all text-sm bg-white"
                            placeholder="Enter email or phone number"
                            autoComplete="off"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-slate-800 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent transition-all text-sm bg-white pr-11"
                                placeholder="Enter password"
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={!emailOrPhone || !password || loading}
                        className="w-full bg-[#2B3037] hover:bg-[#1E2328] active:bg-[#15181C] text-white py-3.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        {loading ? (
                            <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                        ) : (
                            <>
                                <span>Continue</span>
                                <svg className="w-2.5 h-2.5 fill-current ml-0.5" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </>
                        )}
                    </button>

                    {/* Register Option */}
                    <div className="mt-6 text-center">
                        <span className="text-xs text-slate-500">Don't have an account? </span>
                        <Link
                            to="/register"
                            id="register-login-link"
                            className="text-xs font-semibold text-slate-800 hover:underline"
                        >
                            Register
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
