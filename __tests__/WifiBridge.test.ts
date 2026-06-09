import {NativeModules} from 'react-native';

const mockScanReseaux = jest.fn();
const mockConnecter = jest.fn();
const mockGetHistorique = jest.fn();
const mockReseauActuel = jest.fn();

NativeModules.WifiModule = {
  scanReseaux: mockScanReseaux,
  connecter: mockConnecter,
  getHistorique: mockGetHistorique,
  reseauActuel: mockReseauActuel,
  addListener: jest.fn(),
  removeListeners: jest.fn(),
};

// Must import after setting up NativeModules
const {WifiBridge} = require('../src/bridge/WifiBridge');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('WifiBridge', () => {
  describe('scanReseaux', () => {
    it('maps raw native results to WifiNetwork objects', async () => {
      mockScanReseaux.mockResolvedValue([
        {
          ssid: 'TestNet',
          bssid: 'aa:bb:cc:dd:ee:ff',
          signal: -45,
          security: 'WPA2',
          frequency: 5200,
          isConnected: true,
          isKnown: true,
        },
      ]);

      const result = await WifiBridge.scanReseaux();

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        ssid: 'TestNet',
        bssid: 'aa:bb:cc:dd:ee:ff',
        signal: -45,
        security: 'WPA2',
        frequency: 5000,
        isConnected: true,
        isKnown: true,
      });
    });

    it('normalizes frequency > 4000 to 5000', async () => {
      mockScanReseaux.mockResolvedValue([
        {ssid: 'Hi5G', frequency: 5800},
      ]);

      const result = await WifiBridge.scanReseaux();
      expect(result[0].frequency).toBe(5000);
    });

    it('normalizes frequency <= 4000 to 2400', async () => {
      mockScanReseaux.mockResolvedValue([
        {ssid: 'Lo2G', frequency: 2437},
      ]);

      const result = await WifiBridge.scanReseaux();
      expect(result[0].frequency).toBe(2400);
    });

    it('applies defaults for missing fields', async () => {
      mockScanReseaux.mockResolvedValue([{}]);

      const result = await WifiBridge.scanReseaux();
      expect(result[0]).toEqual({
        ssid: 'Inconnu',
        bssid: '',
        signal: -100,
        security: 'OPEN',
        frequency: 2400,
        isConnected: false,
        isKnown: false,
      });
    });

    it('returns empty array when no networks detected', async () => {
      mockScanReseaux.mockResolvedValue([]);
      const result = await WifiBridge.scanReseaux();
      expect(result).toEqual([]);
    });

    it('returns empty array when native returns null', async () => {
      mockScanReseaux.mockResolvedValue(null);
      const result = await WifiBridge.scanReseaux();
      expect(result).toEqual([]);
    });

    it('propagates errors from native module', async () => {
      mockScanReseaux.mockRejectedValue(new Error('Scan failed'));
      await expect(WifiBridge.scanReseaux()).rejects.toThrow('Scan failed');
    });
  });

  describe('connecter', () => {
    it('delegates to native module and returns result', async () => {
      mockConnecter.mockResolvedValue(true);
      const result = await WifiBridge.connecter('TestNet', 'pass123');

      expect(mockConnecter).toHaveBeenCalledWith('TestNet', 'pass123');
      expect(result).toBe(true);
    });
  });

  describe('getHistorique', () => {
    it('maps raw history entries', async () => {
      mockGetHistorique.mockResolvedValue([
        {
          id: 42,
          ssid: 'TestNet',
          bssid: 'aa:bb:cc:dd:ee:ff',
          security: 'WPA2',
          connectedAt: 1700000000,
        },
      ]);

      const result = await WifiBridge.getHistorique();

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        id: '42',
        ssid: 'TestNet',
        bssid: 'aa:bb:cc:dd:ee:ff',
        security: 'WPA2',
        connectedAt: '1700000000',
      });
    });

    it('applies defaults for missing bssid and security', async () => {
      mockGetHistorique.mockResolvedValue([
        {id: 1, ssid: 'Net', connectedAt: 123},
      ]);

      const result = await WifiBridge.getHistorique();
      expect(result[0].bssid).toBe('');
      expect(result[0].security).toBe('WPA2');
    });
  });

  describe('reseauActuel', () => {
    it('maps current network data', async () => {
      mockReseauActuel.mockResolvedValue({
        ssid: 'Current',
        bssid: '11:22:33:44:55:66',
        signal: -50,
        security: 'WPA2',
      });

      const result = await WifiBridge.reseauActuel();

      expect(result).toEqual({
        ssid: 'Current',
        bssid: '11:22:33:44:55:66',
        signal: -50,
        security: 'WPA2',
        frequency: 2400,
        isConnected: true,
        isKnown: true,
      });
    });

    it('applies defaults for missing fields', async () => {
      mockReseauActuel.mockResolvedValue({ssid: 'Net'});

      const result = await WifiBridge.reseauActuel();
      expect(result!.bssid).toBe('');
      expect(result!.signal).toBe(-65);
      expect(result!.security).toBe('WPA2');
    });

    it('returns null when no current network', async () => {
      mockReseauActuel.mockResolvedValue(null);
      const result = await WifiBridge.reseauActuel();
      expect(result).toBeNull();
    });
  });
});
