import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen,
  BarChart3,
  AlertCircle,
} from 'lucide-react';
import SiteHeader from '../components/layout/SiteHeader';
import studentsImg from '../assets/images/students-register.webp';
import SiteFooter from '../components/layout/SiteFooter';
import { api } from '../services/api';

const UserRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    nic: '',
    stream: 'Physical Science',
    medium: 'Sinhala',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Must be at least 6 characters long';
    if (!agreedToTerms) newErrors.terms = 'You must agree to the terms';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsLoading(true);

    try {
      const res = await api.register(formData);

      // Auto-login: If token exists in response or stored by api.register
      const token = res?.token || res?.access_token || localStorage.getItem('sasnaka_token');
      if (token) {
        navigate('/dash');
        return;
      }

      // Auto-login fallback
      try {
        const loginRes = await api.login(formData.email, formData.password);
        const loginToken = loginRes?.token || loginRes?.access_token;
        if (loginToken) {
          localStorage.setItem('sasnaka_token', loginToken);
          navigate('/dash');
          return;
        }
      } catch (loginErr) {
        console.warn('Auto-login post registration notice:', loginErr);
      }

      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
      setServerError(err.message || 'Registration failed. Please check details or try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <BookOpen size={20} />,
      title: 'Free forever',
      description: 'No hidden fees. Quality education accessible to every Sri Lankan student.',
      color: '#009FDF',
      bg: '#E0F5FF',
    },
    {
      icon: <TrendingUp size={20} />,
      title: 'Expert Content',
      description: 'Materials curated by top university students and experienced lecturers.',
      color: '#0C7A43',
      bg: '#E7F7EE',
    },
    {
      icon: <BarChart3 size={20} />,
      title: 'Z-Score Track',
      description: 'Real-time Z-score predictions based on your performance metrics.',
      color: '#1E78C8',
      bg: '#EEF4FF',
    },
    {
      icon: <Award size={20} />,
      title: 'Island Ranking',
      description: 'Compete with peers across the island and climb the rankings.',
      color: '#B05E12',
      bg: '#FFF4E5',
    },
  ];

  return (
    <div className="ls-public min-h-screen bg-page flex flex-col justify-between font-sans selection:bg-sky-1/20 selection:text-brand-ink">
      <SiteHeader sticky={false} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-14 items-start">
          {/* ===== LEFT SIDE — Branding & Features (Top on mobile, Left on desktop) ===== */}
          <div className="w-full lg:w-[45%] xl:w-[42%] animate-modal-in order-1 lg:order-1">
            {/* Heading */}
            <div className="mb-5 sm:mb-8 text-center lg:text-left">
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-brand-ink tracking-tight leading-tight">
                Join <span className="text-sky-2">Learn-Steer</span>
              </h1>
              <p className="mt-2 sm:mt-3.5 text-brand-slate text-xs sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                Your free A/L learning platform. Practice past papers, track your progress, and prepare for your exams with confidence.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border border-[#E3E8EF] shadow-xs sm:shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 transform hover:-translate-y-0.5 cursor-default flex items-start sm:block gap-3.5 sm:gap-0"
                  style={{ borderLeftColor: feature.color, borderLeftWidth: '4px' }}
                >
                  <div
                    className="flex h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-xl sm:mb-3 transition-transform duration-300 group-hover:scale-110 shadow-xs"
                    style={{ backgroundColor: feature.bg, color: feature.color }}
                  >
                    {feature.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-brand-ink text-sm sm:text-base">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-brand-slate mt-1 sm:mt-1.5 leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Illustration Card */}
            <div className="relative rounded-[22px] overflow-hidden shadow-lg border border-[#E3E8EF] hidden sm:block group">
              <img
                src={studentsImg}
                alt="Students collaborating together"
                loading="lazy"
                decoding="async"
                className="w-full h-44 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <p className="text-white text-xs sm:text-sm font-medium italic">
                  "Steering your way to university success."
                </p>
                <p className="text-white/70 text-[11px] sm:text-xs mt-0.5">Sasnaka Sansada</p>
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE — Registration Form Card (Under branding on mobile, Right on desktop) ===== */}
          <div className="w-full lg:w-[55%] xl:w-[58%] flex justify-center lg:justify-end order-2 lg:order-2">
            <div className="w-full max-w-[540px] bg-white rounded-2xl sm:rounded-[26px] shadow-sm sm:shadow-modal border border-[#E3E8EF] p-5 sm:p-7 md:p-8 lg:p-10 transition-all duration-300 animate-modal-in">
              <div className="mb-5 sm:mb-7">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-brand-ink tracking-tight">
                  Create Account
                </h2>
                <p className="text-brand-slate text-xs sm:text-sm mt-1">
                  Create your free student account to get started.
                </p>
              </div>

              {serverError && (
                <div className="mb-4 sm:mb-5 p-3 sm:p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 sm:gap-3 text-error text-xs font-semibold animate-pulse">
                  <AlertCircle className="w-4 h-4 text-error flex-shrink-0" />
                  <span className="flex-1">{serverError}</span>
                  <button
                    type="button"
                    onClick={() => setServerError('')}
                    className="text-red-400 hover:text-red-600 font-bold ml-1 cursor-pointer p-1"
                    aria-label="Dismiss error"
                  >
                    ✕
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3.5 sm:space-y-4 md:space-y-5">
                {/* First & Last Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="register-first-name"
                      className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="register-first-name"
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Kasun"
                      className={`w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 ${
                        errors.firstName
                          ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
                          : 'border-[#C3C6D7] hover:border-slate-400'
                      }`}
                      autoComplete="new-password"
                    />
                    {errors.firstName && (
                      <p className="text-error text-xs mt-1 font-medium">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="register-last-name"
                      className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id="register-last-name"
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Perera"
                      className={`w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 ${
                        errors.lastName
                          ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
                          : 'border-[#C3C6D7] hover:border-slate-400'
                      }`}
                      autoComplete="new-password"
                    />
                    {errors.lastName && (
                      <p className="text-error text-xs mt-1 font-medium">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="register-email"
                    className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="kasun.perera@example.com"
                    className={`w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-[#C3C6D7] hover:border-slate-400'
                    }`}
                    autoComplete="new-password"
                  />
                  {errors.email && (
                    <p className="text-error text-xs mt-1 font-medium">{errors.email}</p>
                  )}
                </div>

                {/* Phone / WhatsApp Number */}
                <div>
                  <label
                    htmlFor="register-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 sm:px-3.5 rounded-l-xl border border-r-0 border-[#C3C6D7] bg-[#EEF1F5] text-xs sm:text-sm text-brand-slate font-semibold flex-none">
                      +94
                    </span>
                    <input
                      id="register-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="712345678"
                      className={`flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 rounded-r-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 ${
                        errors.phone
                          ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
                          : 'border-[#C3C6D7] hover:border-slate-400'
                      }`}
                      autoComplete="new-password"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-error text-xs mt-1 font-medium">{errors.phone}</p>
                  )}
                </div>

                {/* Stream & Medium Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="register-stream"
                      className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                    >
                      A/L Stream
                    </label>
                    <select
                      id="register-stream"
                      name="stream"
                      value={formData.stream}
                      onChange={handleChange}
                      className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 border-[#C3C6D7] hover:border-slate-400 cursor-pointer"
                    >
                      <option value="Physical Science">Physical Science (Maths)</option>
                      <option value="Bio Science">Bio Science</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Technology">Technology</option>
                      <option value="Arts">Arts</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="register-medium"
                      className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                    >
                      Study Medium
                    </label>
                    <select
                      id="register-medium"
                      name="medium"
                      value={formData.medium}
                      onChange={handleChange}
                      className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 border-[#C3C6D7] hover:border-slate-400 cursor-pointer"
                    >
                      <option value="Sinhala">Sinhala Medium</option>
                      <option value="English">English Medium</option>
                      <option value="Tamil">Tamil Medium</option>
                    </select>
                  </div>
                </div>

                {/* NIC / Student ID (Optional) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="register-nic"
                      className="block text-xs font-bold uppercase tracking-wider text-brand-slate"
                    >
                      NIC / Student ID
                    </label>
                    <span className="text-[10px] sm:text-[11px] text-brand-slate/70 font-semibold bg-[#EEF1F5] px-2 py-0.5 rounded-full">
                      Optional
                    </span>
                  </div>
                  <input
                    id="register-nic"
                    type="text"
                    name="nic"
                    value={formData.nic}
                    onChange={handleChange}
                    placeholder="e.g. 200512345678 or 991234567V"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 border-[#C3C6D7] hover:border-slate-400"
                    autoComplete="off"
                  />
                  <p className="text-[11px] text-brand-slate/70 mt-1">
                    Used for exam identity. A unique ID will be created if not provided.
                  </p>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="register-password"
                    className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className={`w-full px-3.5 sm:px-4 py-2.5 pr-11 rounded-xl border text-base sm:text-sm text-brand-ink placeholder:text-brand-slate/50 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-1/25 focus:border-sky-2 ${
                        errors.password
                          ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500'
                          : 'border-[#C3C6D7] hover:border-slate-400'
                      }`}
                      autoComplete="new-password"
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
                  <p className={`text-xs mt-1.5 font-medium ${errors.password ? 'text-error' : 'text-brand-slate/70'}`}>
                    {errors.password || 'Must be at least 6 characters long.'}
                  </p>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="register-terms"
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => {
                      setAgreedToTerms(e.target.checked);
                      if (errors.terms) setErrors((prev) => ({ ...prev, terms: '' }));
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-[#C3C6D7] text-sky-2 focus:ring-sky-1 cursor-pointer accent-[#1E78C8] flex-shrink-0"
                  />
                  <label htmlFor="register-terms" className="text-xs sm:text-sm text-brand-slate cursor-pointer select-none leading-snug">
                    I agree to the{' '}
                    <Link to="/terms" className="text-sky-2 hover:text-sky-deep font-semibold underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-sky-2 hover:text-sky-deep font-semibold underline">
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>
                {errors.terms && (
                  <p className="text-error text-xs -mt-1 font-medium">{errors.terms}</p>
                )}

                {/* Submit Button */}
                <button
                  id="register-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-brand-ink hover:bg-brand-navy text-white min-h-[48px] py-3 sm:py-3.5 rounded-full text-sm font-bold shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer group"
                >
                  {isLoading ? (
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Create Free Account</span>
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 duration-200" />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="relative py-1.5 sm:py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#E3E8EF]" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-3 text-brand-slate font-medium">Already have an account?</span>
                  </div>
                </div>

                {/* Login Link */}
                <Link
                  to="/login"
                  id="register-login-link"
                  className="w-full flex items-center justify-center min-h-[44px] py-2.5 sm:py-3 rounded-full text-sm font-bold text-brand-ink border border-[#C3C6D7] bg-white hover:bg-[#EEF1F5] hover:border-slate-300 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 shadow-xs"
                >
                  Log In to Learn Steer
                </Link>
              </form>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default UserRegister;
