import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { SecurityType } from '../types/wifi.types'

interface Props { security: SecurityType }

export const SecurityBadge: React.FC<Props> = ({ security }) => {
  const color = security === 'OPEN' ? '#EF4444' : '#22C55E'
  return (
    <View style={[styles.badge, { backgroundColor: color + '20',
                                  borderColor: color }]}>
      <Text style={[styles.text, { color }]}>
        {security === 'OPEN' ? '🔓 Ouvert' : `🔒 ${security}`}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 3,
           borderRadius: 12, borderWidth: 1 },
  text:  { fontSize: 11, fontWeight: '600' },
})