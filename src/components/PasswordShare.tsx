import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Clipboard,
  Alert,
} from 'react-native'
import QRCode from 'react-native-qrcode-svg'
import { ShareService } from '../services/ShareService'
import { SecurityType } from '../types/wifi.types'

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
  const [showPassword, setShowPassword] = useState(false)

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
    <View style={styles.card}>
      <Text style={styles.ssidTitle}>SSID : {initialSsid}</Text>

      {/* Password Input or Display */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Mot de passe :</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Saisir le mot de passe"
            placeholderTextColor="#94A3B8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity
            style={styles.actionIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.iconText}>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
          {password ? (
            <TouchableOpacity style={styles.actionIcon} onPress={handleCopyPassword}>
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
              color="#0F172A"
              backgroundColor="#FFFFFF"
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
        style={[styles.shareButton, !password && styles.disabledShareButton]}
        onPress={handleSystemShare}
        disabled={!password}
      >
        <Text style={styles.shareButtonText}>📤 Partager par texte</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  ssidTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 15,
    color: '#0F172A',
  },
  actionIcon: {
    padding: 8,
    marginLeft: 4,
  },
  iconText: {
    fontSize: 16,
  },
  qrSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    minHeight: 220,
  },
  qrFrame: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  qrHint: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    maxWidth: 220,
    lineHeight: 16,
  },
  qrPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    paddingHorizontal: 24,
  },
  placeholderText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
  shareButton: {
    backgroundColor: '#10B981',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  disabledShareButton: {
    backgroundColor: '#A7F3D0',
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
})

export default PasswordShare
