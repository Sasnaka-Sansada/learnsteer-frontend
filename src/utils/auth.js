const TOKEN_KEY = "sasnaka_token";
const USER_KEY = "sasnaka_user";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}
export function isTokenValid(token){
    if(!token) return false;
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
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