import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRoute, useNavigation } from '@react-navigation/native'
import { NetworkDetailRouteProp } from '../types/navigation.types'
import { SignalBar } from '../components/SignalBar'
import { SecurityBadge } from '../components/SecurityBadge'
import { formatFrequency, getSignalPercent } from '../types/wifi.types'
import { layoutStyles, cardStyles, buttonStyles } from '../styles/commonStyles'
import { colors, spacing } from '../styles/theme'

export const NetworkDetailScreen: React.FC = () => {
  const route = useRoute<NetworkDetailRouteProp>()
  const navigation = useNavigation<any>()
  const { reseau } = route.params

  const signalPercent = getSignalPercent(reseau.signal)

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <ScrollView contentContainerStyle={layoutStyles.scrollContent}>
        <View style={styles.container}>
          {/* Main Card Header */}
          <View style={styles.headerCard}>
            <View style={styles.headerMain}>
              <Text style={styles.ssid} numberOfLines={2}>
                {reseau.ssid}
              </Text>
              <View style={styles.statusRow}>
                <View style={styles.connectedIndicator}>
                  <View style={styles.greenDot} />
                  <Text style={styles.connectedText}>Connecté</Text>
                </View>
                <SecurityBadge security={reseau.security} />
              </View>
            </View>
          </View>

          {/* Details Table */}
          <View style={[cardStyles.card, styles.detailsCard]}>
            <Text style={styles.sectionTitle}>Caractéristiques techniques</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Adresse MAC (BSSID)</Text>
              <Text style={styles.detailValue}>{reseau.bssid || 'Non disponible'}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fréquence & Bande</Text>
              <Text style={styles.detailValue}>
                {formatFrequency(reseau.frequency)} ({reseau.frequency} MHz)
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Force du signal</Text>
              <View style={styles.signalValueContainer}>
                <Text style={styles.detailValue}>
                  {reseau.signal} dBm ({signalPercent}%)
                </Text>
                <SignalBar signal={reseau.signal} />
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Réseau enregistré</Text>
              <Text style={[styles.detailValue, { color: reseau.isKnown ? colors.successDark : colors.textSecondary }]}>
                {reseau.isKnown ? 'Oui' : 'Non'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            {reseau.security !== 'OPEN' && (
              <TouchableOpacity
                style={buttonStyles.share}
                onPress={() =>
                  navigation.navigate('Share', {
                    ssid: reseau.ssid,
                    password: '',
                  })
                }
              >
                <Text style={buttonStyles.shareText}>📤 Partager les identifiants</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={buttonStyles.secondary}
              onPress={() => navigation.navigate('Scan')}
            >
              <Text style={buttonStyles.secondaryText}>Retour au scanner</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xxl,
  },
  headerCard: {
    backgroundColor: colors.headerBg,
    borderRadius: 16,
    padding: spacing.xxl,
    marginBottom: spacing.xxl,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  headerMain: {
    alignItems: 'flex-start',
  },
  ssid: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.white,
    marginBottom: spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  connectedIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B98120',
    borderColor: colors.success,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: 6,
  },
  connectedText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '700',
  },
  detailsCard: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: colors.headerBg,
    fontWeight: '600',
  },
  signalValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
  },
  actionsContainer: {
    gap: spacing.md,
  },
})

export default NetworkDetailScreen
