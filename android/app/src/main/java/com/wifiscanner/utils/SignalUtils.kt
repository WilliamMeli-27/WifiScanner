package com.wifiscanner.utils

object SignalUtils {

  // dBm → pourcentage (0-100)
  fun toPercent(dbm: Int): Int {
    val min = -100; val max = -30
    return maxOf(0, minOf(100,
      ((dbm - min).toFloat() / (max - min) * 100).toInt()
    ))
  }

  // dBm → catégorie
  fun toCategory(dbm: Int): String = when {
    dbm >= -50 -> "excellent"
    dbm >= -60 -> "bon"
    dbm >= -70 -> "moyen"
    else       -> "faible"
  }
}