import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

interface CartItem {
  id: string;
  name: string;
  priceInput: string;
  qty: number;
}

const INITIAL_CART: CartItem[] = [
  { id: '1', name: 'ราคาต่อชิ้น (บาท)', priceInput: '', qty: 1 },
];

function parseValidPrice(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') return null;
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

export default function Order() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);
  const [paidMessage, setPaidMessage] = useState('');

  const updateQty = (id: string, delta: number) => {
    setPaidMessage('');
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const updatePrice = (id: string, text: string) => {
    setPaidMessage('');
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, priceInput: text } : item
      )
    );
  };

  const parsedItems = items.map((item) => ({
    ...item,
    parsedPrice: parseValidPrice(item.priceInput),
  }));

  const hasInvalidPrice = parsedItems.some((item) => item.parsedPrice === null);

  const subtotal = hasInvalidPrice
    ? 0
    : parsedItems.reduce(
        (sum, item) => sum + (item.parsedPrice as number) * item.qty,
        0
      );

  const discount = hasInvalidPrice
    ? 0
    : subtotal >= 200
      ? subtotal * 0.1
      : 0;

  const netTotal = hasInvalidPrice ? 0 : subtotal - discount;

  const handleCheckout = () => {
    Keyboard.dismiss();
    if (hasInvalidPrice) {
      setPaidMessage('กรุณากรอกราคาสินค้า');
      return;
    }
    setPaidMessage(`คิดเงินสำเร็จ ยอดสุทธิ ${netTotal.toFixed(2)} บาท`);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.header}>คิดเงิน</Text>

          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <View style={styles.priceInputRow}>
                  <TextInput
                    style={styles.priceInput}
                    value={item.priceInput}
                    onChangeText={(text) => updatePrice(item.id, text)}
                    keyboardType="decimal-pad"
                    returnKeyType="done"
                    onSubmitEditing={Keyboard.dismiss}
                    placeholder="0.00"
                    placeholderTextColor="#9ca3af"
                  />
                  <Text style={styles.itemSub}> บาท</Text>
                </View>
              </View>

              <View style={styles.qtyControls}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.id, -1)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.qtyText}>{item.qty}</Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => updateQty(item.id, 1)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <View style={styles.divider} />

          {hasInvalidPrice ? (
            <View style={styles.summaryBox}>
              <Text style={styles.invalidPriceText}>กรุณากรอกราคาสินค้า</Text>
            </View>
          ) : (
            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>ยอดรวม</Text>
                <Text style={styles.summaryValue}>{subtotal.toFixed(2)} บาท</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  ส่วนลด {subtotal >= 200 ? '(10%)' : '(0%)'}
                </Text>
                <Text style={styles.discountValue}>
                  -{discount.toFixed(2)} บาท
                </Text>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>ยอดสุทธิ</Text>
                <Text style={styles.totalValue}>{netTotal.toFixed(2)} บาท</Text>
              </View>
            </View>
          )}

          {paidMessage !== '' && (
            <Text
              style={[
                styles.statusText,
                hasInvalidPrice
                  ? styles.errorStatusText
                  : styles.successStatusText,
              ]}
            >
              {paidMessage}
            </Text>
          )}

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}
          >
            <Text style={styles.checkoutText}>ยืนยันคิดเงิน</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              Keyboard.dismiss();
              router.push('/shop');
            }}
          >
            <Text style={styles.backText}>กลับหน้าร้าน</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
    textAlign: 'center',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  itemInfo: {
    flex: 1,
    marginRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  priceInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemSub: {
    fontSize: 13,
    color: '#6b7280',
  },
  priceInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 76,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  qtyText: {
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 20,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 14,
  },
  summaryBox: {
    marginBottom: 14,
    gap: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 15,
    color: '#4b5563',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  discountValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#dc2626',
  },
  invalidPriceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
    textAlign: 'center',
    paddingVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#374151',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statusText: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  successStatusText: {
    color: '#16a34a',
  },
  errorStatusText: {
    color: '#dc2626',
  },
  checkoutButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  checkoutText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#eff6ff',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  backText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: 'bold',
  },
});