import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser, setUser, selectCurrentUser, selectAuthStatus } from '../store/authSlice';
import { api } from '../services/api';
import { DISTRICT_OPTIONS, normalizeDistrict } from '../data/districts';
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  School, 
  MapPin, 
  BookOpen, 
  Calendar, 
  Save, 
  ArrowLeft, 
  CheckCircle, 
  AlertCircle,
  Edit3,
  Camera,
  Trash2,
  KeyRound
} from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reduxUser = useSelector(selectCurrentUser);
  const authStatus = useSelector(selectAuthStatus);
  const [loading, setLoading] = useState(!reduxUser);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef(null);

  // Password Reset / Security state
  const [sendingResetLink, setSendingResetLink] = useState(false);
  const [resetCooldown, setResetCooldown] = useState(0);

  useEffect(() => {
    if (resetCooldown <= 0) return undefined;
    const id = setTimeout(() => setResetCooldown((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resetCooldown]);

  const [formData, setFormData] = useState(() => {
    try {
      const cached = localStorage.getItem('sasnaka_user');
      const user = cached ? JSON.parse(cached) : {};
      return {
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        nic: user.nic || user.student_id || '',
        phone: user.phone || user.whatsapp_number || '',
        whatsapp_number: user.whatsapp_number || user.phone || '',
        school: user.school || '',
        district: user.district || '',
        stream: user.stream && user.stream !== 'N/A' ? user.stream : 'Bio Science',
        medium: user.medium && user.medium !== 'N/A' ? user.medium : 'Sinhala',
        exam_year: user.exam_year || (user.al_year ? parseInt(user.al_year) : 2025),
        al_batch: user.al_batch || user.al_year || (user.exam_year ? String(user.exam_year) : '2025'),
        al_attempt: user.al_attempt || '1',
        role: user.role || 'student',
        picture: user.picture || ''
      };
    } catch (e) {
      return {
        first_name: '',
        last_name: '',
        email: '',
        nic: '',
        phone: '',
        whatsapp_number: '',
        school: '',
        district: '',
        stream: 'Bio Science',
        medium: 'Sinhala',
        exam_year: 2025,
        al_batch: '2025',
        al_attempt: '1',
        role: 'student',
        picture: ''
      };
    }
  });

  useEffect(() => {
    const token = localStorage.getItem('sasnaka_token');
    if (!token) {
      navigate('/login');
      return;
    }

    dispatch(fetchCurrentUser())
      .unwrap()
      .catch((err) => {
        console.error("Error loading profile:", err);
        const cached = localStorage.getItem('sasnaka_user');
        if (!cached) {
          setErrorMessage(typeof err === 'string' ? err : err?.message || "Failed to load user profile");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate, dispatch]);

  useEffect(() => {
    if (!reduxUser) return;
    const resolvedPic =
      reduxUser.picture ||
      reduxUser.profile_picture ||
      reduxUser.avatar ||
      reduxUser.avatar_url ||
      reduxUser.profile_image ||
      reduxUser.photo_url ||
      '';
    setFormData((prev) => ({
      first_name: reduxUser.first_name || '',
      last_name: reduxUser.last_name || '',
      email: reduxUser.email || '',
      nic: reduxUser.nic || reduxUser.student_id || '',
      phone: reduxUser.phone || reduxUser.whatsapp_number || '',
      whatsapp_number: reduxUser.whatsapp_number || reduxUser.phone || '',
      school: reduxUser.school || '',
      district: reduxUser.district || '',
      stream: reduxUser.stream && reduxUser.stream !== 'N/A' ? reduxUser.stream : 'Bio Science',
      medium: reduxUser.medium && reduxUser.medium !== 'N/A' ? reduxUser.medium : 'Sinhala',
      exam_year: reduxUser.exam_year || (reduxUser.al_year ? parseInt(reduxUser.al_year) : 2025),
      al_batch: reduxUser.al_batch || reduxUser.al_year || (reduxUser.exam_year ? String(reduxUser.exam_year) : '2025'),
      al_attempt: reduxUser.al_attempt || '1',
      role: reduxUser.role || 'student',
      picture: resolvedPic || prev.picture || ''
    }));
    setImgError(false);
    setErrorMessage('');
    if (authStatus !== 'loading') {
      setLoading(false);
    }
  }, [reduxUser, authStatus]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const compressImageToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => reject(new Error('Could not process the selected image.'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('Could not read the selected file.'));
      reader.readAsDataURL(file);
    });

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Image must be smaller than 5 MB.');
      return;
    }

    setErrorMessage('');
    setSuccessMessage('');
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      await api.updateProfile({ picture: dataUrl });

      let cached = {};
      try {
        cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
      } catch {}
      const mergedUser = {
        ...cached,
        ...(reduxUser || {}),
        pending_picture: dataUrl,
        picture_status: 'pending',
      };
      localStorage.setItem('sasnaka_user', JSON.stringify(mergedUser));
      dispatch(setUser({ user: mergedUser, fromServer: true }));
      window.dispatchEvent(new Event('sasnaka_user_updated'));
      setSuccessMessage('Profile picture submitted! It will appear across the platform once approved by an admin.');
    } catch (err) {
      console.error('Profile photo upload error:', err);
      setErrorMessage(err.message || 'Failed to upload profile picture');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleRemovePhoto = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    setUploadingPhoto(true);
    try {
      await api.updateProfile({ remove_picture: true });
      setFormData((prev) => ({ ...prev, picture: '' }));
      setImgError(false);

      let cached = {};
      try {
        cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
      } catch {}
      const mergedUser = {
        ...cached,
        ...(reduxUser || {}),
        picture: '',
        pending_picture: '',
        picture_status: '',
      };
      localStorage.setItem('sasnaka_user', JSON.stringify(mergedUser));
      dispatch(setUser({ user: mergedUser, fromServer: true }));
      window.dispatchEvent(new Event('sasnaka_user_updated'));
      window.dispatchEvent(new Event('sasnaka_dashboard_invalidate'));
      setSuccessMessage('Profile picture removed.');
    } catch (err) {
      console.error('Remove profile photo error:', err);
      setErrorMessage(err.message || 'Failed to remove profile picture');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setSaving(true);

    try {
      const payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone || formData.whatsapp_number,
        whatsapp_number: formData.whatsapp_number || formData.phone,
        school: formData.school,
        district: normalizeDistrict(formData.district),
        stream: formData.stream,
        medium: formData.medium,
        exam_year: parseInt(formData.exam_year) || 2025,
        al_batch: String(formData.al_batch || formData.exam_year),
        al_attempt: String(formData.al_attempt),
        ...(formData.picture ? { picture: formData.picture } : {})
      };

      const res = await api.updateProfile(payload);
      const updatedUser = res?.user || res?.data || res;
      if (updatedUser && typeof updatedUser === 'object') {
        let cached = {};
        try {
          cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
        } catch (e) {}

        const resolvedPic =
          updatedUser.picture ||
          updatedUser.profile_picture ||
          updatedUser.avatar ||
          updatedUser.avatar_url ||
          formData.picture ||
          cached.picture ||
          '';

        const mergedUser = {
          ...cached,
          ...updatedUser,
          picture: resolvedPic,
        };
        localStorage.setItem('sasnaka_user', JSON.stringify(mergedUser));
        dispatch(setUser({ user: mergedUser, fromServer: true }));
        window.dispatchEvent(new Event('sasnaka_user_updated'));

        setFormData((prev) => ({
          ...prev,
          first_name: updatedUser.first_name || prev.first_name,
          last_name: updatedUser.last_name || prev.last_name,
          phone: updatedUser.phone || updatedUser.whatsapp_number || prev.phone,
          whatsapp_number: updatedUser.whatsapp_number || updatedUser.phone || prev.whatsapp_number,
          school: updatedUser.school || prev.school,
          district: updatedUser.district || prev.district,
          stream: updatedUser.stream || prev.stream,
          medium: updatedUser.medium || prev.medium,
          al_year: updatedUser.al_year || prev.al_year,
          al_attempt: updatedUser.al_attempt || prev.al_attempt,
          picture: resolvedPic,
        }));
      }
      setSuccessMessage("Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      console.error("Update profile error:", err);
      setErrorMessage(err.message || "Failed to update profile details");
    } finally {
      setSaving(false);
    }
  };

  const handleSendPasswordReset = async () => {
    if (!formData.email) {
      setErrorMessage('No email address is linked to this account.');
      return;
    }
    setErrorMessage('');
    setSuccessMessage('');
    setSendingResetLink(true);
    try {
      const res = await api.forgotPassword(formData.email);
      setSuccessMessage(
        res?.message ||
          `Password reset link sent to ${formData.email}. It expires in 15 minutes.`
      );
      setResetCooldown(60);
    } catch (err) {
      setErrorMessage(err?.message || 'Failed to send password reset email.');
    } finally {
      setSendingResetLink(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium text-sm">Loading profile data...</p>
        </div>
      </div>
    );
  }

  const fullName = `${formData.first_name} ${formData.last_name}`.trim() || formData.email;
  const initials = fullName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'ST';
  const selectedDistrict = normalizeDistrict(formData.district);

  return (
    <div className="min-h-screen bg-[#f5f6f8] font-sans pb-12">
      {/* Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-bold text-lg text-slate-800 tracking-tight">Student Profile</h1>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:opacity-90 rounded-xl text-xs font-semibold transition-all border border-blue-100 cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 pt-8">
        
        {/* Banner Alert */}
        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm font-medium">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 text-rose-800 text-sm font-medium">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Top Profile Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="flex flex-col items-center gap-2">
          <div className="relative group">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            {formData.picture && !imgError ? (
              <img
                src={formData.picture}
                alt={fullName}
                onError={() => setImgError(true)}
                style={{ borderColor: 'var(--solar-bg-card, #ffffff)' }}
                className="w-24 h-24 rounded-full object-cover border-4 shadow-md"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-blue-500/20">
                {initials}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingPhoto}
              title="Upload profile picture"
              style={{ borderColor: 'var(--solar-bg-card, #ffffff)' }}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-sky-2 hover:bg-sky-deep text-white border-2 shadow-md flex items-center justify-center transition-colors cursor-pointer disabled:opacity-60"
            >
              {uploadingPhoto ? (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Camera className="w-4 h-4" />
              )}
            </button>
          </div>
          {(formData.picture || reduxUser?.pending_picture) && (
            <button
              type="button"
              onClick={handleRemovePhoto}
              disabled={uploadingPhoto}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3 h-3" />
              Remove photo
            </button>
          )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">{fullName}</h2>
                <p className="text-slate-500 text-sm flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{formData.email}</span>
                </p>
                {reduxUser?.picture_status === 'pending' && (
                  <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold">
                    Profile photo pending admin approval
                  </span>
                )}
              </div>

              <span className="self-center sm:self-start px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase rounded-full tracking-wider border border-blue-100">
                {formData.role || 'Student'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                <span>{formData.stream}</span>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                <span>{formData.exam_year || formData.al_batch} Batch</span>
              </div>

              {formData.nic && (
                <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg">
                  <Shield className="w-3.5 h-3.5 text-slate-500" />
                  <span>NIC: {formData.nic}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Form Details */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            
            {/* Section 1: Personal Details */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="font-extrabold text-slate-800 text-base">Personal Information</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                    placeholder="Enter first name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                    placeholder="Enter last name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-500 text-sm bg-slate-50 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    type="text"
                    name="whatsapp_number"
                    value={formData.whatsapp_number}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                    placeholder="Enter WhatsApp / phone number"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    NIC / Student Identifier
                  </label>
                  <input
                    type="text"
                    name="nic"
                    value={formData.nic}
                    disabled
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-500 text-sm bg-slate-50 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Academic Information */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
                <School className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-slate-800 text-base">Academic & Location Details</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Stream
                  </label>
                  <select
                    name="stream"
                    value={formData.stream}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                  >
                    <option value="Physical Science">Physical Science (Maths)</option>
                    <option value="Bio Science">Bio Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Medium
                  </label>
                  <select
                    name="medium"
                    value={formData.medium}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                  >
                    <option value="Sinhala">Sinhala</option>
                    <option value="English">English</option>
                    <option value="Tamil">Tamil</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      A/L Batch (Exam Year)
                    </label>
                    <input
                      type="number"
                      name="exam_year"
                      value={formData.exam_year}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                      placeholder="e.g. 2025"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Attempt
                    </label>
                    <select
                      name="al_attempt"
                      value={formData.al_attempt}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                    >
                      <option value="1">1st Attempt</option>
                      <option value="2">2nd Attempt</option>
                      <option value="3">3rd Attempt</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    School Name
                  </label>
                  <input
                    type="text"
                    name="school"
                    value={formData.school}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                    placeholder="Enter school name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    District
                  </label>
                  <select
                    name="district"
                    value={selectedDistrict}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
                  >
                    <option value="">Select district</option>
                    {/* Keep an unrecognised saved value visible until the student picks a real one */}
                    {selectedDistrict && !DISTRICT_OPTIONS.includes(selectedDistrict) && (
                      <option value={selectedDistrict}>{selectedDistrict}</option>
                    )}
                    {DISTRICT_OPTIONS.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          {isEditing && (
            <div className="flex items-center justify-end gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm transition-all cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-blue-500/20 disabled:opacity-50 cursor-pointer"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </form>

        {/* Password & Security Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center flex-shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-base">Password &amp; Security</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Send a single-use 15-minute password reset link to <span className="font-semibold text-slate-700">{formData.email || 'your email'}</span>.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendPasswordReset}
              disabled={sendingResetLink || resetCooldown > 0 || !formData.email}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer self-start sm:self-center"
            >
              {sendingResetLink ? (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Mail className="w-3.5 h-3.5" />
              )}
              <span>
                {resetCooldown > 0
                  ? `Resend in ${resetCooldown}s`
                  : 'Send Password Reset Link'}
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;