import React, { useState } from 'react'
import { Modal, View, Text, TextInput,
         TouchableOpacity, StyleSheet } from 'react-native'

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
  const [show,     setShow]     = useState(false)

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Connexion à {ssid}</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Mot de passe WiFi"
              secureTextEntry={!show}
              value={password}
              onChangeText={setPassword}
              autoFocus
            />
            <TouchableOpacity onPress={() => setShow(!show)}>
              <Text style={styles.toggle}>{show ? '🙈' : '👁'}</Text>
            </TouchableOpacity>
          </View>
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
  modal:       { backgroundColor: '#fff', borderTopLeftRadius: 20,
                 borderTopRightRadius: 20, padding: 24 },
  title:       { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  inputRow:    { flexDirection: 'row', alignItems: 'center',
                 borderWidth: 1, borderColor: '#E5E7EB',
                 borderRadius: 10, paddingHorizontal: 12 },
  input:       { flex: 1, height: 48, fontSize: 15 },
  toggle:      { fontSize: 20, paddingLeft: 8 },
  buttons:     { flexDirection: 'row', gap: 12, marginTop: 20 },
  cancel:      { flex: 1, height: 48, borderRadius: 10,
                 borderWidth: 1, borderColor: '#E5E7EB',
                 justifyContent: 'center', alignItems: 'center' },
  connect:     { flex: 1, height: 48, borderRadius: 10,
                 backgroundColor: '#2756A8',
                 justifyContent: 'center', alignItems: 'center' },
  connectText: { color: '#fff', fontWeight: '700', fontSize: 15 },
})