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
    console.log('[WifiService] Connexion à:', ssid)
    try {
      const result = await WifiBridge.connecter(ssid, password)
      console.log('[WifiService] Connexion réussie:', ssid)
      return result
    } catch (e: any) {
      const message = e.message || 'Erreur inconnue lors de la connexion'
      console.error('[WifiService] Erreur connexion:', message)
      throw e
    }
  },

  reseauActuel: async () => {
    try {
      return await WifiBridge.reseauActuel()
    } catch (e: any) {
      console.error('[WifiService] Erreur reseauActuel:', e.message)
      throw e
    }
  },
}