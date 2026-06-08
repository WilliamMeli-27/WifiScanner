import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { WifiNetwork, ScanState }     from '../types/wifi.types'

const initialState: ScanState = {
  reseaux:    [],
  scanning:   false,
  lastScan:   null,
  erreur:     null,
}

const wifiSlice = createSlice({
  name: 'wifi',
  initialState,
  reducers: {
    setReseaux:   (s: ScanState, a: PayloadAction<WifiNetwork[]>) => {
      s.reseaux  = a.payload
      s.lastScan = new Date().toISOString()
      s.erreur   = null
    },
    setScanning:  (s: ScanState, a: PayloadAction<boolean>) => {
      s.scanning = a.payload
    },
    setErreur:    (s: ScanState, a: PayloadAction<string | null>) => {
      s.erreur   = a.payload
      s.scanning = false
    },
  },
})

export const { setReseaux, setScanning, setErreur } = wifiSlice.actions
export default wifiSlice.reducer