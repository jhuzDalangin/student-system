// mobile/src/components/StudentCard.jsx
import { StyleSheet, Text, View } from "react-native";

export default function StudentCard({ student }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{student.fullName}</Text>
      <Text>Student number: {student.studentNumber}</Text>
      <Text>Program: {student.program}</Text>
      <Text>Status: {student.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, marginBottom: 8, borderWidth: 1 },
  name: { fontWeight: "600" },
});