import { WifiBridge }      from '../bridge/WifiBridge'
import { store }           from '../store'
import { setHistory }      from '../store/historySlice'

export const HistoryService = {
  charger: async () => {
    try {
      const entries = await WifiBridge.getHistorique()
      store.dispatch(setHistory(entries))
      return entries
    } catch (e: any) {
      console.error('[HistoryService] Erreur lors du chargement:', e.message)
      throw e
    }
  },
}