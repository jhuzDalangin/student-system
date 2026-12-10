import { useState } from "react";

export default function StudentCard({ student, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");

  function startEdit() {
    setForm({
      fullName: student.fullName,
      studentNumber: student.studentNumber,
      program: student.program,
      status: student.status,
    });
    setError("");
    setEditing(true);
  }

  function change(field) {
    return (e) => setForm((current) => ({ ...current, [field]: e.target.value }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    try {
      await onUpdate(student.id, form); // PUT needs every field
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  }

  if (editing && onUpdate) {
    return (
      <article>
        <form onSubmit={handleSave}>
          <label>Full Name
            <input required maxLength={120} value={form.fullName} onChange={change("fullName")} />
          </label>
          <label>Student Number
            <input required maxLength={50} value={form.studentNumber} onChange={change("studentNumber")} />
          </label>
          <label>Program
            <input required maxLength={120} value={form.program} onChange={change("program")} />
          </label>
          <label>Status
            <select value={form.status} onChange={change("status")}>
              <option value="enrolled">Enrolled</option>
              <option value="pending">Pending</option>
              <option value="withdrawn">Withdrawn</option>
            </select>
          </label>
          {error && <p role="alert">{error}</p>}
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      </article>
    );
  }

  return (
    <article>
      <h2>{student.fullName}</h2>
      <p>Student number: {student.studentNumber || "Not provided"}</p>
      <p>Program: {student.program || "Not provided"}</p>
      <p>Status: {student.status}</p>
      {onUpdate && <button type="button" onClick={startEdit}>Edit</button>}
      {onDelete && (
        <button type="button" onClick={() => onDelete(student.id)}>Delete</button>
      )}
    </article>
  );
}