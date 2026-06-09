import { useState } from 'react'
import { WifiService }  from '../services/WifiService'
import { HistoryService } from '../services/HistoryService'
import { ConnectStatus } from '../types/wifi.types'

export const useWifiConnect = () => {
  const [status, setStatus] = useState<ConnectStatus>('idle')
  const [erreur, setErreur] = useState<string | null>(null)

  const connecter = async (ssid: string, password: string) => {
    setStatus('connecting')
    setErreur(null)
    try {
      await WifiService.connecter(ssid, password)
      setStatus('connected')
    } catch (e: any) {
      setStatus('error')
      setErreur(e.message || 'Erreur de connexion')
      return
    }

    // Refresh history separately — a failure here should not
    // override the successful connection status.
    try {
      await HistoryService.charger()
    } catch (e: any) {
      console.warn('[useWifiConnect] Échec du rafraîchissement historique:', e.message)
    }
  }

  const reset = () => { setStatus('idle'); setErreur(null) }

  return { connecter, status, erreur, reset }
}