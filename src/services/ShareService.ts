import { Share } from 'react-native'
import { buildQrData } from '../types/wifi.types'

export const ShareService = {
  genererQr: (ssid: string, password: string, security: any) =>
    buildQrData(ssid, password, security),

  partagerTexte: async (ssid: string, password: string) => {
    try {
      await Share.share({
        message: `WiFi : ${ssid}\nMot de passe : ${password}`,
        title:   `Partage WiFi — ${ssid}`,
      })
    } catch (e: any) {
      console.error('[ShareService] Erreur de partage:', e.message)
      throw e
    }
  },
}