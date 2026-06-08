package com.wifiscanner.wifi;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.net.NetworkInfo;
import android.net.wifi.WifiManager;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class WifiReceiver extends BroadcastReceiver {

  private final ReactApplicationContext reactContext;

  public WifiReceiver(ReactApplicationContext context) {
    this.reactContext = context;
  }

  @Override
  public void onReceive(Context context, Intent intent) {
    if (intent == null || intent.getAction() == null) return;
    String action = intent.getAction();

    switch (action) {
      case WifiManager.SCAN_RESULTS_AVAILABLE_ACTION:
        boolean success = intent.getBooleanExtra(
          WifiManager.EXTRA_RESULTS_UPDATED, false);
        WritableMap scanData = Arguments.createMap();
        scanData.putBoolean("success", success);
        envoyerEvenement("SCAN_COMPLETE", scanData);
        break;

      case WifiManager.NETWORK_STATE_CHANGED_ACTION:
        NetworkInfo info = intent.getParcelableExtra(
          WifiManager.EXTRA_NETWORK_INFO);
        if (info != null) {
          WritableMap connData = Arguments.createMap();
          connData.putBoolean("connected", info.isConnected());
          connData.putString("ssid",
            intent.getStringExtra(WifiManager.EXTRA_BSSID));
          envoyerEvenement("CONNECTION_CHANGED", connData);
        }
        break;
    }
  }

  private void envoyerEvenement(String eventName, WritableMap params) {
    if (reactContext.hasActiveReactInstance()) {
      reactContext
        .getJSModule(DeviceEventManagerModule
          .RCTDeviceEventEmitter.class)
        .emit(eventName, params);
    }
  }
}