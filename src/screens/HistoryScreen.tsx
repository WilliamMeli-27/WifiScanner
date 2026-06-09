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
import { WifiHistory } from '../types/wifi.types'

export const HistoryScreen: React.FC = () => {
  const navigation = useNavigation<any>()
  const { entries, erreur, loading } = useWifiHistory()

  const formatDate = (date: any) => {
    try {
      const d = new Date(date)
      return d.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return String(date)
    }
  }

  const handleShare = (item: WifiHistory) => {
    navigation.navigate('Share', {
      ssid: item.ssid,
      password: item.password || '',
    })
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Chargement...</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {erreur && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              Impossible de charger l'historique : {erreur}
            </Text>
          </View>
        )}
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
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Aucun historique de connexion.</Text>
              <Text style={styles.emptySubtitle}>
                Les réseaux auxquels vous vous connecterez apparaîtront ici.
              </Text>
            </View>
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
  listContent: {
    paddingBottom: 24,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardInfo: {
    flex: 1,
    marginRight: 12,
  },
  ssid: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  date: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
    fontWeight: '500',
  },
  bssid: {
    fontSize: 11,
    color: '#94A3B8',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  cardActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  shareIconBtn: {
    backgroundColor: '#10B98115',
    borderColor: '#10B981',
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 4,
  },
  shareIconText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  errorContainer: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: '#991B1B',
    fontSize: 13,
    fontWeight: '500',
  },
})

export default HistoryScreen
