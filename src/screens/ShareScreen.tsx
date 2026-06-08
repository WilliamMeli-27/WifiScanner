import React from 'react'
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRoute, useNavigation } from '@react-navigation/native'
import { ShareRouteProp } from '../types/navigation.types'
import { PasswordShare } from '../components/PasswordShare'

export const ShareScreen: React.FC = () => {
  const route = useRoute<ShareRouteProp>()
  const navigation = useNavigation<any>()
  const { ssid, password } = route.params

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          {/* Introduction Tip */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 Partagez votre connexion instantanément avec vos proches en leur présentant ce code QR.
            </Text>
          </View>

          {/* PasswordShare Component */}
          <PasswordShare initialSsid={ssid} initialPassword={password} />

          {/* Action to go back */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Scan')}
          >
            <Text style={styles.backButtonText}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoText: {
    color: '#1E40AF',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 20,
  },
  backButtonText: {
    color: '#475569',
    fontSize: 16,
    fontWeight: '600',
  },
})

export default ShareScreen
