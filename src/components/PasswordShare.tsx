import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Clipboard,
  Alert,
} from 'react-native'
import QRCode from 'react-native-qrcode-svg'
import { ShareService } from '../services/ShareService'
import { SecurityType } from '../types/wifi.types'
import { PasswordInput } from './PasswordInput'
import { cardStyles, buttonStyles } from '../styles/commonStyles'
import { colors, spacing } from '../styles/theme'

interface Props {
  initialSsid: string
  initialPassword?: string
}

export const PasswordShare: React.FC<Props> = ({
  initialSsid,
  initialPassword = '',
}) => {
  const [password, setPassword] = useState(initialPassword)
  const [security, setSecurity] = useState<SecurityType>('WPA2')

  const qrValue = ShareService.genererQr(initialSsid, password, security)

  const handleCopyPassword = () => {
    if (!password) return
    Clipboard.setString(password)
    Alert.alert('Succès', 'Mot de passe copié dans le presse-papiers !')
  }

  const handleSystemShare = async () => {
    if (!password) {
      Alert.alert('Erreur', 'Veuillez saisir un mot de passe à partager.')
      return
    }
    try {
      await ShareService.partagerTexte(initialSsid, password)
    } catch (error: any) {
      Alert.alert('Erreur de partage', error.message)
    }
  }

  return (
    <View style={[cardStyles.card, styles.card]}>
      <Text style={styles.ssidTitle}>SSID : {initialSsid}</Text>

      {/* Password Input */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Mot de passe :</Text>
        <View style={styles.inputRow}>
          <View style={styles.inputWrapper}>
            <PasswordInput
              value={password}
              onChangeText={setPassword}
              placeholder="Saisir le mot de passe"
            />
          </View>
          {password ? (
            <TouchableOpacity style={styles.copyIcon} onPress={handleCopyPassword}>
              <Text style={styles.iconText}>📋</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* QR Code Container */}
      <View style={styles.qrSection}>
        {password ? (
          <View style={styles.qrFrame}>
            <QRCode
              value={qrValue}
              size={180}
              color={colors.textPrimary}
              backgroundColor={colors.white}
            />
            <Text style={styles.qrHint}>
              Scannez ce QR Code avec l'appareil photo pour vous connecter automatiquement
            </Text>
          </View>
        ) : (
          <View style={styles.qrPlaceholder}>
            <Text style={styles.placeholderText}>
              Saisissez un mot de passe pour générer le code QR de partage
            </Text>
          </View>
        )}
      </View>

      {/* Share CTA */}
      <TouchableOpacity
        style={[buttonStyles.share, !password && buttonStyles.shareDisabled, styles.shareButton]}
        onPress={handleSystemShare}
        disabled={!password}
      >
        <Text style={buttonStyles.shareText}>📤 Partager par texte</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: spacing.xxl,
  },
  ssidTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  fieldContainer: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputWrapper: {
    flex: 1,
  },
  copyIcon: {
    padding: spacing.sm,
  },
  iconText: {
    fontSize: 16,
  },
  qrSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.md,
    minHeight: 220,
  },
  qrFrame: {
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  qrHint: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.md,
    maxWidth: 220,
    lineHeight: 16,
  },
  qrPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    paddingHorizontal: spacing.xxl,
  },
  placeholderText: {
    textAlign: 'center',
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 20,
  },
  shareButton: {
    marginTop: spacing.md,
  },
})

export default PasswordShare
