import { Share } from 'react-native'
import { buildQrData } from '../types/wifi.types'

export const ShareService = {
  genererQr: (ssid: string, password: string, security: any) =>
    buildQrData(ssid, password, security),

  partagerTexte: async (ssid: string, password: string) => {
    await Share.share({
      message: `WiFi : ${ssid}\nMot de passe : ${password}`,
      title:   `Partage WiFi — ${ssid}`,
    })
  },
}