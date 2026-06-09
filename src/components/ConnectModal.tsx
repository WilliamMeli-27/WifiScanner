import React, { useState } from 'react'
import { Modal, View, Text,
         TouchableOpacity, StyleSheet } from 'react-native'
import { PasswordInput } from './PasswordInput'
import { colors } from '../styles/theme'

interface Props {
  visible:   boolean
  ssid:      string
  onConnect: (password: string) => void
  onClose:   () => void
}

export const ConnectModal: React.FC<Props> = ({
  visible, ssid, onConnect, onClose
}) => {
  const [password, setPassword] = useState('')

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Connexion à {ssid}</Text>
          <PasswordInput
            value={password}
            onChangeText={setPassword}
            autoFocus
          />
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.connect}
              onPress={() => { onConnect(password); setPassword('') }}>
              <Text style={styles.connectText}>Connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay:     { flex: 1, backgroundColor: '#00000080',
                 justifyContent: 'flex-end' },
  modal:       { backgroundColor: colors.white, borderTopLeftRadius: 20,
                 borderTopRightRadius: 20, padding: 24 },
  title:       { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  buttons:     { flexDirection: 'row', gap: 12, marginTop: 20 },
  cancel:      { flex: 1, height: 48, borderRadius: 10,
                 borderWidth: 1, borderColor: colors.borderMedium,
                 justifyContent: 'center', alignItems: 'center' },
  connect:     { flex: 1, height: 48, borderRadius: 10,
                 backgroundColor: colors.primary,
                 justifyContent: 'center', alignItems: 'center' },
  connectText: { color: colors.white, fontWeight: '700', fontSize: 15 },
})
