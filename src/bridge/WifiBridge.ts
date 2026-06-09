import { NativeModules } from 'react-native'
import { WifiNetwork, WifiHistory } from '../types/wifi.types'
export { WifiEvents } from './WifiEvents'

const { WifiModule } = NativeModules

if (!WifiModule) {
  console.warn(
    '[WifiBridge] WifiModule introuvable.\n' +
    '→ Android : vérifier WifiPackage dans MainApplication\n' +
    '→ iOS : vérifier WifiModule.m et rebuild'
  )
}

const activeWifiModule = WifiModule || {
  scanReseaux: async () => [
    //{ ssid: 'Quantum_Core_Alpha', bssid: '00:11:22:33:44:55', signal: -45, security: 'WPA2', frequency: 5000, isConnected: true, isKnown: true },
    //{ ssid: 'Neural_Link_99', bssid: '66:77:88:99:aa:bb', signal: -65, security: 'WPA2', frequency: 2400, isConnected: false, isKnown: true },
    //{ ssid: 'Public_Terminal_B', bssid: 'cc:dd:ee:ff:00:11', signal: -75, security: 'OPEN', frequency: 2400, isConnected: false, isKnown: false }
  ],
  connecter: async (_ssid: string, _password: string) => true,
  getHistorique: async () => [
    { id: '', ssid: '', bssid: '', security: '', connectedAt: new Date().getTime() }
  ],
  reseauActuel: async () => ({ ssid: '', bssid: '', signal: -100, security: 'OPEN' })
}

export const WifiBridge = {

  scanReseaux: async (): Promise<WifiNetwork[]> => {
    console.log('[WifiBridge] scanReseaux() appelé')
    try {
      const raw: any[] = await activeWifiModule.scanReseaux()
      console.log('[WifiBridge] scanReseaux() résultats bruts:', raw)
      
      if (!raw || raw.length === 0) {
        console.warn('[WifiBridge] Aucun réseau détecté')
        return []
      }

      const mapped = raw.map(r => ({
        ssid:        r.ssid        ?? 'Inconnu',
        bssid:       r.bssid       ?? '',
        signal:      r.signal      ?? -100,
        security:    r.security    ?? 'OPEN',
        frequency:   (r.frequency > 4000 ? 5000 : 2400) as (2400 | 5000),
        isConnected: r.isConnected ?? false,
        isKnown:     r.isKnown     ?? false,
      })) as WifiNetwork[]
      
      console.log('[WifiBridge] scanReseaux() mappés:', mapped.length, 'réseaux')
      return mapped
    } catch (e: any) {
      console.error('[WifiBridge] scanReseaux() erreur:', e.message)
      throw e
    }
  },

  connecter: async (ssid: string, password: string): Promise<boolean> => {
    console.log('[WifiBridge] connecter() appelé pour:', ssid)
    try {
      const result = await activeWifiModule.connecter(ssid, password)
      console.log('[WifiBridge] connecter() résultat:', result)
      return result
    } catch (e: any) {
      console.error('[WifiBridge] connecter() erreur:', e.message)
      throw e
    }
  },

  getHistorique: async (): Promise<WifiHistory[]> => {
    console.log('[WifiBridge] getHistorique() appelé')
    try {
      const raw: any[] = await activeWifiModule.getHistorique()
      if (!raw) {
        console.warn('[WifiBridge] getHistorique() a retourné null/undefined')
        return []
      }
      const mapped = raw.map(r => ({
        id:          String(r.id),
        ssid:        r.ssid,
        bssid:       r.bssid     ?? '',
        security:    r.security  ?? 'WPA2',
        connectedAt: String(r.connectedAt),
      }))
      console.log('[WifiBridge] getHistorique() résultats:', mapped.length, 'entrées')
      return mapped
    } catch (e: any) {
      console.error('[WifiBridge] getHistorique() erreur:', e.message)
      throw e
    }
  },

  reseauActuel: async (): Promise<WifiNetwork | null> => {
    console.log('[WifiBridge] reseauActuel() appelé')
    try {
      const raw = await activeWifiModule.reseauActuel()
      if (!raw) {
        console.log('[WifiBridge] reseauActuel() aucun réseau actuel')
        return null
      }
      return {
        ssid:        raw.ssid,
        bssid:       raw.bssid    ?? '',
        signal:      raw.signal   ?? -65,
        security:    raw.security ?? 'WPA2',
        frequency:   2400,
        isConnected: true,
        isKnown:     true,
      }
    } catch (e: any) {
      console.error('[WifiBridge] reseauActuel() erreur:', e.message)
      throw e
    }
  },
}