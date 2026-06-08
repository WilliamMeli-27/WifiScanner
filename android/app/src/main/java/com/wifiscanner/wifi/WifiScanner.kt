package com.wifiscanner.wifi
import android.os.Build
import android.util.Log

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.net.wifi.WifiManager
import com.wifiscanner.utils.SecurityUtils
import com.wifiscanner.utils.SignalUtils
import kotlinx.coroutines.*
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

class WifiScanner(private val context: Context) {

  private val wifiManager: WifiManager =
    context.applicationContext
      .getSystemService(Context.WIFI_SERVICE) as WifiManager
  
  private val scope = CoroutineScope(Dispatchers.Default + SupervisorJob())

  suspend fun scanner(): List<Map<String, Any>> {

    Log.d("WifiScanner", "=== Début scan ===")
    Log.d("WifiScanner", "WiFi activé: ${wifiManager.isWifiEnabled}")

    if (!wifiManager.isWifiEnabled) {
      Log.e("WifiScanner", "WiFi est DÉSACTIVÉ")
      throw Exception("WiFi desactive")
    }

    // withTimeout garantit que le scan se termine dans 10 secondes max
    return withTimeout(10_000L) {
      suspendCancellableCoroutine { continuation ->

        var receiver: BroadcastReceiver? = null
        var isResumed = false 

        fun desenregistrer() {
          try { 
            if (receiver != null) {
              context.unregisterReceiver(receiver) 
              Log.d("WifiScanner", "BroadcastReceiver désenregistré")
            }
          } catch (e: Exception) {
            Log.w("WifiScanner", "Erreur désenregistrement receiver: ${e.message}")
          }
        }

        fun construireResultats(): List<Map<String, Any>> {
          val raw = wifiManager.scanResults
          Log.d("WifiScanner", "Résultats bruts: ${raw?.size ?: 0} réseaux")

          if (raw.isNullOrEmpty()) {
            Log.w("WifiScanner", "Aucun réseau dans le cache!")
            return emptyList()
          }

          raw.forEach { r ->
            Log.d("WifiScanner", "Réseau brut: SSID='${r.SSID}' " +
              "BSSID=${r.BSSID} level=${r.level} capabilities=${r.capabilities}")
          }

          val filtered = raw
            .filter { it.SSID?.isNotEmpty() == true }
            .map { r -> mapOf(
              "ssid"      to r.SSID.trim('"'),
              "bssid"     to (r.BSSID ?: ""),
              "signal"    to r.level,
              "security"  to SecurityUtils.parse(r.capabilities),
              "frequency" to r.frequency,
              "percent"   to SignalUtils.toPercent(r.level),
              "category"  to SignalUtils.toCategory(r.level)
            )}
            .sortedByDescending { it["signal"] as Int }

          Log.d("WifiScanner", "Après filtre: ${filtered.size} réseaux")
          return filtered
        }

        receiver = object : BroadcastReceiver() {
          override fun onReceive(ctx: Context, intent: Intent) {
            Log.d("WifiScanner", "onReceive appelé ! action=${intent.action}")
            if (isResumed) {
              Log.w("WifiScanner", "onReceive ignoré: déjà résumé")
              return
            }
            isResumed = true
            Log.d("WifiScanner", "onReceive résolution en cours...")
            desenregistrer()
            if (continuation.isActive) {
              val resultats = construireResultats()
              Log.d("WifiScanner", "onReceive: ${resultats.size} réseaux trouvés")
              continuation.resume(resultats)
            }
          }
        }

        // Enregistrer le receiver AVANT startScan
        val filter = IntentFilter(WifiManager.SCAN_RESULTS_AVAILABLE_ACTION)

        try {
          if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            // Android 13+ (API 33+)
            context.registerReceiver(
              receiver,
              filter,
              Context.RECEIVER_NOT_EXPORTED  // ← obligatoire Android 14
            )
            Log.d("WifiScanner", "BroadcastReceiver enregistré (Android 13+)")
          } else {
            context.registerReceiver(receiver, filter)
            Log.d("WifiScanner", "BroadcastReceiver enregistré")
          }
        } catch (e: Exception) {
          Log.e("WifiScanner", "Erreur enregistrement receiver: ${e.message}")
          throw e
        }

        // Lancer le scan
        val started = wifiManager.startScan()
        Log.d("WifiScanner", "startScan() résultat: $started")

        if (!started) {
          Log.w("WifiScanner", "startScan() a échoué → utilisation du cache immédiat")
          if (!isResumed) {
            isResumed = true
            desenregistrer()
            if (continuation.isActive) {
              val resultats = construireResultats()
              Log.d("WifiScanner", "Fallback immédiat: ${resultats.size} réseaux du cache")
              continuation.resume(resultats)
            }
          }
        } else {
          // Si startScan() réussit, attendre le BroadcastReceiver
          // Mais si rien pendant 2 secondes, utiliser le cache
          GlobalScope.launch(Dispatchers.Default) {
            try {
              delay(2000L)
              if (!isResumed) {
                Log.w("WifiScanner", "Timeout 2s: BroadcastReceiver ne s'est pas déclenché")
                isResumed = true
                desenregistrer()
                if (continuation.isActive) {
                  val resultats = construireResultats()
                  Log.d("WifiScanner", "Fallback après délai: ${resultats.size} réseaux du cache")
                  continuation.resume(resultats)
                }
              }
            } catch (e: Exception) {
              Log.e("WifiScanner", "Erreur fallback délai: ${e.message}")
            }
          }
        }

        //  Nettoyage si la coroutine est annulée de l'extérieur
        continuation.invokeOnCancellation {
          Log.d("WifiScanner", "Coroutine annulée")
          desenregistrer()
        }
      }
    }
  }

  fun reseauActuel(): Map<String, Any>? {
    val info = wifiManager.connectionInfo ?: return null
    if (info.ssid == "<unknown ssid>" || info.ssid.isNullOrEmpty()) return null
    return mapOf(
      "ssid"   to info.ssid.trim('"'),
      "bssid"  to (info.bssid ?: ""),
      "signal" to info.rssi,
      "ip"     to info.ipAddress
    )
  }
}