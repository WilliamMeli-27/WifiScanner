// src/hooks/useWifiPermissions.ts
import { useEffect, useState, useCallback } from 'react'
import { Platform, Alert }     from 'react-native'
import {
  check, request, PERMISSIONS,
  RESULTS, Permission
} from 'react-native-permissions'

export type PermissionStatus =
  'checking' | 'granted' | 'denied' | 'blocked'

export const useWifiPermissions = () => {
  const [status, setStatus] = useState<PermissionStatus>('checking')

  const getPermissions = (): Permission[] => {
    if (Platform.OS !== 'android') return []

    // Android 13+ nécessite NEARBY_WIFI_DEVICES en plus
    const base: Permission[] = [
      PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
    ]

    if (Platform.Version >= 33) {
      base.push(PERMISSIONS.ANDROID.NEARBY_WIFI_DEVICES)
    }

    return base
  }

  const verifierPermissions = useCallback(async (): Promise<boolean> => {
    if (Platform.OS !== 'android') {
      setStatus('granted')
      return true
    }

    try {
      const permissions = getPermissions()

      // Vérifier d'abord l'état actuel
      for (const perm of permissions) {
        const result = await check(perm)

        if (result === RESULTS.DENIED) {
          // Demander la permission à l'utilisateur
          const requestResult = await request(perm)
          if (requestResult !== RESULTS.GRANTED) {
            setStatus('denied')
            Alert.alert(
              'Permission requise',
              'La permission de localisation est nécessaire pour ' +
              'scanner les réseaux WiFi.\n\n' +
              'Aller dans Paramètres → Applications → WifiScanner ' +
              '→ Permissions → Localisation → Autoriser',
              [{ text: 'OK' }]
            )
            return false
          }
        } else if (result === RESULTS.BLOCKED) {
          setStatus('blocked')
          Alert.alert(
            'Permission bloquée',
            'La permission de localisation est bloquée.\n\n' +
            'Aller dans Paramètres → Applications → WifiScanner ' +
            '→ Permissions → Localisation → Autoriser',
            [{ text: 'OK' }]
          )
          return false
        }
      }

      setStatus('granted')
      return true

    } catch (error) {
      if (__DEV__) console.error('[useWifiPermissions] Erreur:', error)
      setStatus('denied')
      return false
    }
  }, [])

  useEffect(() => {
    verifierPermissions()
  }, [verifierPermissions])

  return { status, verifierPermissions }
}