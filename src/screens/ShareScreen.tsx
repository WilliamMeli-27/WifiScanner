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
import { layoutStyles, buttonStyles, feedbackStyles } from '../styles/commonStyles'
import { spacing } from '../styles/theme'

export const ShareScreen: React.FC = () => {
  const route = useRoute<ShareRouteProp>()
  const navigation = useNavigation<any>()
  const { ssid, password } = route.params

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <ScrollView contentContainerStyle={layoutStyles.scrollContent}>
        <View style={styles.container}>
          {/* Introduction Tip */}
          <View style={[feedbackStyles.infoContainer, styles.infoBox]}>
            <Text style={styles.infoText}>
              💡 Partagez votre connexion instantanément avec vos proches en leur présentant ce code QR.
            </Text>
          </View>

          {/* PasswordShare Component */}
          <PasswordShare initialSsid={ssid} initialPassword={password} />

          {/* Action to go back */}
          <TouchableOpacity
            style={[buttonStyles.secondary, styles.backButton]}
            onPress={() => navigation.navigate('Scan')}
          >
            <Text style={buttonStyles.secondaryText}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xxl,
    justifyContent: 'center',
  },
  infoBox: {
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  infoText: {
    color: '#1E40AF',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  backButton: {
    marginTop: spacing.xl,
  },
})

export default ShareScreen
