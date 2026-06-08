# WiFi Scanner - Instructions de Debugging

## 🔧 Compilation et Déploiement

### 1. Rebuild complète
```bash
# Nettoyer les artefacts précédents
cd android
./gradlew clean
./gradlew build

# Revenir au répertoire principal
cd ..

# Lancer l'app
npm run android
# ou
react-native run-android
```

### 2. Vérifier les permissions sur le téléphone
- **Paramètres** → **Applications** → **WifiScanner**
- **Permissions** :
  - ✅ Localisation : **Autoriser**
  - ✅ Appareils à proximité (WiFi) : **Autoriser**

### 3. Vérifier l'état WiFi
```bash
# Sur l'appareil
adb shell "settings get global wifi_on"
# Retour: 1 = activé, 0 = désactivé

# Activer WiFi si nécessaire
adb shell "svc wifi enable"
```

---

## 📊 Vérifier les Logs

### Logs TypeScript/React Native
```bash
adb logcat | grep -E "(WifiService|WifiBridge|useWifiScan)"
```

### Logs Kotlin/Android
```bash
adb logcat | grep "WifiScanner"
```

### Tous les logs pertinents
```bash
adb logcat | grep -E "(WifiScanner|WifiModule|WifiService|WifiBridge|useWifi)"
```

---

## 🔍 Points de Contrôle

### 1. Permission vérifiée
```
Cherchez: [useWifiPermissions] status changé à: granted
```

### 2. Scan lancé
```
Cherchez: [WifiService] Démarrage du scan...
Cherchez: [WifiBridge] scanReseaux() appelé
```

### 3. Scan natif Kotlin
```
Cherchez: [WifiScanner] === Début scan ===
Cherchez: [WifiScanner] WiFi activé: true
Cherchez: [WifiScanner] startScan() résultat: true
```

### 4. Résultats retournés
```
Cherchez: [WifiScanner] Résultats bruts: X réseaux
Cherchez: [WifiBridge] scanReseaux() résultats bruts: ...
Cherchez: [WifiService] Résultats reçus: X réseaux
```

### 5. Événement SCAN_COMPLETE
```
Cherchez: [WifiModule] SCAN_COMPLETE emitted
```

---

## ⚠️ Problèmes Courants

| Problème | Cause | Solution |
|----------|-------|----------|
| `Aucune réseau détecté` | Permissions refusées | Accorder les permissions dans Paramètres |
| `WiFi desactive` | WiFi est éteint | Activer WiFi sur l'appareil |
| `Résultats bruts: 0 réseaux` | Pas de réseau à proximité | S'approcher d'un routeur WiFi |
| `startScan() résultat: false` | Un scan est en cours | Attendre 10s et relancer |
| Rien n'apparaît à l'écran | Redux ne met pas à jour | Vérifier que `setReseaux` est appelé |

---

## 🧪 Test Rapide

1. Lancer l'app
2. Attendre que la permission soit demandée → **Autoriser**
3. Cliquer sur **"🔄 Scanner"**
4. Observer les logs en temps réel
5. Vérifier que des réseaux apparaissent sur l'écran

---

## 📋 Checklist

- [ ] App compilée sans erreur
- [ ] Permissions accordées sur le téléphone
- [ ] WiFi est activé sur l'appareil  
- [ ] Au moins un réseau WiFi à proximité
- [ ] Logs affichent `[WifiScanner] === Début scan ===`
- [ ] Logs affichent `Résultats bruts: X réseaux` (X > 0)
- [ ] Réseaux apparaissent à l'écran
