import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { WifiHistory } from '../types/wifi.types'

interface HistoryState {
  entries: WifiHistory[]
}

const initialState: HistoryState = {
  entries: [],
}

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    setHistory: (s: HistoryState, a: PayloadAction<WifiHistory[]>) => {
      s.entries = a.payload
    },
    addEntry: (s: HistoryState, a: PayloadAction<WifiHistory>) => {
      s.entries.unshift(a.payload)
    },
  },
})

export const { setHistory, addEntry } = historySlice.actions
export default historySlice.reducer