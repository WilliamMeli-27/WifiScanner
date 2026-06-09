import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRoute, useNavigation } from '@react-navigation/native'
import { ConnectRouteProp, ConnectNavProp } from '../types/navigation.types'
import { useWifiConnect } from '../hooks/useWifiConnect'
import { SignalBar } from '../components/SignalBar'
import { SecurityBadge } from '../components/SecurityBadge'
import { PasswordInput } from '../components/PasswordInput'
import { formatFrequency } from '../types/wifi.types'
import { layoutStyles, cardStyles, buttonStyles } from '../styles/commonStyles'
import { colors, spacing } from '../styles/theme'

export const ConnectScreen: React.FC = () => {
  const route = useRoute<ConnectRouteProp>()
  const navigation = useNavigation<ConnectNavProp>()
  const { reseau } = route.params
  const { connecter, status, erreur, reset } = useWifiConnect()

  const [password, setPassword] = useState('')

  // Reset connection state when leaving screen
  useEffect(() => {
    return () => reset()
  }, [])

  const handleConnect = () => {
    if (reseau.security !== 'OPEN' && !password) return
    connecter(reseau.ssid, password)
  }

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={layoutStyles.scrollContent}>
          <View style={styles.container}>
            {/* Wifi Network Card Summary */}
            <View style={[cardStyles.card, styles.networkSummary]}>
              <View style={styles.summaryRow}>
                <View style={styles.infoCol}>
                  <Text style={styles.ssid}>{reseau.ssid}</Text>
                  <Text style={styles.bssid}>{reseau.bssid}</Text>
                  <Text style={styles.frequency}>
                    {formatFrequency(reseau.frequency)} · {reseau.signal} dBm
                  </Text>
                </View>
                <View style={styles.badgeCol}>
                  <SignalBar signal={reseau.signal} />
                  <SecurityBadge security={reseau.security} />
                </View>
              </View>
            </View>

            {/* Connection States Handling */}
            {status === 'idle' && (
              <View style={cardStyles.card}>
                {reseau.security !== 'OPEN' ? (
                  <>
                    <Text style={styles.label}>Mot de passe du réseau</Text>
                    <View style={styles.inputSpacing}>
                      <PasswordInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Entrez le mot de passe"
                        autoFocus
                      />
                    </View>
                  </>
                ) : (
                  <Text style={styles.openNetworkMessage}>
                    Ce réseau est ouvert et ne nécessite aucun mot de passe.
                  </Text>
                )}

                <TouchableOpacity
                  style={[
                    buttonStyles.primary,
                    reseau.security !== 'OPEN' && !password && buttonStyles.primaryDisabled,
                    { width: '100%' },
                  ]}
                  onPress={handleConnect}
                  disabled={reseau.security !== 'OPEN' && !password}
                >
                  <Text style={buttonStyles.primaryText}>Se connecter</Text>
                </TouchableOpacity>
              </View>
            )}

            {status === 'connecting' && (
              <View style={[cardStyles.card, styles.statusContainer]}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.statusTitle}>Connexion en cours...</Text>
                <Text style={styles.statusSubtitle}>
                  Tentative d'association au réseau {reseau.ssid}
                </Text>
              </View>
            )}

            {status === 'connected' && (
              <View style={[cardStyles.card, styles.statusContainer]}>
                <View style={styles.successIcon}>
                  <Text style={styles.successIconText}>✓</Text>
                </View>
                <Text style={styles.statusTitleSuccess}>Connecté avec succès !</Text>
                <Text style={styles.statusSubtitle}>
                  Vous êtes désormais connecté au réseau {reseau.ssid}.
                </Text>

                <View style={styles.successActions}>
                  {reseau.security !== 'OPEN' && (
                    <TouchableOpacity
                      style={[buttonStyles.share, { width: '100%' }]}
                      onPress={() =>
                        navigation.navigate('Share', {
                          ssid: reseau.ssid,
                          password,
                        })
                      }
                    >
                      <Text style={buttonStyles.shareText}>📤 Partager le code QR</Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={[buttonStyles.secondary, { width: '100%' }]}
                    onPress={() => navigation.navigate('Scan')}
                  >
                    <Text style={buttonStyles.secondaryText}>Retour aux réseaux</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {status === 'error' && (
              <View style={[cardStyles.card, styles.statusContainer]}>
                <View style={styles.errorIcon}>
                  <Text style={styles.errorIconText}>✕</Text>
                </View>
                <Text style={styles.statusTitleError}>Échec de la connexion</Text>
                <Text style={styles.errorDetails}>{erreur || 'Erreur inconnue'}</Text>

                <View style={styles.successActions}>
                  <TouchableOpacity
                    style={[buttonStyles.primary, { width: '100%' }]}
                    onPress={reset}
                  >
                    <Text style={buttonStyles.primaryText}>Réessayer</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[buttonStyles.secondary, { width: '100%' }]}
                    onPress={() => navigation.goBack()}
                  >
                    <Text style={buttonStyles.secondaryText}>Annuler</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: spacing.xxl,
    justifyContent: 'center',
  },
  networkSummary: {
    marginBottom: spacing.xxl,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoCol: {
    flex: 1,
    marginRight: spacing.lg,
  },
  ssid: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  bssid: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  frequency: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  badgeCol: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  inputSpacing: {
    marginBottom: spacing.xl,
  },
  openNetworkMessage: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  statusContainer: {
    padding: spacing.xxxl,
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  statusTitleSuccess: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.successDark,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  statusTitleError: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.dangerDark,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  statusSubtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    lineHeight: 20,
  },
  errorDetails: {
    fontSize: 14,
    color: colors.danger,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    lineHeight: 20,
    backgroundColor: '#FEF2F2',
    padding: spacing.md,
    borderRadius: 8,
    width: '100%',
  },
  successIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIconText: {
    fontSize: 32,
    color: colors.successDark,
    fontWeight: '700',
  },
  errorIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.errorBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIconText: {
    fontSize: 28,
    color: colors.dangerDark,
    fontWeight: '700',
  },
  successActions: {
    width: '100%',
    gap: spacing.md,
  },
})

export default ConnectScreen
