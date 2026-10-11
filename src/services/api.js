const BASE_URL = import.meta.env.VITE_API_BASE_URL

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
    login: async (email, password) => {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        return handleResponse(response);
    },

    // 1a. REGISTER
    register: async (userData) => {
        const response = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: userData.email,
                password: userData.password,
                first_name: userData.firstName,
                last_name: userData.lastName,
                phone: userData.phone,
            }),
        });
        return handleResponse(response);
    },

    // 1b. GOOGLE LOGIN
    googleLogin: async (idToken) => {
        const response = await fetch(`${BASE_URL}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_token: idToken }),
        });
        return handleResponse(response);
    },
    // 1c. GET ME (User Profile)
    getMe: async () => {
        const response = await fetch(`${BASE_URL}/auth/me`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 1d. LOGOUT
    logout: async () => {
        try {
            await fetch(`${BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: getHeaders(),
            });
        } catch (e) {
            console.warn("Logout server ping:", e);
        }
        localStorage.removeItem('sasnaka_token');
    },

    // 1e. UPDATE PROFILE
    updateProfile: async (profileData) => {
        const response = await fetch(`${BASE_URL}/auth/profile`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(profileData),
        });
        return handleResponse(response);
    },

    // 2. GET QUIZZES (Dashboard)
    getQuizzes: async (page = 1, limit = 10) => {
        const response = await fetch(`${BASE_URL}/quizzes?page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 3. START QUIZ (Get Questions)
    startQuiz: async (quizId) => {
        const response = await fetch(`${BASE_URL}/quizzes/${quizId}/start`, {
            method: 'GET',
            headers: getHeaders(),
        });
        return handleResponse(response);
    },

    // 4. SUBMIT QUIZ
    submitQuiz: async (submissionData) => {
        const response = await fetch(`${BASE_URL}/submissions`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(submissionData),
        });
        return handleResponse(response);
    },

    // 5. WAKEUP SERVER (Debugging Version)
    wakeup: () => {
        console.log("⏰ Sending wakeup ping to server...");
        fetch(`${BASE_URL}/wakeup`)
            .then(response => console.log("✅ Wakeup ping reached server. Status:", response.status))
            .catch(error => console.error("❌ Wakeup ping failed (Likely CORS or Network):", error));
    },


    // 6. Get Subjects for User
    subjects: async () => {
        const response = await fetch(`${BASE_URL}/subjects`, {
            method: 'GET',
            headers: getHeaders(),
        })

        return handleResponse(response);

    }
    ,
    // 7. Get Specific Subject Lessonlist 
    lessonListSpecificSubject: async (id) => {
        const response = await fetch(`${BASE_URL}/subjects/${id}/lessonlist`, {
            method: 'GET',
            headers: getHeaders(),
        })

        return handleResponse(response)
    },

    // 8. Get lessonById for lessonView Page
    lessonView: async(id) => {
        const response = await fetch(`${BASE_URL}/lessons/${id}`,{
            method: 'GET',
            headers: getHeaders(),
        })

        return handleResponse(response)
    }




};