import wifiReducer, {
  setReseaux,
  setScanning,
  setErreur,
} from '../src/store/wifiSlice';
import type {ScanState, WifiNetwork} from '../src/types/wifi.types';

const initialState: ScanState = {
  reseaux: [],
  scanning: false,
  lastScan: null,
  erreur: null,
};

const sampleNetwork: WifiNetwork = {
  ssid: 'TestNet',
  bssid: 'aa:bb:cc:dd:ee:ff',
  signal: -55,
  security: 'WPA2',
  frequency: 5000,
  isConnected: false,
  isKnown: true,
};

describe('wifiSlice reducer', () => {
  it('returns the initial state', () => {
    expect(wifiReducer(undefined, {type: 'unknown'})).toEqual(initialState);
  });

  describe('setReseaux', () => {
    it('stores networks and sets lastScan timestamp', () => {
      const networks = [sampleNetwork];
      const state = wifiReducer(initialState, setReseaux(networks));

      expect(state.reseaux).toEqual(networks);
      expect(state.lastScan).not.toBeNull();
      expect(state.erreur).toBeNull();
    });

    it('clears previous error when networks are set', () => {
      const withError: ScanState = {...initialState, erreur: 'some error'};
      const state = wifiReducer(withError, setReseaux([sampleNetwork]));

      expect(state.erreur).toBeNull();
    });

    it('handles empty array', () => {
      const state = wifiReducer(initialState, setReseaux([]));
      expect(state.reseaux).toEqual([]);
      expect(state.lastScan).not.toBeNull();
    });
  });

  describe('setScanning', () => {
    it('sets scanning to true', () => {
      const state = wifiReducer(initialState, setScanning(true));
      expect(state.scanning).toBe(true);
    });

    it('sets scanning to false', () => {
      const scanningState: ScanState = {...initialState, scanning: true};
      const state = wifiReducer(scanningState, setScanning(false));
      expect(state.scanning).toBe(false);
    });
  });

  describe('setErreur', () => {
    it('sets error message and stops scanning', () => {
      const scanningState: ScanState = {...initialState, scanning: true};
      const state = wifiReducer(scanningState, setErreur('Network error'));

      expect(state.erreur).toBe('Network error');
      expect(state.scanning).toBe(false);
    });

    it('clears error when set to null', () => {
      const withError: ScanState = {...initialState, erreur: 'old error'};
      const state = wifiReducer(withError, setErreur(null));

      expect(state.erreur).toBeNull();
      expect(state.scanning).toBe(false);
    });
  });
});
