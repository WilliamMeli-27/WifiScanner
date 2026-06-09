import {NativeModules} from 'react-native';

const mockAddListener = jest.fn(() => ({remove: jest.fn()}));

NativeModules.WifiModule = {
  scanReseaux: jest.fn(),
  connecter: jest.fn(),
  getHistorique: jest.fn(),
  reseauActuel: jest.fn(),
  addListener: mockAddListener,
  removeListeners: jest.fn(),
};

// Must require after setting up NativeModules
const {WifiEvents} = require('../src/bridge/WifiEvents');
const {emitter} = require('../src/bridge/WifiEvents');

describe('WifiEvents', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('surScanTermine', () => {
    it('registers a SCAN_COMPLETE listener and returns subscription', () => {
      const callback = jest.fn();
      const sub = WifiEvents.surScanTermine(callback);

      expect(sub).toBeDefined();
      expect(typeof sub.remove).toBe('function');
    });
  });

  describe('surChangementConnexion', () => {
    it('registers a CONNECTION_CHANGED listener and returns subscription', () => {
      const callback = jest.fn();
      const sub = WifiEvents.surChangementConnexion(callback);

      expect(sub).toBeDefined();
      expect(typeof sub.remove).toBe('function');
    });
  });

  describe('surReseauPerdu', () => {
    it('registers a NETWORK_LOST listener and returns subscription', () => {
      const callback = jest.fn();
      const sub = WifiEvents.surReseauPerdu(callback);

      expect(sub).toBeDefined();
      expect(typeof sub.remove).toBe('function');
    });
  });

  describe('emitter', () => {
    it('is defined', () => {
      expect(emitter).toBeDefined();
    });
  });
});
