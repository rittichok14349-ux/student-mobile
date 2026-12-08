import { StyleSheet, Text, View,FlatList  } from 'react-native'
type Student = { id: number; name: string; age: number; major: string };
import React from 'react'
import Student from './student';

const student: Student[] = [
  { id: 101, name: "Somchai", age: 18, major: "Information Technology" },
  { id: 102, name: "Somsri", age: 19, major: "Information Technology" },
  { id: 103, name: "Anan", age: 20, major: "Information Technology" },
]

export default function list() {
  return(
    <FlatList
      data={student}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({item}) => 
      <View style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        <Text> รหัส {item.id} . {item.major} </Text>

      </View>}
    />
  )
}


const styles = StyleSheet.create({
list: { padding: 16, gap: 12 },
card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, elevation: 2 },
name: { fontSize: 18, fontWeight: "bold", color: "#2563eb" },
});