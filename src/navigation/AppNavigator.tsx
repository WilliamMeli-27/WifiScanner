import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { RootStackParams } from '../types/navigation.types'
import { colors } from '../styles/theme'

// Screens
import ScanScreen from '../screens/ScanScreen'
import ConnectScreen from '../screens/ConnectScreen'
import NetworkDetailScreen from '../screens/NetworkDetailScreen'
import HistoryScreen from '../screens/HistoryScreen'
import ShareScreen from '../screens/ShareScreen'

const Stack = createNativeStackNavigator<RootStackParams>()

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Scan"
        screenOptions={{
          headerStyle: { backgroundColor: colors.headerBg },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Scan"
          component={ScanScreen}
          options={{ title: '📶 Scan Réseaux WiFi' }}
        />
        <Stack.Screen
          name="Connect"
          component={ConnectScreen}
          options={{ title: '🔑 Connexion Réseau' }}
        />
        <Stack.Screen
          name="NetworkDetail"
          component={NetworkDetailScreen}
          options={{ title: '🔍 Détails Réseau' }}
        />
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{ title: '📜 Historique WiFi' }}
        />
        <Stack.Screen
          name="Share"
          component={ShareScreen}
          options={{ title: '📤 Partager Clé WiFi' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}