package com.wifiscanner.wifi

import android.content.Context
import android.net.*
import android.net.wifi.*
import android.os.Build
import androidx.annotation.RequiresApi

class WifiConnector(private val context: Context) {

  fun connecter(ssid: String, password: String,
                callback: (Boolean, String?) -> Unit) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      connecterApi29(ssid, password, callback)
    } else {
      connecterLegacy(ssid, password, callback)
    }
  }

  // Android 10+ (API 29+)
  @RequiresApi(Build.VERSION_CODES.Q)
  private fun connecterApi29(ssid: String, password: String,
                              callback: (Boolean, String?) -> Unit) {
    val specifier = WifiNetworkSpecifier.Builder()
      .setSsid(ssid)
      .setWpa2Passphrase(password)
      .build()

    val request = NetworkRequest.Builder()
      .addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
      .setNetworkSpecifier(specifier)
      .build()

    val cm = context.getSystemService(Context.CONNECTIVITY_SERVICE)
               as ConnectivityManager

    cm.requestNetwork(request, object : ConnectivityManager.NetworkCallback() {
      override fun onAvailable(network: Network) {
        callback(true, null)
      }
      override fun onUnavailable() {
        callback(false, "Connexion impossible — verifier le mot de passe")
      }
    })
  }

  // Android 9 et moins (Legacy)
  @Suppress("DEPRECATION")
  private fun connecterLegacy(ssid: String, password: String,
                               callback: (Boolean, String?) -> Unit) {
    val wifiManager = context.applicationContext
      .getSystemService(Context.WIFI_SERVICE) as WifiManager

    val config = WifiConfiguration().apply {
      SSID           = "\"$ssid\""
      preSharedKey   = "\"$password\""
    }

    val networkId = wifiManager.addNetwork(config)
    if (networkId == -1) {
      callback(false, "Impossible d'ajouter le reseau")
      return
    }
    wifiManager.disconnect()
    wifiManager.enableNetwork(networkId, true)
    wifiManager.reconnect()
    callback(true, null)
  }
}