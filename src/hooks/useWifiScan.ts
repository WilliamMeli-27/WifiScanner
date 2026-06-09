// src/hooks/useWifiScan.ts
import { useCallback }   from 'react'
import { useSelector }   from 'react-redux'
import { RootState }     from '../store'
import { WifiService }   from '../services/WifiService'
import { WifiEvents }    from '../bridge/WifiBridge'
import { useEffect }     from 'react'

export const useWifiScan = () => {

  const { reseaux, scanning, erreur } =
    useSelector((s: RootState) => s.wifi)

  const scanner = useCallback(async () => {
    try { await WifiService.scanner() }
    catch { /* géré dans le service */ }
  }, [])

  useEffect(() => {
    // ✅ Écouter l'événement SCAN_COMPLETE UNIQUEMENT pour log/UI
    // ❌ NE PAS relancer scanner() depuis l'événement (boucle infinie!)
    const sub = WifiEvents.surScanTermine((_data) => {
      if (__DEV__) console.log('[useWifiScan] SCAN_COMPLETE')
    })
    return () => { sub.remove() }
  }, [])

  return { reseaux, scanning, erreur, scanner }
}