import { WifiBridge } from '../bridge/WifiBridge'
import { store }      from '../store'
import { setReseaux, setScanning, setErreur } from '../store/wifiSlice'
import { WifiNetwork } from '../types/wifi.types'

export const WifiService = {

  scanner: async (): Promise<WifiNetwork[]> => {

    const state = store.getState()
    if (state.wifi.scanning) {
      console.log('[WifiService] Scan déjà en cours, ignoré')
      return state.wifi.reseaux
    }

    console.log('[WifiService] Démarrage du scan...')
    store.dispatch(setScanning(true))
    store.dispatch(setErreur(null))   

    try {
      console.log('[WifiService] Appel à WifiBridge.scanReseaux()...')
      const reseaux = await WifiBridge.scanReseaux()
      console.log('[WifiService] Résultats reçus:', reseaux.length, 'réseaux')
      store.dispatch(setReseaux(reseaux))
      console.log('[WifiService] Redux mis à jour')
      return reseaux
    } catch (e: any) {
      const message = e.message || 'Erreur inconnue lors du scan'
      console.error('[WifiService] Erreur:', message)
      store.dispatch(setErreur(message))
      throw e
    } finally {
      console.log('[WifiService] Scan terminé')
      store.dispatch(setScanning(false))
    }
  },

  connecter: async (ssid: string, password: string): Promise<boolean> => {
    return WifiBridge.connecter(ssid, password)
  },

  reseauActuel: () => WifiBridge.reseauActuel(),
}