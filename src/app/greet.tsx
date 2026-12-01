import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function Greet() {
  const [name, setName] = useState("");
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder='พิมชื่อของคุณ'
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.text}>
          {name ? `สวัสดีคุณ ${name}` : "ยังไม่ได้พิมชื่อ" }
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 10, padding: 12, fontSize: 18 },
  text: { fontSize: 22 },
});