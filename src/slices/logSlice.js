import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const makeArrayFromInput = (str) => (str ? String(str).split(',').map(s => s.trim()).filter(Boolean) : []);

export const fetchLogs = createAsyncThunk(
    'logs/fetchLogs',
    async ({ filters = {}, page = 0, pageSize = 10 } = {}, { rejectWithValue }) => {
        try {
            const payload = {
                level: filters.level || [],
                component: filters.component || [],
                host: filters.host || [],
                request_id: makeArrayFromInput(filters.requestid || filters.request_id || ""),
                startTime: filters.startTime ? (new Date(filters.startTime)).toISOString() : "",
                endTime: filters.endTime ? (new Date(filters.endTime)).toISOString() : ""
            };

            const response = await axios.post(
                'http://localhost:8080/filter',
                payload,
                {
                    headers: { "Content-Type": "application/json" },
                    params: { page, pageSize }
                }
            );

            const entries = Array.isArray(response.data.entries) ? response.data.entries : [];

            const rows = entries.map((e, index) => ({
                id: page * pageSize + index + 1,
                timestamp: e.TimeStamp ?? e.timestamp ?? "",
                level: e.Level?.Level ?? e.level ?? "",
                component: e.Component?.Component ?? e.component ?? "",
                host: e.Host?.Host ?? e.host ?? "",
                requestid: e.RequestID ?? e.requestid ?? "",
                message: e.Message ?? e.message ?? ""
            }));

            const total = response.data.total_count ?? response.data.total ?? 0;

            return { rows, total };
        } catch (err) {
            const payload = err.response?.data ?? { message: err.message };
            return rejectWithValue(payload);
        }
    }
);

const logSlice = createSlice({
    name: 'logs',
    initialState: {
        logs: [],
        loading: false,
        error: null,
        total: 0,
        filters: {},
    },
    reducers: {
        setFilters: (state, action) => {
            state.filters = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLogs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLogs.fulfilled, (state, action) => {
                state.loading = false;
                state.logs = action.payload.rows;
                state.total = action.payload.total;
            })
            .addCase(fetchLogs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error?.message;
            });
    }
});

export const { setFilters } = logSlice.actions;
export default logSlice.reducer;
