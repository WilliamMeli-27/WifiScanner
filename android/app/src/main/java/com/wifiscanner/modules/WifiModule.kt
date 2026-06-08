package com.wifiscanner.modules

import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.wifiscanner.wifi.WifiScanner
import com.wifiscanner.wifi.WifiConnector
import com.wifiscanner.history.WifiHistoryManager
import kotlinx.coroutines.*

class WifiModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    private val scanner = WifiScanner(reactContext)
    private val connector = WifiConnector(reactContext)
    private val history = WifiHistoryManager(reactContext)
    private val scope = CoroutineScope(Dispatchers.Default + SupervisorJob())

    override fun getName() = "WifiModule"

    @ReactMethod
    fun scanReseaux(promise: Promise) {
      scope.launch(Dispatchers.IO) {
        try {
          val results = scanner.scanner()
          val array   = Arguments.createArray()
          results.forEach { reseau ->
            val map = Arguments.createMap()
            reseau.forEach { (k, v) ->
              when (v) {
                is String  -> map.putString(k, v)
                is Int     -> map.putInt(k, v)
                is Boolean -> map.putBoolean(k, v)
              }
            }
            array.pushMap(map)
          }
          withContext(Dispatchers.Main) {
            promise.resolve(array)
            val eventData = Arguments.createMap()
            eventData.putBoolean("success", true)
            eventData.putInt("count", results.size)
            sendEvent("SCAN_COMPLETE", eventData)
          }
        } catch (e: TimeoutCancellationException) {
          promise.reject("SCAN_TIMEOUT", "Scan trop long — reessayer")
        } catch (e: Exception) {
          promise.reject("SCAN_ERROR", e.message)
        }
      }
    }

    @ReactMethod
    fun addListener(eventName: String) {
        // Required for NativeEventEmitter
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        // Required for NativeEventEmitter
    }

    // ✅ Utilitaire pour émettre les événements
    private fun sendEvent(eventName: String, data: WritableMap) {
        reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, data)
    }

    @ReactMethod
    fun connecter(ssid: String, password: String, promise: Promise) {
        connector.connecter(ssid, password) { succes, erreur ->
            if (succes) {
                scope.launch { history.sauvegarder(ssid, "", "WPA2") }
                promise.resolve(true)
            } else {
                promise.reject("CONNECT_ERROR", erreur)
            }
        }
    }

    @ReactMethod
    fun getHistorique(promise: Promise) {
        scope.launch {
            try {
                val entries = history.getHistorique()
                val array = Arguments.createArray()
                entries.forEach { e ->
                    val map = Arguments.createMap()
                    map.putInt("id", e.id)
                    map.putString("ssid", e.ssid)
                    map.putString("bssid", e.bssid)
                    map.putString("security", e.security)
                    map.putDouble("connectedAt", e.connectedAt.toDouble())
                    array.pushMap(map)
                }
                promise.resolve(array)
            } catch (e: Exception) {
                promise.reject("HISTORY_ERROR", e.message)
            }
        }
    }

    @ReactMethod
    fun reseauActuel(promise: Promise) {
        try {
            val info = scanner.reseauActuel()
            if (info != null) {
                val map = Arguments.createMap()
                info.forEach { (k, v) ->
                    when (v) {
                        is String -> map.putString(k, v)
                        is Int -> map.putInt(k, v)
                    }
                }
                promise.resolve(map)
            } else {
                promise.resolve(null)
            }
        } catch (e: Exception) {
            promise.reject("CURRENT_ERROR", e.message)
        }
    }

    override fun onCatalystInstanceDestroy() {
        scope.cancel()
        super.onCatalystInstanceDestroy()
    }
}