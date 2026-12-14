
import { STUDENT_API_URL } from '@/config';
import { Student } from '@/student';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native';

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(STUDENT_API_URL);

      if (!response.ok) {
        throw new Error("ไม่สามารถโหลดข้อมูลนักศึกษาได้");
      }

      const data: Student[] = await response.json();

      setStudents(data);

    } catch (err) {
      setError(
        "เชื่อมต่อ API ไม่สำเร็จ กรุณาตรวจสอบ IP, Wi-Fi, Firewall และการเปิด student_api"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  if (error) {
    return <Text style={styles.error}>{error}</Text>;
  }

  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>รหัสนักศึกษา: {item.id}</Text>
          <Text>อายุ: {item.age} ปี</Text>
          <Text>สาขาวิชา: {item.major}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 12
  },
  error: {
    margin: 24,
    color: "#dc2626",
    fontSize: 16
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e5e7eb"
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 8
  }
});
