import {
  getSignalStrength,
  getSignalPercent,
  formatFrequency,
  buildQrData,
} from '../src/types/wifi.types';

describe('getSignalStrength', () => {
  it('returns excellent for dBm >= -50', () => {
    expect(getSignalStrength(-30)).toBe('excellent');
    expect(getSignalStrength(-50)).toBe('excellent');
  });

  it('returns bon for dBm >= -60', () => {
    expect(getSignalStrength(-51)).toBe('bon');
    expect(getSignalStrength(-60)).toBe('bon');
  });

  it('returns moyen for dBm >= -70', () => {
    expect(getSignalStrength(-61)).toBe('moyen');
    expect(getSignalStrength(-70)).toBe('moyen');
  });

  it('returns faible for dBm < -70', () => {
    expect(getSignalStrength(-71)).toBe('faible');
    expect(getSignalStrength(-90)).toBe('faible');
    expect(getSignalStrength(-100)).toBe('faible');
  });
});

describe('getSignalPercent', () => {
  it('returns 100 for max signal (-30 dBm)', () => {
    expect(getSignalPercent(-30)).toBe(100);
  });

  it('returns 0 for min signal (-100 dBm)', () => {
    expect(getSignalPercent(-100)).toBe(0);
  });

  it('clamps above max to 100', () => {
    expect(getSignalPercent(-10)).toBe(100);
  });

  it('clamps below min to 0', () => {
    expect(getSignalPercent(-120)).toBe(0);
  });

  it('returns correct midpoint value', () => {
    // -65 dBm: ((−65 − (−100)) / (−30 − (−100))) * 100 = (35/70)*100 = 50
    expect(getSignalPercent(-65)).toBe(50);
  });
});

describe('formatFrequency', () => {
  it('returns "5 GHz" for 5000', () => {
    expect(formatFrequency(5000)).toBe('5 GHz');
  });

  it('returns "2.4 GHz" for 2400', () => {
    expect(formatFrequency(2400)).toBe('2.4 GHz');
  });
});

describe('buildQrData', () => {
  it('builds WPA QR string for WPA2 security', () => {
    expect(buildQrData('MyNet', 'pass123', 'WPA2')).toBe(
      'WIFI:S:MyNet;T:WPA;P:pass123;;',
    );
  });

  it('builds WPA QR string for WPA security', () => {
    expect(buildQrData('MyNet', 'pass123', 'WPA')).toBe(
      'WIFI:S:MyNet;T:WPA;P:pass123;;',
    );
  });

  it('builds WPA QR string for WEP security', () => {
    expect(buildQrData('MyNet', 'pass123', 'WEP')).toBe(
      'WIFI:S:MyNet;T:WPA;P:pass123;;',
    );
  });

  it('builds nopass QR string for OPEN security', () => {
    expect(buildQrData('FreeWifi', '', 'OPEN')).toBe(
      'WIFI:S:FreeWifi;T:nopass;P:;;',
    );
  });

  it('handles special characters in SSID and password', () => {
    expect(buildQrData('My;Net', 'p:a;s\\s', 'WPA2')).toBe(
      'WIFI:S:My;Net;T:WPA;P:p:a;s\\s;;',
    );
  });
});
