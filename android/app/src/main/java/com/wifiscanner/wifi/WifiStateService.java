package com.wifiscanner.wifi;

import android.app.Service;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.wifi.WifiManager;
import android.os.IBinder;

public class WifiStateService extends Service {

  private WifiReceiver receiver;

  @Override
  public void onCreate() {
    super.onCreate();
    // ← Initialiser le receiver dans onCreate, pas dans onStartCommand
    receiver = new WifiReceiver(null);
  }

  @Override
  public int onStartCommand(Intent intent, int flags, int startId) {
    if (receiver != null) {  // ← null check simplifié
      IntentFilter filter = new IntentFilter();
      filter.addAction(WifiManager.SCAN_RESULTS_AVAILABLE_ACTION);
      filter.addAction(WifiManager.NETWORK_STATE_CHANGED_ACTION);
      filter.addAction(WifiManager.WIFI_STATE_CHANGED_ACTION);
      registerReceiver(receiver, filter);
    }
    return START_STICKY;
  }

  @Override
  public void onDestroy() {
    super.onDestroy();
    if (receiver != null) {
      try { unregisterReceiver(receiver); }
      catch (Exception ignored) {}
    }
  }

  @Override
  public IBinder onBind(Intent intent) { return null; }
}