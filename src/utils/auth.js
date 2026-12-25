const TOKEN_KEY = "sasnaka_token";
const USER_KEY = "sasnaka_user";
const PROTECTED_ROUTE_PATTERNS = [
    /^\/(?:dashboard|dash|profile|studentdashboard|subjectlist|revision|pastpapers|progress|coming-soon)$/,
    /^\/exam\/[^/]+$/,
    /^\/subjecthub\/[^/]+(?:\/lessonlist(?:\/lessonview\/[^/]+)?)?$/,
    /^\/mcq-exam(?:\/[^/]+)?$/,
];

export function isProtectedRoute(pathname) {
    return PROTECTED_ROUTE_PATTERNS.some((route) => route.test(pathname));
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}
export function isTokenValid(token){
    if(!token) return false;
    try {
        const encodedPayload = token.split('.')[1];
        const base64Payload = encodedPayload.replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(atob(base64Payload.padEnd(Math.ceil(base64Payload.length / 4) * 4, '=')));
        return !payload.exp || payload.exp * 1000 > Date.now();
    } catch {
        return false;
    }
}

export function getCachedUser(){
    try {
        const cached = localStorage.getItem(USER_KEY);
        return cached ? JSON.parse(cached) : null;
    } catch  {
        return null;
    }
}