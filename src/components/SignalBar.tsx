import React from 'react'
import { View, StyleSheet } from 'react-native'
import { getSignalStrength } from '../types/wifi.types'

interface Props { signal: number }

export const SignalBar: React.FC<Props> = ({ signal }) => {
  const strength = getSignalStrength(signal)
  const bars = strength === 'excellent' ? 4
             : strength === 'bon'       ? 3
             : strength === 'moyen'     ? 2 : 1
  const color = bars >= 3 ? '#22C55E' : bars === 2 ? '#F59E0B' : '#EF4444'

  return (
    <View style={styles.container}>
      {[1,2,3,4].map(i => (
        <View key={i} style={[
          styles.bar,
          { height: i * 5, backgroundColor: i <= bars ? color : '#E5E7EB' }
        ]} />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  bar:       { width: 5, borderRadius: 2 },
})