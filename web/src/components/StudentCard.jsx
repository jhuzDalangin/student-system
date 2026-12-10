export default function StudentCard({ student, onDelete }) {
  return (
    <article>
      <h2>{student.fullName}</h2>
      <p>Student number: {student.studentNumber || "Not provided"}</p>
      <p>Program: {student.program || "Not provided"}</p>
      <p>Status: {student.status}</p>
      {onDelete && (
        <button type="button" onClick={() => onDelete(student.id)}>Delete</button>
      )}
    </article>
  );
}