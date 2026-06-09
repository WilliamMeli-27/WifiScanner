import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { useWifiHistory } from '../hooks/useWifiHistory'
import { SecurityBadge } from '../components/SecurityBadge'
import { EmptyState } from '../components/EmptyState'
import { WifiHistory } from '../types/wifi.types'
import { formatDate } from '../utils/formatters'
import { layoutStyles } from '../styles/commonStyles'
import { colors, spacing } from '../styles/theme'

export const HistoryScreen: React.FC = () => {
  const navigation = useNavigation<any>()
  const { entries } = useWifiHistory()

  const handleShare = (item: WifiHistory) => {
    navigation.navigate('Share', {
      ssid: item.ssid,
      password: item.password || '',
    })
  }

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <View style={layoutStyles.container}>
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.historyCard}>
              <View style={styles.cardInfo}>
                <Text style={styles.ssid} numberOfLines={1}>
                  {item.ssid}
                </Text>
                <Text style={styles.date}>🕒 {formatDate(item.connectedAt)}</Text>
                {item.bssid ? (
                  <Text style={styles.bssid}>MAC: {item.bssid}</Text>
                ) : null}
              </View>

              <View style={styles.cardActions}>
                <SecurityBadge security={item.security} />
                {item.security !== 'OPEN' && (
                  <TouchableOpacity
                    style={styles.shareIconBtn}
                    onPress={() => handleShare(item)}
                  >
                    <Text style={styles.shareIconText}>📤 Partager</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
          contentContainerStyle={layoutStyles.listContent}
          ListEmptyComponent={
            <EmptyState
              title="Aucun historique de connexion."
              subtitle="Les réseaux auxquels vous vous connecterez apparaîtront ici."
            />
          }
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  historyCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    padding: spacing.lg,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  cardInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  ssid: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  date: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  bssid: {
    fontSize: 11,
    color: colors.textPlaceholder,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  cardActions: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  shareIconBtn: {
    backgroundColor: '#10B98115',
    borderColor: colors.success,
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: spacing.xs,
  },
  shareIconText: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
})

export default HistoryScreen
