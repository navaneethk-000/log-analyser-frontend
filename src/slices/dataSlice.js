import { createSlice } from '@reduxjs/toolkit'

export const dataSlice = createSlice({
    name: 'logs',
    initialState: {
        name: '',
    },
    reducers: {
        setLogs: (state, action) => {

        }
    }
})

// Action creators are generated for each case reducer function
export const { setLogs } = dataSlice.actions

export default dataSlice.reducer