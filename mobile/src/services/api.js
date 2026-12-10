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