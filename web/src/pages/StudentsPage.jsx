import { useEffect, useState } from "react";
import LoginForm from "../components/LoginForm.jsx";
import StudentForm from "../components/StudentForm.jsx";
import StudentList from "../components/StudentList.jsx";
import { getSessionStatus, login, logout } from "../services/authApi.js";
import {
  createStudent,
  deleteStudentApi,
  getStudents,
  updateStudentApi,
} from "../services/studentsApi.js";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [username, setUsername] = useState(null);
  const [status, setStatus] = useState("loading");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    Promise.all([getSessionStatus(), getStudents()])
      .then(([session, data]) => {
        setUsername(session.username);
        setStudents(data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  function handleExpiredSession(error) {
    if (error.status === 401) {
      setUsername(null);
      setApiError("Your session has expired. Please log in again.");
      return true;
    }
    return false;
  }

  async function handleLogin(credentials) {
    const result = await login(credentials); // LoginForm shows any error
    setApiError("");
    setUsername(result.username);
  }

  async function handleLogout() {
    setApiError("");
    try {
      await logout();
      setUsername(null);
    } catch (error) {
      setApiError(error.message);
    }
  }

  async function addStudent(studentData) {
    setApiError("");
    try {
      const created = await createStudent(studentData);
      setStudents((current) => [...current, created]);
    } catch (error) {
      handleExpiredSession(error);
      throw error; // let StudentForm keep its fields and show the message
    }
  }

  async function deleteStudent(id) {
    setApiError("");
    try {
      await deleteStudentApi(id);
      setStudents((current) => current.filter((student) => student.id !== id));
    } catch (error) {
      if (!handleExpiredSession(error)) setApiError(error.message);
    }
  }

  async function updateStudent(id, payload) {
    setApiError("");
    try {
      const updated = await updateStudentApi(id, payload);
      setStudents((current) =>
        current.map((student) => (student.id === updated.id ? updated : student))
      );
    } catch (error) {
      handleExpiredSession(error);
      throw error; // the card's edit form shows the message
    }
  }

  if (status === "loading") return <p>Loading students...</p>;
  if (status === "error") return <p>Unable to load students from the API.</p>;

  return (
    <main className="students-container">
      <h1>Students</h1>
      {apiError && <p role="alert" style={{ color: "#ef4444" }}>{apiError}</p>}

      <LoginForm currentUser={username} onLogin={handleLogin} onLogout={handleLogout} />

      <div className="content-layout">
        {username && (
          <div className="form-column">
            <StudentForm onAdd={addStudent} />
          </div>
        )}
        <div className="list-column">
          <StudentList
            students={students}
            onUpdate={username ? updateStudent : undefined}
            onDelete={username ? deleteStudent : undefined}
          />
        </div>
      </div>
    </main>
  );
}