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
import { EmptyState }        from '../components/EmptyState'
import { ScanNavProp }       from '../types/navigation.types'
import { WifiNetwork }       from '../types/wifi.types'
import { layoutStyles, feedbackStyles } from '../styles/commonStyles'
import { colors, spacing }   from '../styles/theme'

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
      <SafeAreaView style={layoutStyles.safeArea}>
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
    <SafeAreaView style={layoutStyles.safeArea}>
      <View style={layoutStyles.container}>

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
          <View style={feedbackStyles.infoContainer}>
            <Text style={feedbackStyles.infoText}>
              🔐 Vérification des permissions...
            </Text>
          </View>
        )}

        {/* Erreur */}
        {erreur && (
          <View style={feedbackStyles.errorContainer}>
            <Text style={feedbackStyles.errorText}>⚠️ {erreur}</Text>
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
          contentContainerStyle={layoutStyles.listContent}
          ListEmptyComponent={
            !scanning && status === 'granted' ? (
              <EmptyState
                title="Aucun réseau WiFi trouvé."
                subtitle="Assure-toi d'être à portée de réseaux WiFi"
                actionLabel="Relancer la recherche"
                onAction={handleScan}
              />
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  // ── Permission ──────────────────────────────────
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl,
  },
  permissionIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  permissionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.headerBg,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xxl,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: spacing.xxxl,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  // ── Header ──────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    backgroundColor: colors.borderMedium,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshButton: {
    backgroundColor: colors.primary,
    minWidth: 80,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.headerBg,
  },
})

export default ScanScreen
