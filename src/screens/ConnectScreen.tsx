import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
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
import { formatFrequency } from '../types/wifi.types'

export const ConnectScreen: React.FC = () => {
  const route = useRoute<ConnectRouteProp>()
  const navigation = useNavigation<ConnectNavProp>()
  const { reseau } = route.params
  const { connecter, status, erreur, reset } = useWifiConnect()

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Reset connection state when leaving screen
  useEffect(() => {
    return () => reset()
  }, [])

  const handleConnect = () => {
    if (reseau.security !== 'OPEN' && !password) return
    connecter(reseau.ssid, password)
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.container}>
            {/* Wifi Network Card Summary */}
            <View style={styles.networkSummary}>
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
              <View style={styles.formContainer}>
                {reseau.security !== 'OPEN' ? (
                  <>
                    <Text style={styles.label}>Mot de passe du réseau</Text>
                    <View style={styles.inputContainer}>
                      <TextInput
                        style={styles.input}
                        placeholder="Entrez le mot de passe"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoFocus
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
                  </>
                ) : (
                  <Text style={styles.openNetworkMessage}>
                    Ce réseau est ouvert et ne nécessite aucun mot de passe.
                  </Text>
                )}

                <TouchableOpacity
                  style={[
                    styles.connectButton,
                    reseau.security !== 'OPEN' && !password && styles.disabledButton,
                  ]}
                  onPress={handleConnect}
                  disabled={reseau.security !== 'OPEN' && !password}
                >
                  <Text style={styles.connectButtonText}>Se connecter</Text>
                </TouchableOpacity>
              </View>
            )}

            {status === 'connecting' && (
              <View style={styles.statusContainer}>
                <ActivityIndicator size="large" color="#2563EB" />
                <Text style={styles.statusTitle}>Connexion en cours...</Text>
                <Text style={styles.statusSubtitle}>
                  Tentative d'association au réseau {reseau.ssid}
                </Text>
              </View>
            )}

            {status === 'connected' && (
              <View style={styles.statusContainer}>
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
                      style={styles.shareOptionButton}
                      onPress={() =>
                        navigation.navigate('Share', {
                          ssid: reseau.ssid,
                          password,
                        })
                      }
                    >
                      <Text style={styles.shareOptionText}>📤 Partager le code QR</Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.navigate('Scan')}
                  >
                    <Text style={styles.backButtonText}>Retour aux réseaux</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {status === 'error' && (
              <View style={styles.statusContainer}>
                <View style={styles.errorIcon}>
                  <Text style={styles.errorIconText}>✕</Text>
                </View>
                <Text style={styles.statusTitleError}>Échec de la connexion</Text>
                <Text style={styles.errorDetails}>{erreur || 'Erreur inconnue'}</Text>

                <View style={styles.successActions}>
                  <TouchableOpacity
                    style={styles.connectButton}
                    onPress={reset}
                  >
                    <Text style={styles.connectButtonText}>Réessayer</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                  >
                    <Text style={styles.backButtonText}>Annuler</Text>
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
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  networkSummary: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoCol: {
    flex: 1,
    marginRight: 16,
  },
  ssid: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  bssid: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 8,
  },
  frequency: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  badgeCol: {
    alignItems: 'flex-end',
    gap: 8,
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: '#0F172A',
  },
  toggleButton: {
    padding: 8,
  },
  toggleText: {
    fontSize: 18,
  },
  openNetworkMessage: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  connectButton: {
    backgroundColor: '#2563EB',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  disabledButton: {
    backgroundColor: '#94A3B8',
  },
  connectButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  statusContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 20,
    marginBottom: 8,
  },
  statusTitleSuccess: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16A34A',
    marginTop: 20,
    marginBottom: 8,
  },
  statusTitleError: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
    marginTop: 20,
    marginBottom: 8,
  },
  statusSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  errorDetails: {
    fontSize: 14,
    color: '#EF4444',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
    backgroundColor: '#FEF2F2',
    padding: 12,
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
    color: '#16A34A',
    fontWeight: '700',
  },
  errorIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIconText: {
    fontSize: 28,
    color: '#DC2626',
    fontWeight: '700',
  },
  successActions: {
    width: '100%',
    gap: 12,
  },
  shareOptionButton: {
    backgroundColor: '#10B981', // Emerald Green
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  shareOptionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    width: '100%',
  },
  backButtonText: {
    color: '#475569',
    fontSize: 16,
    fontWeight: '600',
  },
})

export default ConnectScreen
