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
import {WifiService} from '../src/services/WifiService';
import {WifiBridge} from '../src/bridge/WifiBridge';
import type {WifiNetwork} from '../src/types/wifi.types';

jest.mock('../src/bridge/WifiBridge', () => ({
  WifiBridge: {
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

const sampleNetworks: WifiNetwork[] = [
  {
    ssid: 'Net1',
    bssid: 'aa:bb:cc:dd:ee:ff',
    signal: -50,
    security: 'WPA2',
    frequency: 5000,
    isConnected: false,
    isKnown: true,
  },
];

beforeEach(() => {
  jest.clearAllMocks();
  // Reset store state between tests
  store.dispatch({type: 'wifi/setScanning', payload: false});
  store.dispatch({type: 'wifi/setErreur', payload: null});
  store.dispatch({type: 'wifi/setReseaux', payload: []});
});

describe('WifiService', () => {
  describe('scanner', () => {
    it('dispatches scanning state, calls bridge, and stores results', async () => {
      mockedBridge.scanReseaux.mockResolvedValue(sampleNetworks);

      const result = await WifiService.scanner();

      expect(mockedBridge.scanReseaux).toHaveBeenCalledTimes(1);
      expect(result).toEqual(sampleNetworks);

      const state = store.getState().wifi;
      expect(state.reseaux).toEqual(sampleNetworks);
      expect(state.scanning).toBe(false);
      expect(state.erreur).toBeNull();
    });

    it('skips scan when already scanning', async () => {
      store.dispatch({type: 'wifi/setScanning', payload: true});

      const result = await WifiService.scanner();

      expect(mockedBridge.scanReseaux).not.toHaveBeenCalled();
      expect(result).toEqual([]);
    });

    it('dispatches error and rethrows on failure', async () => {
      const error = new Error('Scan failure');
      mockedBridge.scanReseaux.mockRejectedValue(error);

      await expect(WifiService.scanner()).rejects.toThrow('Scan failure');

      const state = store.getState().wifi;
      expect(state.erreur).toBe('Scan failure');
      expect(state.scanning).toBe(false);
    });

    it('sets scanning to false in the finally block even on error', async () => {
      mockedBridge.scanReseaux.mockRejectedValue(new Error('fail'));

      try {
        await WifiService.scanner();
      } catch {
        // expected
      }

      expect(store.getState().wifi.scanning).toBe(false);
    });
  });

  describe('connecter', () => {
    it('delegates to WifiBridge.connecter', async () => {
      mockedBridge.connecter.mockResolvedValue(true);

      const result = await WifiService.connecter('TestNet', 'pass123');

      expect(mockedBridge.connecter).toHaveBeenCalledWith('TestNet', 'pass123');
      expect(result).toBe(true);
    });
  });

  describe('reseauActuel', () => {
    it('delegates to WifiBridge.reseauActuel', async () => {
      const network: WifiNetwork = {
        ssid: 'Current',
        bssid: '11:22:33:44:55:66',
        signal: -45,
        security: 'WPA2',
        frequency: 5000,
        isConnected: true,
        isKnown: true,
      };
      mockedBridge.reseauActuel.mockResolvedValue(network);

      const result = await WifiService.reseauActuel();
      expect(result).toEqual(network);
    });
  });
});
