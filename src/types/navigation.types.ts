import { StackNavigationProp } from '@react-navigation/stack'
import { RouteProp }           from '@react-navigation/native'
import { WifiNetwork }         from './wifi.types'

// ── Stack principal ──────────────────────────────────
export type RootStackParams = {
  Scan:          undefined
  Connect:       { reseau: WifiNetwork }
  NetworkDetail: { reseau: WifiNetwork }
  History:       undefined
  Share:         { ssid: string; password: string }
}

// ── Props de navigation par écran ───────────────────
export type ScanNavProp    = StackNavigationProp<RootStackParams, 'Scan'>
export type ConnectNavProp = StackNavigationProp<RootStackParams, 'Connect'>
export type HistoryNavProp = StackNavigationProp<RootStackParams, 'History'>
export type ShareNavProp   = StackNavigationProp<RootStackParams, 'Share'>

// ── Props de route par écran ─────────────────────────
export type ConnectRouteProp       = RouteProp<RootStackParams, 'Connect'>
export type NetworkDetailRouteProp = RouteProp<RootStackParams, 'NetworkDetail'>
export type ShareRouteProp         = RouteProp<RootStackParams, 'Share'>