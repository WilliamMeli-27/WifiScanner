import {Share} from 'react-native';
import {ShareService} from '../src/services/ShareService';

jest.spyOn(Share, 'share').mockResolvedValue({action: Share.sharedAction});

beforeEach(() => {
  jest.clearAllMocks();
});

describe('ShareService', () => {
  describe('genererQr', () => {
    it('generates WPA QR data string', () => {
      const result = ShareService.genererQr('MyNet', 'pass123', 'WPA2');
      expect(result).toBe('WIFI:S:MyNet;T:WPA;P:pass123;;');
    });

    it('generates nopass QR data string for OPEN networks', () => {
      const result = ShareService.genererQr('FreeWifi', '', 'OPEN');
      expect(result).toBe('WIFI:S:FreeWifi;T:nopass;P:;;');
    });
  });

  describe('partagerTexte', () => {
    it('calls Share.share with correct message and title', async () => {
      await ShareService.partagerTexte('MyNet', 'secret');

      expect(Share.share).toHaveBeenCalledWith({
        message: 'WiFi : MyNet\nMot de passe : secret',
        title: 'Partage WiFi — MyNet',
      });
    });

    it('handles empty password', async () => {
      await ShareService.partagerTexte('OpenNet', '');

      expect(Share.share).toHaveBeenCalledWith({
        message: 'WiFi : OpenNet\nMot de passe : ',
        title: 'Partage WiFi — OpenNet',
      });
    });
  });
});
