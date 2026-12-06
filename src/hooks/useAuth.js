import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getToken, isTokenValid, getCachedUser } from '../utils/auth';
import { selectCurrentUser } from '../store/authSlice';

export default function useAuth() {
    const reduxUser = useSelector(selectCurrentUser);
    const [isLoggedIn, setIsLoggedIn] = useState(() => isTokenValid(getToken()));

    useEffect(() => {
        const sync = () => {
            setIsLoggedIn(isTokenValid(getToken()));
        };
        window.addEventListener("storage", sync);
        window.addEventListener("sasnaka_user_updated", sync);
        window.addEventListener("sasnaka_auth_cleared", sync);
        return () => {
            window.removeEventListener("storage", sync);
            window.removeEventListener("sasnaka_user_updated", sync);
            window.removeEventListener("sasnaka_auth_cleared", sync);
        };
    }, []);

    return { isLoggedIn, user: reduxUser || getCachedUser() };
}
