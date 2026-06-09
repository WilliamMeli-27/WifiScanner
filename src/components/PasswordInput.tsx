import React, { useState } from 'react'
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native'
import { colors, radii, spacing } from '../styles/theme'

interface Props {
  value: string
  onChangeText: (text: string) => void
  placeholder?: string
  autoFocus?: boolean
}

export const PasswordInput: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'Mot de passe WiFi',
  autoFocus = false,
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textPlaceholder}
        secureTextEntry={!showPassword}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
      />
      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
        style={styles.toggleButton}
      >
        <Text style={styles.toggleText}>
          {showPassword ? '🙈' : '👁️'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderMedium,
    borderRadius: radii.md,
    backgroundColor: colors.inputBg,
    paddingHorizontal: spacing.lg,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: colors.textPrimary,
  },
  toggleButton: {
    padding: spacing.sm,
  },
  toggleText: {
    fontSize: 18,
  },
})
