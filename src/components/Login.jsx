import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // --- THE TRAFFIC COP (Route Guard) ---
    useEffect(() => {
        // Fire the wakeup ping in the background
        api.wakeup();

        // If the user already has a token, instantly bounce them to the dashboard
        if (localStorage.getItem('sasnaka_token')) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const data = await api.login(email, password);
            const token = data.access_token || data.token;

            if (!token) throw new Error("No token received from server");

            localStorage.setItem('sasnaka_token', token);
            navigate('/dashboard');
        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || 'Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-xl shadow-lg w-96 border border-slate-100"
                autoComplete="off"
            >
                <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">SME Quiz Platform</h2>

                {error && (
                    <div className="bg-red-50 text-red-500 p-3 text-sm rounded-lg mb-4 border border-red-100">
                        {error}
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                        placeholder="Enter your email"
                        autoComplete="new-password"
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                        placeholder="Enter your password"
                        autoComplete="new-password"
                    />
                </div>

                {/* PRIMARY: LOGIN BUTTON */}
                <button
                    type="submit"
                    disabled={!email || !password}
                    className="w-full bg-sky-600 text-white py-2 rounded-lg font-bold hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    Login
                </button>

                {/* SECONDARY: REGISTER BUTTON */}
                <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfV0DfAa1u-NV3XMFPTOYjC-ILvABJRgKS2L9z3MWWRsh9FXQ/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-3 block text-center bg-slate-100 text-slate-600 py-2 rounded-lg font-bold hover:bg-slate-200 transition-all border border-slate-200"
                >
                    Register
                </a>
            </form>
        </div>
    );
};

export default Login;