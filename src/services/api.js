const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

// In-flight deduplication and short-term memory caching
const inFlightRequests = new Map();
const memCache = new Map();

const cachedFetch = async (cacheKey, ttlMs, fetcher) => {
    const cached = memCache.get(cacheKey);
    const now = Date.now();
    if (cached && (now - cached.timestamp < ttlMs)) {
        return cached.data;
    }

    if (inFlightRequests.has(cacheKey)) {
        return inFlightRequests.get(cacheKey);
    }

    const promise = fetcher()
        .then((data) => {
            memCache.set(cacheKey, { timestamp: Date.now(), data });
            inFlightRequests.delete(cacheKey);
            return data;
        })
        .catch((err) => {
            inFlightRequests.delete(cacheKey);
            throw err;
        });

    inFlightRequests.set(cacheKey, promise);
    return promise;
};

// Helper to get headers with Token
const getHeaders = () => {
    const token = localStorage.getItem('sasnaka_token');
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};

// Helper to handle API errors globally
const handleResponse = async (response) => {
    if (!response.ok) {
        // Try to parse the error JSON body
        const errorData = await response.json().catch(() => ({}));

        // Throw the server's message, or a fallback with the status code
        throw new Error(errorData.message || errorData.error || `Request failed with status ${response.status}`);
    }
    return response.json();
};

export const api = {
    // 1. LOGIN
    login: async (identifier, password) => {
        memCache.clear();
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
        memCache.clear();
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
        memCache.clear();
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
            try {
                const response = await fetch(`${BASE_URL}/auth/me`, {
                    method: 'GET',
                    headers: getHeaders(),
                });
                const data = await handleResponse(response);
                const user = data.data || data.user || data;
                if (user && typeof user === 'object' && (user.email || user.student_id || user.first_name)) {
                    let cached = {};
                    try {
                        cached = JSON.parse(localStorage.getItem('sasnaka_user') || '{}');
                    } catch (e) {}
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
                // Fallback to cached user info from login if available
                const cached = localStorage.getItem('sasnaka_user');
                if (cached) {
                    try {
                        return JSON.parse(cached);
                    } catch (e) {}
                }
                throw err;
            }
        });
    },

    // 1d. LOGOUT
    logout: async () => {
        memCache.clear();
        inFlightRequests.clear();
        try {
            await fetch(`${BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: getHeaders(),
            });
        } catch (e) {
            console.warn("Logout server ping:", e);
        }
        localStorage.removeItem('sasnaka_token');
        localStorage.removeItem('sasnaka_user');
        localStorage.removeItem('dashboard')
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('sasnaka_auth_cleared'));
        }
    },

    // 1e. UPDATE PROFILE
    updateProfile: async (profileData) => {
        memCache.delete('me');
        let response = await fetch(`${BASE_URL}/auth/profile`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(profileData),
        });

        // Fallback to update-student endpoint if profile alias returns 404
        if (response.status === 404) {
            response = await fetch(`${BASE_URL}/auth/update-student`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(profileData),
            });
        }

        const res = await handleResponse(response);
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
    // User Dashboard (deduplicated & cached)
    getDashboard: async ({ force = false } = {}) => {
        if (force) {
            memCache.delete('dashboard');
        }
        return cachedFetch('dashboard', 5 * 60 * 1000, async () => {
            const response = await fetch(`${BASE_URL}/dashboard`, {
                method: 'GET',
                headers: getHeaders(),
            });
            return handleResponse(response);
        });
    },
    
    // 2. GET QUIZZES (Dashboard)
    getQuizzes: async () => {
        const response = await fetch(`${BASE_URL}/quizzes`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 3. START QUIZ (Get Questions - deduplicated & short-term cached)
    startQuiz: async (quizId = 12) => {
        const id = quizId ?? 12;
        return cachedFetch(`quiz_start_${id}`, 15000, async () => {
            const response = await fetch(`${BASE_URL}/quizzes/${id}/start`, {
                method: 'GET',
                headers: getHeaders(),
            });
            return handleResponse(response);
        });
    },

    // 4. SUBMIT QUIZ
    submitQuiz: async (submissionData) => {
        memCache.delete('dashboard');
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('sasnaka_dashboard_invalidate'));
        }
        const response = await fetch(`${BASE_URL}/create_submission`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(submissionData),
        });
        return handleResponse(response);
    },

    getQuizHistory: async () => {
        const response = await fetch(`${BASE_URL}/get_submissions`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 5. Get Subjects for User (Cached for 30 seconds)
    subjects: async () => {
        return cachedFetch('subjects', 30000, async () => {
            const response = await fetch(`${BASE_URL}/subjects`, {
                method: 'GET',
                headers: getHeaders(),
            });
            return handleResponse(response);
        });
    },

    // 7. Get Specific Subject Lessonlist 
    lessonListSpecificSubject: async (id) => {
        const response = await fetch(`${BASE_URL}/subjects/${id}/lessonlist`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 8. Get lessonById for lessonView Page
    lessonView: async (id) => {
        const response = await fetch(`${BASE_URL}/lessons/${id}`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    }
};
