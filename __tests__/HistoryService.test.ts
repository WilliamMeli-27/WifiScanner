import {NativeModules} from 'react-native';

NativeModules.WifiModule = {
  scanReseaux: jest.fn(),
  connecter: jest.fn(),
  getHistorique: jest.fn(),
  reseauActuel: jest.fn(),
  addListener: jest.fn(),
  removeListeners: jest.fn(),
};

import {store} from '../src/store';
import {HistoryService} from '../src/services/HistoryService';
import {WifiBridge} from '../src/bridge/WifiBridge';
import type {WifiHistory} from '../src/types/wifi.types';

jest.mock('../src/bridge/WifiBridge', () => ({
  WifiBridge: {
    getHistorique: jest.fn(),
    scanReseaux: jest.fn(),
    connecter: jest.fn(),
    reseauActuel: jest.fn(),
  },
  WifiEvents: {
    surScanTermine: jest.fn(() => ({remove: jest.fn()})),
    surChangementConnexion: jest.fn(() => ({remove: jest.fn()})),
    surReseauPerdu: jest.fn(() => ({remove: jest.fn()})),
  },
}));

const mockedBridge = WifiBridge as jest.Mocked<typeof WifiBridge>;

const sampleHistory: WifiHistory[] = [
  {
    id: '1',
    ssid: 'TestNet',
    bssid: 'aa:bb:cc:dd:ee:ff',
    security: 'WPA2',
    connectedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    ssid: 'OtherNet',
    bssid: '11:22:33:44:55:66',
    security: 'OPEN',
    connectedAt: '2025-01-02T00:00:00.000Z',
  },
];

beforeEach(() => {
  jest.clearAllMocks();
  store.dispatch({type: 'history/setHistory', payload: []});
});

describe('HistoryService', () => {
  describe('charger', () => {
    it('fetches history from bridge and dispatches to store', async () => {
      mockedBridge.getHistorique.mockResolvedValue(sampleHistory);

      const result = await HistoryService.charger();

      expect(mockedBridge.getHistorique).toHaveBeenCalledTimes(1);
      expect(result).toEqual(sampleHistory);
      expect(store.getState().history.entries).toEqual(sampleHistory);
    });

    it('dispatches empty array when bridge returns empty', async () => {
      mockedBridge.getHistorique.mockResolvedValue([]);

      const result = await HistoryService.charger();

      expect(result).toEqual([]);
      expect(store.getState().history.entries).toEqual([]);
    });

    it('propagates errors from bridge', async () => {
      mockedBridge.getHistorique.mockRejectedValue(
        new Error('History fetch failed'),
      );

      await expect(HistoryService.charger()).rejects.toThrow(
        'History fetch failed',
      );
    });
  });
});
