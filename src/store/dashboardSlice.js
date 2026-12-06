import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../services/api';

const DASHBOARD_TTL_MS = 5 * 60 * 1000; // 5 minutes

export const fetchDashboard = createAsyncThunk(
    'dashboard/fetchDashboard',
    async ({ force = false } = {}, { rejectWithValue }) => {
        try {
            const data = await api.getDashboard({ force });
            return data;
        } catch (err) {
            return rejectWithValue(err?.message || 'Failed to load dashboard');
        }
    },
    {
        condition: ({ force = false } = {}, { getState }) => {
            const token = localStorage.getItem('sasnaka_token');
            if (!token) return false;

            const { dashboard } = getState();
            if (dashboard.status === 'loading') return false;
            if (
                !force &&
                dashboard.data &&
                dashboard.lastFetchedAt &&
                Date.now() - dashboard.lastFetchedAt < DASHBOARD_TTL_MS
            ) {
                return false;
            }
            return true;
        },
    }
);

const initialState = {
    data: null,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    lastFetchedAt: null,
};

const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        clearDashboard: (state) => {
            state.data = null;
            state.status = 'idle';
            state.error = null;
            state.lastFetchedAt = null;
        },
        invalidateDashboard: (state) => {
            state.lastFetchedAt = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDashboard.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchDashboard.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.data = action.payload;
                state.lastFetchedAt = Date.now();
                state.error = null;
            })
            .addCase(fetchDashboard.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload || action.error?.message || 'Failed to load dashboard';
            });
    },
});

export const { clearDashboard, invalidateDashboard } = dashboardSlice.actions;

export const selectDashboardData = (state) => state.dashboard.data;
export const selectDashboardStatus = (state) => state.dashboard.status;
export const selectDashboardError = (state) => state.dashboard.error;

export default dashboardSlice.reducer;
