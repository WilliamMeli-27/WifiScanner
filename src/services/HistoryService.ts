import { WifiBridge }      from '../bridge/WifiBridge'
import { store }           from '../store'
import { setHistory }      from '../store/historySlice'

export const HistoryService = {
  charger: async () => {
    const entries = await WifiBridge.getHistorique()
    store.dispatch(setHistory(entries))
    return entries
  },
}