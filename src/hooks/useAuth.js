import { useState, useEffect } from "react";
import {getToken, isTokenValid,getCachedUser} from '../utils/auth';

export default function useAuth(){
    const [isLoggedIn, setIsLoggedIn] = useState(() => isTokenValid(getToken()));
    const [user, setUser] = useState(() => getCachedUser());

    useEffect(() => {
        const sync = () => {
            setIsLoggedIn(isTokenValid(getToken()));
            setUser(getCachedUser());
        };
        window.addEventListener("storage",sync);
        return () => window.removeEventListener("storage",sync)
    },[]);
    return { isLoggedIn,user};
}