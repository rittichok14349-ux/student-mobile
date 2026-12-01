import { StyleSheet, Text, View, Pressable } from 'react-native'
import React, { useState } from 'react'


export default function counter() {
   const [count, setCount] = useState(0)
  return (
    <View style={styles.container}>
      <Text style={styles.number}>{count}</Text>
      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => setCount(count - 1)}>
          <Text style={styles.buttonText}>- ลด</Text>
        </Pressable>      
        <Pressable style={styles.button} onPress={() => setCount(count + 1999999999999999999999999999999999999)}>
          <Text style={styles.buttonText}>+ เพื่ม</Text>
        </Pressable> 
        </View>
      <Text style={styles.button}>My First App</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f1f5f9",
    },
    number : {
      fontSize: 72,
      fontWeight: "bold",
    },
    row: {
      flexDirection: "row",
      gap: 12,
      marginTop: 16,
    },
    button: {
      backgroundColor: "#2563eb",
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 10
    },
    buttonText: {
      color: "#fff",
      fontSize: 18
    },

})

