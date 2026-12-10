// mobile/src/screens/StudentsScreen.jsx
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { createStudent, getStudents } from "../services/api";

export default function StudentsScreen() {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    getStudents()
      .then((data) => {
        if (!active) return;
        setStudents(data);
        setStatus("success");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => { active = false; };
  }, []);

  // Server first, then add the returned object to local state
  async function handleCreate(payload) {
    const created = await createStudent(payload);
    setStudents((current) => [...current, created].sort((a, b) => a.id - b.id));
  }

  let content;
  if (status === "loading") {
    content = <ActivityIndicator />;
  } else if (status === "error") {
    content = (
      <Text>
        Unable to load students. Check Flask and the LAN address, then reload the app.
      </Text>
    );
  } else {
    content = (
      <View style={styles.body}>
        <StudentForm onCreate={handleCreate} />
        <FlatList
          style={styles.list}
          data={students}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <StudentCard student={item} />}
          ListEmptyComponent={<Text>No students found.</Text>}
          keyboardShouldPersistTaps="handled"
        />
      </View>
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
  body: { flex: 1 },
  list: { flex: 1 },
});