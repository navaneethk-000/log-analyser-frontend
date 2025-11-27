import { createSlice } from '@reduxjs/toolkit'

export const logSlice = createSlice({
    name: 'logs',
    initialState: {
        logs: [],
        data: [],
        page: 1,
    },
    reducers: {
        setLogs: (state, action) => {
            console.log(action, "action")
            state.logs = action.payload
        },
        setFilter: (state, action) => {
            console.log(action, "this is action for filter");
            state.filters = action.payload;
        },

    }
})

// Action creators are generated for each case reducer function
export const { setLogs } = logSlice.actions

export default logSlice.reducer