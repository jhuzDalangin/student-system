// mobile/src/screens/StudentsScreen.jsx
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StudentCard from "../components/StudentCard";
import { getStudents } from "../services/api";

export default function StudentsScreen() {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getStudents()
      .then((data) => {
        setStudents(data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  let content;
  if (status === "loading") {
    content = <ActivityIndicator />;
  } else if (status === "error") {
    content = (
      <Text>
        Unable to load students. Check that Flask is running and that the phone can reach it.
      </Text>
    );
  } else if (students.length === 0) {
    content = <Text>No students found.</Text>;
  } else {
    content = (
      <FlatList
        data={students}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <StudentCard student={item} />}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Students</Text>
      {content}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 24, fontWeight: "600", marginBottom: 12 },
});