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

export const NetworkDetailScreen: React.FC = () => {
  const route = useRoute<NetworkDetailRouteProp>()
  const navigation = useNavigation<any>()
  const { reseau } = route.params

  const signalPercent = getSignalPercent(reseau.signal)

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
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
          <View style={styles.detailsCard}>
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
              <Text style={[styles.detailValue, { color: reseau.isKnown ? '#16A34A' : '#475569' }]}>
                {reseau.isKnown ? 'Oui' : 'Non'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            {reseau.security !== 'OPEN' && (
              <TouchableOpacity
                style={styles.shareBtn}
                onPress={() =>
                  navigation.navigate('Share', {
                    ssid: reseau.ssid,
                    password: '', // Password empty, the user can input it on ShareScreen
                  })
                }
              >
                <Text style={styles.shareBtnText}>📤 Partager les identifiants</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.navigate('Scan')}
            >
              <Text style={styles.backBtnText}>Retour au scanner</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 24,
  },
  headerCard: {
    backgroundColor: '#1E293B', // Premium Slate-800 Dark Header Card
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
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
    color: '#FFFFFF',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  connectedIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B98120',
    borderColor: '#10B981',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  connectedText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },
  signalValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  actionsContainer: {
    gap: 12,
  },
  shareBtn: {
    backgroundColor: '#10B981',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  backBtn: {
    backgroundColor: '#FFFFFF',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  backBtnText: {
    color: '#475569',
    fontSize: 16,
    fontWeight: '600',
  },
})

export default NetworkDetailScreen
