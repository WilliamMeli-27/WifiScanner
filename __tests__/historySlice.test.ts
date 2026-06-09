import historyReducer, {
  setHistory,
  addEntry,
} from '../src/store/historySlice';
import type {WifiHistory} from '../src/types/wifi.types';

const sampleEntry: WifiHistory = {
  id: '1',
  ssid: 'TestNet',
  bssid: 'aa:bb:cc:dd:ee:ff',
  security: 'WPA2',
  connectedAt: '2025-01-01T00:00:00.000Z',
};

describe('historySlice reducer', () => {
  it('returns the initial state', () => {
    expect(historyReducer(undefined, {type: 'unknown'})).toEqual({
      entries: [],
    });
  });

  describe('setHistory', () => {
    it('replaces entire history', () => {
      const entries: WifiHistory[] = [
        sampleEntry,
        {...sampleEntry, id: '2', ssid: 'OtherNet'},
      ];
      const state = historyReducer(undefined, setHistory(entries));
      expect(state.entries).toEqual(entries);
      expect(state.entries).toHaveLength(2);
    });

    it('clears history when set to empty array', () => {
      const withEntries = historyReducer(undefined, setHistory([sampleEntry]));
      const state = historyReducer(withEntries, setHistory([]));
      expect(state.entries).toEqual([]);
    });
  });

  describe('addEntry', () => {
    it('prepends a new entry to the list', () => {
      const existing = historyReducer(undefined, setHistory([sampleEntry]));
      const newEntry: WifiHistory = {
        ...sampleEntry,
        id: '2',
        ssid: 'NewNet',
      };
      const state = historyReducer(existing, addEntry(newEntry));

      expect(state.entries).toHaveLength(2);
      expect(state.entries[0].ssid).toBe('NewNet');
      expect(state.entries[1].ssid).toBe('TestNet');
    });

    it('adds to empty list', () => {
      const state = historyReducer(undefined, addEntry(sampleEntry));
      expect(state.entries).toHaveLength(1);
      expect(state.entries[0]).toEqual(sampleEntry);
    });
  });
});
