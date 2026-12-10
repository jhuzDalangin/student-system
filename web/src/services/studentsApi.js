// web/src/services/studentApi.js

async function readError(response, fallback) {
  const data = await response.json().catch(() => ({}));

  let message = fallback;
  if (data.errors && typeof data.errors === "object") {
    message = Object.values(data.errors).join(" ");
  } else if (data.error) {
    message = data.error;
  }

  const error = new Error(message);
  error.status = response.status;
  return error;
}

export async function getStudents() {
  const response = await fetch("/api/students");
  if (!response.ok) {
    throw await readError(response, `Could not load students (${response.status})`);
  }
  return response.json();
}

export async function createStudent(payload) {
  const response = await fetch("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw await readError(response, `Could not create student (${response.status})`);
  }
  return response.json();
}

export async function deleteStudentApi(id) {
  const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw await readError(response, `Could not delete student (${response.status})`);
  }
  // 204 No Content: nothing to parse
}

export async function updateStudentApi(id, payload) {
  const response = await fetch(`/api/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw await readError(response, `Could not update student (${response.status})`);
  }
  return response.json();
}
