import Foundation
import NetworkExtension
import CoreLocation
import SystemConfiguration.CaptiveNetwork

@objc(WifiScannerModule)
class WifiScannerModule: RCTEventEmitter {

  private var locationManager: CLLocationManager?
  private var hasListeners = false

  // MARK: - RCTEventEmitter

  override func supportedEvents() -> [String]! {
    return ["onWifiScanResult", "onWifiError", "onPermissionChange"]
  }

  override func startObserving() {
    hasListeners = true
  }

  override func stopObserving() {
    hasListeners = false
  }

  override static func requiresMainQueueSetup() -> Bool {
    return true
  }

  // MARK: - Permission

  @objc func requestLocationPermission(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    DispatchQueue.main.async {
      let manager = CLLocationManager()
      self.locationManager = manager
      let status = CLLocationManager.authorizationStatus()
      switch status {
      case .authorizedWhenInUse, .authorizedAlways:
        resolve("granted")
      case .notDetermined:
        manager.requestWhenInUseAuthorization()
        resolve("requested")
      case .denied, .restricted:
        reject("PERMISSION_DENIED", "La permission de localisation est refusée", nil)
      @unknown default:
        reject("UNKNOWN", "Statut inconnu", nil)
      }
    }
  }

  // MARK: - Get current WiFi (SSID)

  @objc func getCurrentWifi(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    guard let interfaces = CNCopySupportedInterfaces() as? [String] else {
      reject("NO_WIFI", "Aucune interface WiFi disponible", nil)
      return
    }

    for iface in interfaces {
      if let info = CNCopyCurrentNetworkInfo(iface as CFString) as? [String: Any] {
        let network: [String: Any] = [
          "ssid":  info[kCNNetworkInfoKeySSID as String] as? String ?? "",
          "bssid": info[kCNNetworkInfoKeyBSSID as String] as? String ?? "",
          "ssidData": (info[kCNNetworkInfoKeySSIDData as String] as? Data)
                        .flatMap { String(data: $0, encoding: .utf8) } ?? ""
        ]
        resolve(network)
        return
      }
    }
    reject("NOT_CONNECTED", "Aucun réseau WiFi connecté", nil)
  }

  // MARK: - Scan available networks (NEHotspotHelper)

  @objc func scanWifiNetworks(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    // NEHotspotHelper nécessite une entitlement spéciale Apple
    // Ici on retourne le réseau courant + infos réseau disponibles
    var networks: [[String: Any]] = []

    if let interfaces = CNCopySupportedInterfaces() as? [String] {
      for iface in interfaces {
        if let info = CNCopyCurrentNetworkInfo(iface as CFString) as? [String: Any] {
          networks.append([
            "ssid":      info[kCNNetworkInfoKeySSID as String] as? String ?? "Inconnu",
            "bssid":     info[kCNNetworkInfoKeyBSSID as String] as? String ?? "",
            "connected": true,
            "interface": iface
          ])
        }
      }
    }

    if networks.isEmpty {
      // Tenter via NEHotspotHelper si disponible
      let options: [String: NSObject] = [
        kNEHotspotHelperOptionDisplayName: "WifiScanner" as NSObject
      ]
      let queue = DispatchQueue(label: "com.yourapp.wifiscan")
      NEHotspotHelper.register(options: options, queue: queue) { cmd in
        if cmd.commandType == .evaluate || cmd.commandType == .filterScanList {
          let nets = cmd.networkList?.map { net -> [String: Any] in
            return [
              "ssid":        net.ssid,
              "signalStrength": net.signalStrength,
              "connected":   false
            ]
          } ?? []
          resolve(nets)
        }
      }
    } else {
      resolve(networks)
    }
  }

  // MARK: - Emit event helper

  private func emitScanResult(_ data: [[String: Any]]) {
    guard hasListeners else { return }
    sendEvent(withName: "onWifiScanResult", body: data)
  }

  private func emitError(_ message: String) {
    guard hasListeners else { return }
    sendEvent(withName: "onWifiError", body: ["message": message])
  }
}