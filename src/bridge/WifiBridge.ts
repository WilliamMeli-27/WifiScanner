import { NativeModules, NativeEventEmitter, Platform } from 'react-native'
import { WifiNetwork } from '../types/wifi.types'

const { WifiModule } = NativeModules

// Vérification que le module natif est bien chargé
if (!WifiModule) {
  throw new Error(
    'WifiModule natif non trouvé. ' +
    'Vérifie que le module est bien enregistré dans Android/iOS'
  )
}

const emitter = new NativeEventEmitter(WifiModule)

// ── API exposée à TypeScript ─────────────────────────
export const WifiBridge = {

  // Scanner les réseaux
  scanReseaux: async (): Promise<WifiNetwork[]> => {
    const raw = await WifiModule.scanReseaux()
    return raw.map(normaliserReseau)
  },

  // Se connecter à un réseau
  connecter: async (ssid: string, password: string): Promise<boolean> => {
    return await WifiModule.connecter(ssid, password)
  },

  // Écouter les événements natifs
  surScanTermine: (callback: (reseaux: WifiNetwork[]) => void) => {
    return emitter.addListener('SCAN_COMPLETE', callback)
  },

  surChangementConnexion: (callback: (reseau: WifiNetwork) => void) => {
    return emitter.addListener('CONNECTION_CHANGED', callback)
  },
}

// Normalise les données venant du natif
const normaliserReseau = (raw: any): WifiNetwork => ({
  ssid:        raw.ssid        || 'Réseau inconnu',
  bssid:       raw.bssid       || '',
  signal:      raw.signal      || -100,
  security:    raw.security?.includes('WPA2') ? 'WPA2'
             : raw.security?.includes('WPA')  ? 'WPA'
             : raw.security?.includes('WEP')  ? 'WEP'
             : 'OPEN',
  frequency:   raw.frequency > 4000 ? 5000 : 2400,
  isConnected: raw.isConnected || false,
  isKnown:     raw.isKnown     || false,
})