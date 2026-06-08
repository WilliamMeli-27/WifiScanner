import React from 'react'
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import { WifiNetwork, formatFrequency } from '../types/wifi.types'
import { SignalBar }     from './SignalBar'
import { SecurityBadge } from './SecurityBadge'

interface Props {
  reseau:  WifiNetwork
  onPress: () => void
}

export const WifiCard: React.FC<Props> = ({ reseau, onPress }) => (
  <TouchableOpacity style={[
    styles.card,
    reseau.isConnected && styles.cardConnected
  ]} onPress={onPress}>
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.ssid} numberOfLines={1}>{reseau.ssid}</Text>
        <Text style={styles.meta}>
          {formatFrequency(reseau.frequency)}  ·  {reseau.signal} dBm
        </Text>
      </View>
      <View style={styles.right}>
        <SignalBar signal={reseau.signal} />
        <SecurityBadge security={reseau.security} />
      </View>
    </View>
    {reseau.isConnected &&
      <Text style={styles.connected}>✓ Connecté</Text>}
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  card:          { backgroundColor: '#fff', borderRadius: 12, padding: 16,
                   marginVertical: 6, elevation: 2 },
  cardConnected: { borderLeftWidth: 3, borderLeftColor: '#22C55E' },
  row:           { flexDirection: 'row', justifyContent: 'space-between' },
  info:          { flex: 1, marginRight: 12 },
  ssid:          { fontSize: 16, fontWeight: '600', color: '#111' },
  meta:          { fontSize: 12, color: '#6B7280', marginTop: 4 },
  right:         { alignItems: 'flex-end', gap: 6 },
  connected:     { fontSize: 12, color: '#22C55E', marginTop: 8,
                   fontWeight: '600' },
})