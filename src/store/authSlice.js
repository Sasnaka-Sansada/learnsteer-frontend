import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../services/api';

const readCachedUser = () => {
    try {
        const token = localStorage.getItem('sasnaka_token');
        if (!token) return null;
        const cached = localStorage.getItem('sasnaka_user');
        return cached ? JSON.parse(cached) : null;
    } catch {
        return null;
    }
};

export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchCurrentUser',
    async ({ force = false } = {}, { rejectWithValue }) => {
        try {
            const user = await api.getMe({ force });
            return user || null;
        } catch (err) {
            return rejectWithValue(err?.message || 'Failed to fetch user profile');
        }
    },
    {
        condition: ({ force = false } = {}, { getState }) => {
            const token = localStorage.getItem('sasnaka_token');
            if (!token) return false;

            const { auth } = getState();
            if (auth.status === 'loading') return false;
            if (!force && auth.user && auth.fetchedFromServer) return false;
            return true;
        },
    }
);

const initialState = {
    user: readCachedUser(),
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    fetchedFromServer: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            const payload = action.payload;
            if (payload && typeof payload === 'object' && 'user' in payload && 'fromServer' in payload) {
                state.user = payload.user;
                state.fetchedFromServer = Boolean(payload.fromServer);
            } else {
                state.user = payload;
            }
            state.status = state.user ? 'succeeded' : 'idle';
            state.error = null;
        },
        clearAuth: (state) => {
            state.user = null;
            state.status = 'idle';
            state.error = null;
            state.fetchedFromServer = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCurrentUser.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.user = action.payload;
                state.fetchedFromServer = true;
                state.error = null;
            })
            .addCase(fetchCurrentUser.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload || action.error?.message || 'Failed to load profile';
            });
    },
});

export const { setUser, clearAuth } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthFetched = (state) => state.auth.fetchedFromServer;

export default authSlice.reducer;
