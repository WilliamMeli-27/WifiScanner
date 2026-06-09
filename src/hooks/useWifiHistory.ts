import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import { HistoryService } from '../services/HistoryService'

export const useWifiHistory = () => {
  const entries = useSelector((s: RootState) => s.history.entries)
  const [erreur, setErreur] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        await HistoryService.charger()
      } catch (e: any) {
        if (mounted) {
          setErreur(e.message || 'Erreur lors du chargement de l\'historique')
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return { entries, erreur, loading }
}