export interface WifiNetwork {
  ssid:        string
  bssid:       string
  signal:      number          // dBm : -30 (excellent) → -90 (faible)
  security:    SecurityType
  frequency:   2400 | 5000    // 2.4GHz ou 5GHz
  isConnected: boolean
  isKnown:     boolean
}

export type SecurityType = 'WPA2' | 'WPA' | 'WEP' | 'OPEN'

export interface WifiHistory {
  id:            string
  ssid:          string
  bssid:         string
  security:      SecurityType
  connectedAt:   Date
  disconnectedAt?: Date
  duration?:     number       // secondes
}

export interface ConnectPayload {
  ssid:     string
  password: string
  security: SecurityType
}

export interface SharePayload {
  ssid:     string
  password: string
  qrCode:   string            // QR code encodé en base64
}

// Force du signal en catégories
export type SignalStrength = 'excellent' | 'bon' | 'moyen' | 'faible'

export const getSignalStrength = (dbm: number): SignalStrength => {
  if (dbm >= -50) return 'excellent'
  if (dbm >= -60) return 'bon'
  if (dbm >= -70) return 'moyen'
  return 'faible'
}