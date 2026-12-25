import { API_BASE_URL } from '../config/env';
import { clearAllExamProgress } from '../utils/examProgressStorage';
import { isProtectedRoute } from '../utils/auth';

const BASE_URL = API_BASE_URL;

// In-flight deduplication, short-term memory caching, and active request tracking
const inFlightRequests = new Map();
const memCache = new Map();
const activeControllers = new Set();
let sessionEpoch = 0;

const abortAllRequests = () => {
    sessionEpoch += 1;
    inFlightRequests.clear();
    memCache.clear();
    activeControllers.forEach((controller) => controller.abort());
    activeControllers.clear();
};

const trackedFetch = async (url, options = {}) => {
    const controller = new AbortController();
    const externalSignal = options.signal;
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
        if (externalSignal.aborted) {
            controller.abort();
        } else {
            externalSignal.addEventListener('abort', onExternalAbort, { once: true });
        }
    }

    activeControllers.add(controller);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        activeControllers.delete(controller);
        if (externalSignal) {
            externalSignal.removeEventListener('abort', onExternalAbort);
        }
    }
};

// The only sessionStorage keys the app writes: "viewed" flags from ComingSoon.jsx.
// The app writes nothing to CacheStorage (no service worker), so logout leaves it alone.
const OWN_SESSION_KEY_PREFIXES = ['ls_cs_viewed_'];

const clearOwnSessionStorage = () => {
    try {
        const keys = [];
        for (let i = 0; i < sessionStorage.length; i += 1) {
            const key = sessionStorage.key(i);
            if (key && OWN_SESSION_KEY_PREFIXES.some((prefix) => key.startsWith(prefix))) {
                keys.push(key);
            }
        }
        keys.forEach((key) => sessionStorage.removeItem(key));
    } catch {
        // ignore sessionStorage errors
    }
};

const clearClientSessionCaches = ({ preserveExamProgress = false } = {}) => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.removeItem('sasnaka_token');
        localStorage.removeItem('sasnaka_user');
        localStorage.removeItem('sasnaka_needs_stream');
        localStorage.removeItem('dashboard');
    } catch {
        // ignore storage errors
    }

    if (!preserveExamProgress) {
        clearAllExamProgress();
    }

    clearOwnSessionStorage();

    try {
        window.google?.accounts?.id?.cancel?.();
        window.google?.accounts?.id?.disableAutoSelect?.();
    } catch {
        // ignore Google GIS cleanup errors
    }

    window.dispatchEvent(new Event('sasnaka_auth_cleared'));
};

const cachedFetch = async (cacheKey, ttlMs, fetcher) => {
    const cached = memCache.get(cacheKey);
    const now = Date.now();
    if (cached && (now - cached.timestamp < ttlMs)) {
        return cached.data;
    }

    if (inFlightRequests.has(cacheKey)) {
        return inFlightRequests.get(cacheKey);
    }

    const requestEpoch = sessionEpoch;
    const promise = fetcher()
        .then((data) => {
            inFlightRequests.delete(cacheKey);
            if (requestEpoch === sessionEpoch) {
                memCache.set(cacheKey, { timestamp: Date.now(), data });
            }
            return data;
        })
        .catch((err) => {
            inFlightRequests.delete(cacheKey);
            throw err;
        });

    inFlightRequests.set(cacheKey, promise);
    return promise;
};

// Helper to handle API errors globally
const handleResponse = async (
    response,
    { authenticated = false, requestEpoch = sessionEpoch, requestToken = null } = {}
) => {
    if (!response.ok) {
        // Try to parse the error JSON body
        const errorData = await response.json().catch(() => ({}));

        const message = errorData.message || errorData.error || errorData.detail || `Request failed with status ${response.status}`;
        if (authenticated && response.status === 401) {
            const currentToken = localStorage.getItem('sasnaka_token');
            const isSameSession =
                Boolean(currentToken) &&
                requestEpoch === sessionEpoch &&
                (requestToken === null || requestToken === currentToken);

            if (isSameSession) {
                abortAllRequests();
                clearClientSessionCaches({ preserveExamProgress: true });
                if (
                    typeof window !== 'undefined' &&
                    isProtectedRoute(window.location.pathname)
                ) {
                    window.location.replace('/login');
                }
            }
        }

        // Throw the server's message, or a fallback with the status code
        throw new Error(message);
    }
    return response.json();
};

const authenticatedFetchJson = async (url, options = {}) => {
    const requestEpoch = sessionEpoch;
    const requestToken = localStorage.getItem('sasnaka_token');
    const headers = {
        'Content-Type': 'application/json',
        ...(requestToken && { 'Authorization': `Bearer ${requestToken}` }),
        ...(options.headers || {}),
    };
    const response = await trackedFetch(url, { ...options, headers });
    return handleResponse(response, {
        authenticated: true,
        requestEpoch,
        requestToken,
    });
};

export const api = {
    // 1. LOGIN
    login: async (identifier, password) => {
        abortAllRequests();
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                identifier,
                email: identifier,
                password
            }),
        });
        const data = await handleResponse(response);
        const user = data.user || data.data?.user || (data.data && typeof data.data === 'object' && data.data.email ? data.data : null);
        if (user && typeof user === 'object') {
            const resolvedPicture =
                user.picture ||
                user.profile_picture ||
                user.avatar ||
                user.avatar_url ||
                user.profile_image ||
                user.photo_url ||
                '';
            const userObj = { ...user, picture: resolvedPicture };
            localStorage.setItem('sasnaka_user', JSON.stringify(userObj));
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('sasnaka_user_updated'));
            }
        }
        return data;
    },

    // 1a. REGISTER
    register: async (userData) => {
        abortAllRequests();
        let rawPhone = (userData.phone || userData.whatsapp_number || userData.whatsappNumber || '').trim();
        let formattedPhone = rawPhone;
        if (formattedPhone && !formattedPhone.startsWith('0') && formattedPhone.length === 9) {
            formattedPhone = '0' + formattedPhone;
        }

        const payload = {
            first_name: (userData.firstName || userData.first_name || '').trim(),
            last_name: (userData.lastName || userData.last_name || '').trim() || 'Student',
            email: (userData.email || '').trim().toLowerCase(),
            password: userData.password,
            nic: (userData.nic && userData.nic.trim())
                ? userData.nic.trim()
                : `LS${Date.now().toString().slice(-8)}`,
            whatsapp_number: formattedPhone || '0700000000',
            phone: formattedPhone || '0700000000',
            stream: userData.stream || 'Physical Science',
            medium: userData.medium || 'Sinhala',
        };

        let response = await fetch(`${BASE_URL}/auth/create-student`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        // Fallback to /auth/register if /auth/create-student returns 404
        if (response.status === 404) {
            response = await fetch(`${BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
        }

        const data = await handleResponse(response);
        const token = data.token || data.access_token;
        if (token) {
            localStorage.setItem('sasnaka_token', token);
        }
        if (data.user) {
            localStorage.setItem('sasnaka_user', JSON.stringify(data.user));
        } else if (data.student_id) {
            localStorage.setItem('sasnaka_user', JSON.stringify({
                student_id: data.student_id,
                nickname: data.nickname,
                first_name: payload.first_name,
                last_name: payload.last_name,
                email: payload.email,
                nic: payload.nic,
                whatsapp_number: payload.whatsapp_number,
                phone: payload.phone,
                stream: payload.stream,
                medium: payload.medium,
                role: 'student'
            }));
        }
        return data;
    },

    // 1b. GOOGLE LOGIN
    googleLogin: async (idToken) => {
        abortAllRequests();
        const response = await fetch(`${BASE_URL}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_token: idToken }),
        });
        const data = await handleResponse(response);
        const user = data.user || data.data?.user || (data.data && typeof data.data === 'object' && data.data.email ? data.data : null);
        if (user && typeof user === 'object') {
            const resolvedPicture =
                user.picture ||
                user.profile_picture ||
                user.avatar ||
                user.avatar_url ||
                user.profile_image ||
                user.photo_url ||
                '';
            const userObj = { ...user, picture: resolvedPicture };
            localStorage.setItem('sasnaka_user', JSON.stringify(userObj));
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('sasnaka_user_updated'));
            }
        }
        return data;
    },

    // 1c. GET ME (User Profile - deduplicated & cached)
    getMe: async ({ force = false } = {}) => {
        if (force) {
            memCache.delete('me');
        }
        return cachedFetch('me', 5 * 60 * 1000, async () => {
            const requestEpoch = sessionEpoch;
            try {
                const data = await authenticatedFetchJson(`${BASE_URL}/auth/me`, {
                    method: 'GET',
                });
                if (requestEpoch !== sessionEpoch || !localStorage.getItem('sasnaka_token')) {
                    return null;
                }
                const user = data.data || data.user || data;
                if (user && typeof user === 'object' && (user.email || user.student_id || user.first_name)) {
                    let cached = {};
                    try {
                        cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
                    } catch {
                        // ignore parse error
                    }
                    const resolvedPicture =
                        user.picture ||
                        user.profile_picture ||
                        user.avatar ||
                        user.avatar_url ||
                        user.profile_image ||
                        user.photo_url ||
                        cached.picture ||
                        cached.avatar ||
                        '';
                    const merged = {
                        ...cached,
                        ...user,
                        picture: resolvedPicture,
                    };
                    localStorage.setItem('sasnaka_user', JSON.stringify(merged));
                    return merged;
                }
                return user;
            } catch (err) {
                if (requestEpoch !== sessionEpoch || !localStorage.getItem('sasnaka_token')) {
                    throw err;
                }
                // Fallback to cached user info from login if available
                const cached = localStorage.getItem('sasnaka_user');
                if (cached) {
                    try {
                        return JSON.parse(cached);
                    } catch {
                        // ignore parse error
                    }
                }
                throw err;
            }
        });
    },

    // 1d. LOGOUT — revoke backend token, abort active requests, and clear the app's own client data
    logout: async () => {
        const token = localStorage.getItem('sasnaka_token');
        abortAllRequests();
        clearClientSessionCaches();

        if (!token) return;

        const logoutController = new AbortController();
        const timeoutId = setTimeout(() => logoutController.abort(), 5000);
        try {
            await fetch(`${BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                keepalive: true,
                signal: logoutController.signal,
            });
        } catch (e) {
            if (e?.name !== 'AbortError') {
                console.warn('Logout server ping:', e);
            }
        } finally {
            clearTimeout(timeoutId);
        }
    },

    // Clear an expired or invalidated client session without wiping saved exam progress
    clearExpiredSession: () => {
        abortAllRequests();
        clearClientSessionCaches({ preserveExamProgress: true });
    },

    // 1e. UPDATE PROFILE
    updateProfile: async (profileData) => {
        memCache.delete('me');
        const requestEpoch = sessionEpoch;
        const requestToken = localStorage.getItem('sasnaka_token');
        const headers = {
            'Content-Type': 'application/json',
            ...(requestToken && { 'Authorization': `Bearer ${requestToken}` }),
        };
        let response = await trackedFetch(`${BASE_URL}/auth/profile`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(profileData),
        });

        // Fallback to update-student endpoint if profile alias returns 404
        if (response.status === 404) {
            response = await trackedFetch(`${BASE_URL}/auth/update-student`, {
                method: 'PUT',
                headers,
                body: JSON.stringify(profileData),
            });
        }

        const res = await handleResponse(response, {
            authenticated: true,
            requestEpoch,
            requestToken,
        });
        // A stream/medium change returns a fresh token (the old one still has the
        // old stream/medium). Store it and the user exactly where login does, and
        // drop responses cached with the old token.
        if (res?.token) {
            sessionEpoch += 1;
            inFlightRequests.clear();
            memCache.clear();
            localStorage.setItem('sasnaka_token', res.token);
            if (res.user && typeof res.user === 'object') {
                const resolvedPicture =
                    res.user.picture ||
                    res.user.profile_picture ||
                    res.user.avatar ||
                    res.user.avatar_url ||
                    res.user.profile_image ||
                    res.user.photo_url ||
                    '';
                localStorage.setItem('sasnaka_user', JSON.stringify({ ...res.user, picture: resolvedPicture }));
                if (typeof window !== 'undefined') {
                    window.dispatchEvent(new Event('sasnaka_user_updated'));
                }
            }
        }
        const updatedFromRes = res?.user || res?.data || res;
        if (updatedFromRes && typeof updatedFromRes === 'object' && (updatedFromRes.email || updatedFromRes.student_id || updatedFromRes.first_name)) {
            return updatedFromRes;
        }
        try {
            const updated = await api.getMe({ force: true });
            return updated;
        } catch (e) {
            console.log(e);
            return res;
        }
    },

    // 1f. FORGOT PASSWORD (Request 15-min reset link; rate-limited 60s)
    forgotPassword: async (email) => {
        const response = await fetch(`${BASE_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: String(email || '').trim().toLowerCase() }),
        });
        return handleResponse(response);
    },

    // 1g. VERIFY RESET TOKEN
    verifyResetToken: async (token) => {
        const response = await fetch(
            `${BASE_URL}/auth/verify-reset-token?token=${encodeURIComponent(token)}`,
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        );
        return handleResponse(response);
    },

    // 1h. RESET PASSWORD WITH TOKEN
    resetPassword: async (token, newPassword) => {
        const response = await fetch(`${BASE_URL}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, new_password: newPassword }),
        });
        return handleResponse(response);
    },

    // User Dashboard (deduplicated & cached)
    getDashboard: async ({ force = false } = {}) => {
        if (force) {
            memCache.delete('dashboard');
        }
        return cachedFetch('dashboard', 5 * 60 * 1000, async () => {
            return authenticatedFetchJson(`${BASE_URL}/dashboard`, {
                method: 'GET',
            });
        });
    },

    // Full Weekly Leaderboard (deduplicated & cached for 2 minutes)
    getWeeklyLeaderboard: async (limit = 50, { force = false } = {}) => {
        const key = `leaderboard_${limit}`;
        if (force) {
            memCache.delete(key);
        }
        return cachedFetch(key, 2 * 60 * 1000, async () => {
            return authenticatedFetchJson(`${BASE_URL}/dashboard/leaderboard?limit=${limit}`, {
                method: 'GET',
            });
        });
    },

    // 2. GET QUIZZES (Dashboard & Quiz Availability - deduplicated & cached)
    getQuizzes: async ({ force = false } = {}) => {
        if (force) {
            memCache.delete('quizzes');
        }
        return cachedFetch('quizzes', 60 * 1000, async () => {
            return authenticatedFetchJson(`${BASE_URL}/quizzes?limit=100`, {
                method: 'GET',
            });
        });
    },

    // 3. START QUIZ (Check available quizzes via /quizzes first, then call /quizzes/{id}/start)
    startQuiz: async (quizId) => {
        const quizzesRes = await api.getQuizzes();
        const availableQuizzes = Array.isArray(quizzesRes)
            ? quizzesRes
            : Array.isArray(quizzesRes?.data)
                ? quizzesRes.data
                : Array.isArray(quizzesRes?.quizzes)
                    ? quizzesRes.quizzes
                    : Array.isArray(quizzesRes?.data?.quizzes)
                        ? quizzesRes.data.quizzes
                        : [];

        if (availableQuizzes.length === 0) {
            throw new Error('Quiz not found');
        }

        let targetId = null;
        if (quizId !== undefined && quizId !== null && String(quizId).trim() !== '') {
            const matched = availableQuizzes.find(
                (q) => String(q.id ?? q.quiz_id) === String(quizId)
            );
            if (!matched) {
                throw new Error('Quiz not found');
            }
            targetId = matched.id ?? matched.quiz_id;
        } else {
            const firstAvailable = availableQuizzes[0];
            targetId = firstAvailable?.id ?? firstAvailable?.quiz_id;
        }

        if (targetId === undefined || targetId === null || String(targetId).trim() === '') {
            throw new Error('Quiz not found');
        }

        return cachedFetch(`quiz_start_${targetId}`, 15000, async () => {
            return authenticatedFetchJson(`${BASE_URL}/quizzes/${targetId}/start`, {
                method: 'GET',
            });
        });
    },

    // 4. SUBMIT QUIZ
    submitQuiz: async (submissionData) => {
        memCache.delete('dashboard');
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('sasnaka_dashboard_invalidate'));
        }
        return authenticatedFetchJson(`${BASE_URL}/create_submission`, {
            method: 'POST',
            body: JSON.stringify(submissionData),
        });
    },

    getQuizHistory: async () => {
        return authenticatedFetchJson(`${BASE_URL}/get_submissions`, {
            method: 'GET',
        });
    },

    // 5. Get Subjects for User (Cached for 30 seconds)
    subjects: async () => {
        return cachedFetch('subjects', 30000, async () => {
            return authenticatedFetchJson(`${BASE_URL}/subjects`, {
                method: 'GET',
            });
        });
    },

    // 7. Get Specific Subject Lessonlist 
    lessonListSpecificSubject: async (id) => {
        return authenticatedFetchJson(`${BASE_URL}/subjects/${id}/lessonlist`, {
            method: 'GET',
        });
    },

    // 8. Get lessonById for lessonView Page
    lessonView: async (id) => {
        return authenticatedFetchJson(`${BASE_URL}/lessons/${id}`, {
            method: 'GET',
        });
    },

    // ─── PLATFORM ADMIN APIs (Separate Auth System: sasnaka_admin_token) ──────
    adminLogin: async (username, password) => {
        const response = await fetch(`${BASE_URL}/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });
        const data = await handleResponse(response);
        if (data.token) {
            localStorage.setItem('sasnaka_admin_token', data.token);
        }
        if (data.admin) {
            localStorage.setItem('sasnaka_admin_user', JSON.stringify(data.admin));
        }
        return data;
    },

    adminSignup: async ({ username, full_name, email, password, role, invite_code }) => {
        const response = await fetch(`${BASE_URL}/admin/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, full_name, email, password, role, invite_code }),
        });
        const data = await handleResponse(response);
        if (data.token) {
            localStorage.setItem('sasnaka_admin_token', data.token);
        }
        if (data.admin) {
            localStorage.setItem('sasnaka_admin_user', JSON.stringify(data.admin));
        }
        return data;
    },

    adminLogout: () => {
        abortAllRequests();
        localStorage.removeItem('sasnaka_admin_token');
        localStorage.removeItem('sasnaka_admin_user');
        clearOwnSessionStorage();
    },

    getAdminMetrics: async () => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/metrics`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    getPendingProfilePictures: async () => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/profile-pictures/pending`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    approveProfilePicture: async (userId) => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/profile-pictures/${userId}/approve`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    rejectProfilePicture: async (userId) => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/profile-pictures/${userId}/reject`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    getAdminInviteCodes: async () => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/invite-codes`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    createAdminInviteCode: async ({ role = 'admin', note = '', expires_in_hours = 24 } = {}) => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/invite-codes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify({ role, note, expires_in_hours }),
        });
        return handleResponse(response);
    },

    revokeAdminInviteCode: async (id) => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/invite-codes/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    getAdminMe: async () => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    getAdminRolePermissions: async () => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/role-permissions`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });
        return handleResponse(response);
    },

    updateAdminRolePermissions: async (role, features) => {
        const token = localStorage.getItem('sasnaka_admin_token');
        const response = await fetch(`${BASE_URL}/admin/role-permissions`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify({ role, features }),
        });
        return handleResponse(response);
    },

    trackFeatureEvent: (payload) => {
        fetch(`${BASE_URL}/telemetry/feature-event`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        }).catch(() => { });
    },
};
