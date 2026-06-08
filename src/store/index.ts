import { configureStore } from '@reduxjs/toolkit'
import wifiReducer    from './wifiSlice'
import historyReducer from './historySlice'

export const store = configureStore({
  reducer: {
    wifi:    wifiReducer,
    history: historyReducer,
  },
})

export type RootState    = ReturnType<typeof store.getState>
export type AppDispatch  = typeof store.dispatch