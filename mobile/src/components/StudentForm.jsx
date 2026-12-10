// mobile/src/components/StudentForm.jsx
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function StudentForm({ onCreate }) {
  const [fullName, setFullName] = useState("");
  const [studentNumber, setStudentNumber] = useState("");
  const [program, setProgram] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  async function submit() {
    if (submittingRef.current) return;

    const payload = {
      fullName: fullName.trim(),
      studentNumber: studentNumber.trim(),
      program: program.trim(),
      status: "enrolled",
    };

    setError("");
    if (!payload.fullName || !payload.studentNumber || !payload.program) {
      setError("Full name, student number, and program are required.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      await onCreate(payload);
      setFullName("");
      setStudentNumber("");
      setProgram("");
    } catch (err) {
      const messages = err.fieldErrors ? Object.values(err.fieldErrors).join(" ") : "";
      setError(messages || err.message || "Could not save. Please try again.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Full name</Text>
      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Full name"
        accessibilityLabel="Full name"
        editable={!isSubmitting}
        maxLength={120}
        style={styles.input}
      />
      <Text style={styles.label}>Student number</Text>
      <TextInput
        value={studentNumber}
        onChangeText={setStudentNumber}
        placeholder="Student number"
        accessibilityLabel="Student number"
        editable={!isSubmitting}
        maxLength={50}
        style={styles.input}
      />
      <Text style={styles.label}>Program</Text>
      <TextInput
        value={program}
        onChangeText={setProgram}
        placeholder="Program"
        accessibilityLabel="Program"
        editable={!isSubmitting}
        maxLength={120}
        style={styles.input}
      />
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <Pressable
        onPress={submit}
        disabled={isSubmitting}
        accessibilityRole="button"
        accessibilityState={{ disabled: isSubmitting }}
        style={styles.button}
      >
        <Text>{isSubmitting ? "Saving..." : "Add Student"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { marginBottom: 16, gap: 8 },
  label: { fontWeight: "600" },
  input: { borderWidth: 1, padding: 10, borderRadius: 4 },
  button: { borderWidth: 1, padding: 12, alignItems: "center" },
});