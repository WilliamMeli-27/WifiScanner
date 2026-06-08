package com.wifiscanner.utils

object SecurityUtils {

  fun parse(capabilities: String?): String {
    if (capabilities == null) return "OPEN"
    return when {
      capabilities.contains("WPA2") -> "WPA2"
      capabilities.contains("WPA")  -> "WPA"
      capabilities.contains("WEP")  -> "WEP"
      else                          -> "OPEN"
    }
  }

  fun requiresPassword(capabilities: String?): Boolean =
    parse(capabilities) != "OPEN"
}