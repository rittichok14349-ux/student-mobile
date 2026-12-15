import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';
import profile from './profile';
import Calc from './calc';



export default function index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Examp this days</Text>
      <Link href="/hello" style={styles.link}>1. Hello Word</Link>
      <Link href="/counter" style={styles.link}>2.Counter (useState) </Link>
      <Link href="/greet" style={styles.link}>3.Greet (Textlnput)</Link>
      <Link href="/list" style={styles.link}>4.List (FlatList)</Link>
      <Link href="/student" style={styles.link}>5.Student จาก API</Link>
      <Link href="/profile" style={styles.link}>6.Profile</Link>
      <Link href="/calc" style={styles.link}>7.Calc</Link>
      <Link href="/recipes" style={styles.link}>8. Recipes List (FlatList)</Link>
      <Link href="/students"style={styles.link}>7. Students จาก API </Link>
      <Link href="/shop" style={styles.link}>8. Shop </Link>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBlock: 4,
  },
  link: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: 18,
    padding: 16,
    borderRadius: 12,
  }
})

