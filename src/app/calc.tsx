
import { useState } from 'react'
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native'

function calculateTotal(price: number, quantity: number): number {
  return price * quantity
}

export default function Calc() {
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')

  const p = parseFloat(price)
  const q = parseFloat(quantity)

  const isValid =
    price.trim() !== '' &&
    quantity.trim() !== '' &&
    !isNaN(p) &&
    !isNaN(q)

  const total = isValid ? calculateTotal(p, q) : 0
  const vat = total * 0.07
  const totalWithVat = total + vat

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.title}>
              เครื่องคำนวณราคารวม
            </Text>

            <TextInput
              style={styles.input}
              placeholder="ราคาสินค้า"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
              returnKeyType="next"
            />

            <TextInput
              style={styles.input}
              placeholder="จำนวน"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={quantity}
              onChangeText={setQuantity}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />

           

            {isValid ? (
              <View style={styles.result}>
                <View style={[styles.row, styles.rowTotal]}>
                  <Text style={styles.label}>ราคารวม</Text>
                  <Text style={[styles.value, { color: '#2563eb' }]}>
                    {total.toFixed(2)} บาท
                  </Text>
                </View>

                <View style={[styles.row, styles.rowVat]}>
                  <Text style={styles.label}>VAT 7%</Text>
                  <Text style={[styles.value, { color: '#d97706' }]}>
                    {vat.toFixed(2)} บาท
                  </Text>
                </View>

                <View style={[styles.row, styles.rowGrand]}>
                  <Text style={styles.label}>ราคารวม VAT 7%</Text>
                  <Text style={[styles.value, { color: '#16a34a' }]}>
                    {totalWithVat.toFixed(2)} บาท
                  </Text>
                </View>
              </View>
            ) : (
              <Text style={styles.warning}>
                กรุณากรอกราคาและจำนวน
              </Text>
            )}
          </View>
        </ScrollView>
      </View>
    </TouchableWithoutFeedback>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    gap: 16,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#f8fafc',
    color: '#1e293b',
  },
  closeKeyboard: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeKeyboardText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  result: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
  },
  rowTotal: {
    backgroundColor: '#dbeafe',
  },
  rowVat: {
    backgroundColor: '#fef3c7',
  },
  rowGrand: {
    backgroundColor: '#dcfce7',
  },
  label: {
    fontSize: 16,
    color: '#334155',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  warning: {
    fontSize: 16,
    color: '#dc2626',
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
  },
})
