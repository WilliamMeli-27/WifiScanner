import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

const { WifiScannerModule } = NativeModules;

export interface WifiNetwork {
  ssid: string;
  bssid?: string;
  signalStrength?: number;
  connected?: boolean;
}

export const WifiModule = {
  requestPermission: (): Promise<string> => {
    if (Platform.OS !== 'ios') return Promise.resolve('not_ios');
    return WifiScannerModule.requestLocationPermission();
  },

  getCurrentWifi: (): Promise<WifiNetwork> => {
    return WifiScannerModule.getCurrentWifi();
  },

  scanNetworks: (): Promise<WifiNetwork[]> => {
    return WifiScannerModule.scanWifiNetworks();
  },
};

export const WifiEventEmitter = new NativeEventEmitter(WifiScannerModule);