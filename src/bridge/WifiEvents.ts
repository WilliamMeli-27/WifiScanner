import { NativeModules, NativeEventEmitter, EmitterSubscription }
  from 'react-native'

const { WifiModule } = NativeModules
export const emitter = WifiModule ? new NativeEventEmitter(WifiModule): new NativeEventEmitter();

export const WifiEvents = {
  surScanTermine: (
    cb: (data: { success: boolean }) => void
  ): EmitterSubscription =>
    emitter 
      ? emitter.addListener('SCAN_COMPLETE', cb)
      : ({ remove: () => {} } as EmitterSubscription),

  surChangementConnexion: (
    cb: (data: { connected: boolean; ssid?: string }) => void
  ): EmitterSubscription =>
    emitter
      ? emitter.addListener('CONNECTION_CHANGED', cb)
      : ({ remove: () => {} } as EmitterSubscription),

  surReseauPerdu: (
    cb: (data: { ssid: string }) => void
  ): EmitterSubscription =>
    emitter
      ? emitter.addListener('NETWORK_LOST', cb)
      : ({ remove: () => {} } as EmitterSubscription),
}