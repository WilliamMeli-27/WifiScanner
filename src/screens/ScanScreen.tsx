// src/screens/ScanScreen.tsx
import React, { useEffect } from 'react'
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator,
} from 'react-native'
import { SafeAreaView }      from 'react-native-safe-area-context'
import { useNavigation }     from '@react-navigation/native'
import { useWifiScan }       from '../hooks/useWifiScan'
import { useWifiPermissions } from '../hooks/useWifiPermissions'
import { WifiCard }          from '../components/WifiCard'
import { ScanNavProp }       from '../types/navigation.types'
import { WifiNetwork }       from '../types/wifi.types'

const ScanScreen: React.FC = () => {

  const navigation                     = useNavigation<ScanNavProp>()
  const { reseaux, scanning, erreur, scanner } = useWifiScan()
  const { status, verifierPermissions } = useWifiPermissions()

  // Lancer le scan seulement quand permissions accordées
  useEffect(() => {
    if (status === 'granted') {
      scanner()
    }
  }, [status, scanner])

  const handleScan = async () => {
    // Vérifier permissions avant chaque scan manuel
    const ok = await verifierPermissions()
    if (ok) scanner()
  }

  const handlePressNetwork = (network: WifiNetwork) => {
    navigation.navigate('Connect', { reseau: network })
  }

  // Écran de permission refusée
  if (status === 'denied' || status === 'blocked') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionIcon}>📍</Text>
          <Text style={styles.permissionTitle}>
            Permission requise
          </Text>
          <Text style={styles.permissionText}>
            Android requiert la permission de localisation
            pour scanner les réseaux WiFi.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={verifierPermissions}
          >
            <Text style={styles.permissionButtonText}>
              Autoriser l'accès
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>
            {reseaux.length} réseau{reseaux.length > 1 ? 'x' : ''}
            {' '}détecté{reseaux.length > 1 ? 's' : ''}
          </Text>
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('History')}
            >
              <Text style={styles.actionButtonText}>📜 Historique</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.refreshButton]}
              onPress={handleScan}          // ← handleScan pas scanner
              disabled={scanning}
            >
              {scanning
                ? <ActivityIndicator size="small" color="#FFFFFF" />
                : <Text style={styles.actionButtonText}>🔄 Scanner</Text>
              }
            </TouchableOpacity>
          </View>
        </View>

        {/* Statut permission */}
        {status === 'checking' && (
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              🔐 Vérification des permissions...
            </Text>
          </View>
        )}

        {/* Erreur */}
        {erreur && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {erreur}</Text>
          </View>
        )}

        {/* Liste des réseaux */}
        <FlatList
          data={reseaux}
          keyExtractor={(item) => item.bssid || item.ssid}
          renderItem={({ item }) => (
            <WifiCard
              reseau={item}
              onPress={() => handlePressNetwork(item)}
            />
          )}
          refreshing={scanning}
          onRefresh={handleScan}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !scanning && status === 'granted' ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  Aucun réseau WiFi trouvé.
                </Text>
                <Text style={styles.emptyHint}>
                  Assure-toi d'être à portée de réseaux WiFi
                </Text>
                <TouchableOpacity
                  style={styles.retryButton}
                  onPress={handleScan}
                >
                  <Text style={styles.retryButtonText}>
                    Relancer la recherche
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  // ── Permission ──────────────────────────────────
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  permissionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  // ── Header ──────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshButton: {
    backgroundColor: '#2563EB',
    minWidth: 80,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  // ── Info / Erreur ────────────────────────────────
  infoContainer: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  infoText: {
    color: '#1D4ED8',
    fontSize: 14,
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 14,
    fontWeight: '500',
  },
  // ── Liste ────────────────────────────────────────
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
})

export default ScanScreen