// mobile/src/services/api.js
// Replace with YOUR computer's full IPv4 address (run ipconfig).
export const API_BASE_URL = "http://192.168.1.242:5000";

export async function getStudents() {
  const response = await fetch(`${API_BASE_URL}/api/students`);
  if (!response.ok) {
    throw new Error(`Could not load students (${response.status})`);
  }
  return response.json();
}

export async function createStudent(payload) {
  const response = await fetch(`${API_BASE_URL}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(
      data?.error || `Could not create student (${response.status})`
    );
    error.status = response.status;
    error.fieldErrors = data?.errors || null;
    throw error;
  }

  if (
    !data ||
    !Number.isInteger(data.id) ||
    typeof data.fullName !== "string"
  ) {
    throw new Error("Unexpected create response. Reload the list before retrying.");
  }
  return data;
}