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

export const { setLogs } = dataSlice.actions

export default dataSlice.reducer