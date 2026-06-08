import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import { HistoryService } from '../services/HistoryService'

export const useWifiHistory = () => {
  const entries = useSelector((s: RootState) => s.history.entries)

  useEffect(() => { HistoryService.charger() }, [])

  return { entries }
}