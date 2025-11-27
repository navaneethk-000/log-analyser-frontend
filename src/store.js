import { configureStore } from '@reduxjs/toolkit'
import logsReducer from './slices/logSlice'
import dataReducer from './slices/dataSlice'

export default configureStore({
    reducer: {
        logs: logsReducer,
        data: dataReducer,
    }
})