import { configureStore } from '@reduxjs/toolkit';
import authReducer, { setUser, clearAuth } from './authSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});

if (typeof window !== 'undefined') {
    const syncAuthFromStorage = () => {
        try {
            const token = localStorage.getItem('sasnaka_token');
            if (!token) {
                store.dispatch(clearAuth());
                return;
            }
            const cached = localStorage.getItem('sasnaka_user');
            if (cached) {
                store.dispatch(setUser(JSON.parse(cached)));
            }
        } catch {
            // ignore storage parse errors
        }
    };

    window.addEventListener('sasnaka_user_updated', syncAuthFromStorage);
    window.addEventListener('sasnaka_auth_cleared', () => {
        store.dispatch(clearAuth());
    });
    window.addEventListener('storage', (e) => {
        if (e.key === 'sasnaka_token' || e.key === 'sasnaka_user') {
            syncAuthFromStorage();
        }
    });
}

export default store;
