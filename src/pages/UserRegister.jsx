import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, TrendingUp, Award, BookOpen, BarChart3, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import studentsImg from '../assets/images/students-register.png';
import Footer_2 from '../components/Footer_2';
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
        console.warn("Auto-login post registration notice:", loginErr);
      }

      navigate('/login');
    } catch (err) {
      console.error("Registration error:", err);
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
      color: '#0B56D2',
      bg: '#EEF4FF',
    },
    {
      icon: <TrendingUp size={20} />,
      title: 'Expert Content',
      description: 'Materials curated by top university students and experienced lecturers.',
      color: '#059669',
      bg: '#ECFDF5',
    },
    {
      icon: <BarChart3 size={20} />,
      title: 'Z-Score Track',
      description: 'Real-time Z-score predictions based on your performance metrics.',
      color: '#7C3AED',
      bg: '#F3EEFF',
    },
    {
      icon: <Award size={20} />,
      title: 'Leaderboard',
      description: 'Compete with peers across the island and climb the rankings.',
      color: '#DC6B15',
      bg: '#FFF7ED',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          
          {/* ===== LEFT SIDE — Branding & Features ===== */}
          <div className="w-full lg:w-[45%] xl:w-[42%]">
            {/* Heading */}
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 italic leading-tight">
                Join Learn Steer
              </h1>
              <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed max-w-md">
                Your Free A/L learning journey starts here. Empower your future with the best resources in Sri Lanka.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-xl p-4 sm:p-5 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300 cursor-default"
                  style={{ borderLeftColor: feature.color, borderLeftWidth: '3px' }}
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg mb-3 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: feature.bg, color: feature.color }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm sm:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Illustration */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg hidden sm:block">
              <img
                src={studentsImg}
                alt="Students collaborating together"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white/90 text-sm italic font-medium">
                  "Steering your way to university success."
                </p>
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE — Registration Form ===== */}
          <div className="w-full lg:w-[55%] xl:w-[58%] flex justify-center lg:justify-end">
            <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
                Create Account
              </h2>

              {serverError && (
                <div className="mb-5 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-700 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
                {/* First & Last Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="register-first-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      First Name
                    </label>
                    <input
                      id="register-first-name"
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] ${
                        errors.firstName ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                      autoComplete="new-password"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="register-last-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Last Name
                    </label>
                    <input
                      id="register-last-name"
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Silva"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] ${
                        errors.lastName ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                      autoComplete="new-password"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="register-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john.silva@example.com"
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] ${
                      errors.email ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 hover:border-slate-300'
                    }`}
                    autoComplete="new-password"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone / WhatsApp Number */}
                <div>
                  <label htmlFor="register-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-sm text-slate-500 font-medium">
                      +94
                    </span>
                    <input
                      id="register-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="712345678"
                      className={`flex-1 px-4 py-2.5 rounded-r-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] ${
                        errors.phone ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                      autoComplete="new-password"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Stream & Medium Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="register-stream" className="block text-sm font-medium text-slate-700 mb-1.5">
                      A/L Stream
                    </label>
                    <select
                      id="register-stream"
                      name="stream"
                      value={formData.stream}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] border-slate-200 hover:border-slate-300 cursor-pointer"
                    >
                      <option value="Physical Science">Physical Science (Maths)</option>
                      <option value="Bio Science">Bio Science</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Technology">Technology</option>
                      <option value="Arts">Arts</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="register-medium" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Study Medium
                    </label>
                    <select
                      id="register-medium"
                      name="medium"
                      value={formData.medium}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] border-slate-200 hover:border-slate-300 cursor-pointer"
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
                    <label htmlFor="register-nic" className="block text-sm font-medium text-slate-700">
                      NIC / Student ID
                    </label>
                    <span className="text-[11px] text-slate-400 font-medium">Optional</span>
                  </div>
                  <input
                    id="register-nic"
                    type="text"
                    name="nic"
                    value={formData.nic}
                    onChange={handleChange}
                    placeholder="e.g. 200512345678 or 991234567V"
                    className="w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] border-slate-200 hover:border-slate-300"
                    autoComplete="off"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Used for exam identity. A unique ID will be created if not provided.
                  </p>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="register-password" className="block text-sm font-medium text-slate-700 mb-1.5">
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
                      className={`w-full px-4 py-2.5 pr-11 rounded-lg border text-sm text-slate-800 placeholder-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B56D2] ${
                        errors.password ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className={`text-xs mt-1.5 ${errors.password ? 'text-red-500' : 'text-slate-400'}`}>
                    {errors.password || 'Must be at least 8 characters long.'}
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
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0B56D2] focus:ring-[#0B56D2] cursor-pointer"
                  />
                  <label htmlFor="register-terms" className="text-sm text-slate-600 cursor-pointer">
                    I agree to the{' '}
                    <Link to="/terms" className="text-[#0B56D2] hover:underline font-medium">Terms of Service</Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-[#0B56D2] hover:underline font-medium">Privacy Policy</Link>.
                  </label>
                </div>
                {errors.terms && (
                  <p className="text-red-500 text-xs -mt-2">{errors.terms}</p>
                )}

                {/* Submit Button */}
                <button
                  id="register-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-[#0B56D2] hover:bg-[#094bc3] text-white py-3 rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-[1px] active:translate-y-[0px] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {isLoading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <>
                      Create Free Account
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-3 text-slate-400">Already have an account?</span>
                  </div>
                </div>

                {/* Login Link */}
                <Link
                  to="/login"
                  id="register-login-link"
                  className="w-full flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
                >
                  Log In to Learn Steer
                </Link>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer_2 />
    </div>
  );
};

export default UserRegister;