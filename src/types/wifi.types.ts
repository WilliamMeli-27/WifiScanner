export type SecurityType = 'WPA2' | 'WPA' | 'WEP' | 'OPEN'

// ── Fréquence WiFi ───────────────────────────────────
export type FrequencyBand = 2400 | 5000

// ── Force du signal ──────────────────────────────────
export type SignalStrength = 'excellent' | 'bon' | 'moyen' | 'faible'

// ── Réseau WiFi détecté ──────────────────────────────
export interface WifiNetwork {
  ssid:        string
  bssid:       string
  signal:      number        // dBm (-30 excellent → -90 faible)
  security:    SecurityType
  frequency:   FrequencyBand
  isConnected: boolean
  isKnown:     boolean
}

// ── Entrée historique ────────────────────────────────
export interface WifiHistory {
  id:              string
  ssid:            string
  bssid:           string
  security:        SecurityType
  password?:       string    // chiffré localement
  connectedAt:     string
  disconnectedAt?: string
  duration?:       number    // secondes
}

// ── Payload de connexion ─────────────────────────────
export interface ConnectPayload {
  ssid:     string
  password: string
  security: SecurityType
}

// ── Payload de partage ───────────────────────────────
export interface SharePayload {
  ssid:     string
  password: string
  qrData:   string   // format WPA: WIFI:S:ssid;T:WPA;P:password;;
}

// ── État du scan ─────────────────────────────────────
export interface ScanState {
  reseaux:    WifiNetwork[]
  scanning:   boolean
  lastScan:   string | null
  erreur:     string | null
}

// ── État de connexion ────────────────────────────────
export type ConnectStatus =
  'idle' | 'connecting' | 'connected' | 'disconnecting' | 'error'

// ── Événements natifs ────────────────────────────────
export interface NativeEvent {
  SCAN_COMPLETE:        { reseaux: WifiNetwork[] }
  CONNECTION_CHANGED:   { connected: boolean; ssid?: string }
  NETWORK_LOST:         { ssid: string }
  KNOWN_NETWORK_NEARBY: { ssid: string; signal: number }
}

// ── Helpers ──────────────────────────────────────────
export const getSignalStrength = (dbm: number): SignalStrength => {
  if (dbm >= -50) return 'excellent'
  if (dbm >= -60) return 'bon'
  if (dbm >= -70) return 'moyen'
  return 'faible'
}

export const getSignalPercent = (dbm: number): number => {
  const min = -100, max = -30
  return Math.max(0, Math.min(100,
    Math.round(((dbm - min) / (max - min)) * 100)
  ))
}

export const formatFrequency = (freq: FrequencyBand): string =>
  freq === 5000 ? '5 GHz' : '2.4 GHz'

const escapeWifiField = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/:/g, '\\:').replace(/"/g, '\\"')

export const buildQrData = (ssid: string, password: string,
                             security: SecurityType): string =>
  `WIFI:S:${escapeWifiField(ssid)};T:${security === 'OPEN' ? 'nopass' : 'WPA'};P:${escapeWifiField(password)};;`