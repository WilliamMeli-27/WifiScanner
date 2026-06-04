import Foundation
import NetworkExtension
import SystemConfiguration.CaptiveNetwork

@objc(WifiModule)
class WifiModule: RCTEventEmitter {

  // ── Nom du module (doit correspondre au .m) ──────
  override static func moduleName() -> String { "WifiModule" }

  // ── Événements émis vers TypeScript ─────────────
  override func supported// ios/modules/WifiModule.swift
import Foundation
import NetworkExtension
import SystemConfiguration.CaptiveNetwork

@objc(WifiModule)
class WifiModule: RCTEventEmitter {

  // ── Nom du module (doit correspondre au .m) ──────
  override static func moduleName() -> String { "WifiModule" }

  // ── Événements émis vers TypeScript ─────────────
  override func supportedEvents() -> [String] {
    return ["SCAN_COMPLETE", "CONNECTION_CHANGED"]
  }

  // ── Scan des réseaux ─────────────────────────────
  @objc func scanReseaux(_ resolve: @escaping RCTPromiseResolveBlock,
                          rejecter reject: @escaping RCTPromiseRejectBlock) {
    // iOS nécessite CoreLocation pour scanner
    WifiScanner.shared.scanner { reseaux, erreur in
      if let erreur = erreur {
        reject("SCAN_ERROR", erreur.localizedDescription, erreur)
        return
      }
      let result = reseaux?.map { reseau -> [String: Any] in [
        "ssid":      reseau.ssid,
        "bssid":     reseau.bssid,
        "signal":    reseau.rssi,    // dBm
        "security":  reseau.security,
        "frequency": reseau.frequency
      ]}
      resolve(result)
    }
  }

  // ── Connexion WPA ─────────────────────────────────
  @objc func connecter(_ ssid: String,
                        password: String,
                        resolve: @escaping RCTPromiseResolveBlock,
                        rejecter reject: @escaping RCTPromiseRejectBlock) {
    let config = NEHotspotConfiguration(
      ssid: ssid, passphrase: password, isWEP: false
    )
    NEHotspotConfigurationManager.shared.apply(config) { erreur in
      if let erreur = erreur {
        reject("CONNECT_ERROR", erreur.localizedDescription, erreur)
      } else {
        resolve(true)
      }
    }
  }
}Events() -> [String] {
    return ["SCAN_COMPLETE", "CONNECTION_CHANGED"]
  }

  // ── Scan des réseaux ─────────────────────────────
  @objc func scanReseaux(_ resolve: @escaping RCTPromiseResolveBlock,
                          rejecter reject: @escaping RCTPromiseRejectBlock) {
    // iOS nécessite CoreLocation pour scanner
    WifiScanner.shared.scanner { reseaux, erreur in
      if let erreur = erreur {
        reject("SCAN_ERROR", erreur.localizedDescription, erreur)
        return
      }
      let result = reseaux?.map { reseau -> [String: Any] in [
        "ssid":      reseau.ssid,
        "bssid":     reseau.bssid,
        "signal":    reseau.rssi,    // dBm
        "security":  reseau.security,
        "frequency": reseau.frequency
      ]}
      resolve(result)
    }
  }

  // ── Connexion WPA ─────────────────────────────────
  @objc func connecter(_ ssid: String,
                        password: String,
                        resolve: @escaping RCTPromiseResolveBlock,
                        rejecter reject: @escaping RCTPromiseRejectBlock) {
    let config = NEHotspotConfiguration(
      ssid: ssid, passphrase: password, isWEP: false
    )
    NEHotspotConfigurationManager.shared.apply(config) { erreur in
      if let erreur = erreur {
        reject("CONNECT_ERROR", erreur.localizedDescription, erreur)
      } else {
        resolve(true)
      }
    }
  }
}