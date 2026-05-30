const API_BASE = "http://localhost:8080"; // 🔥 FIX

export async function fetchSubjects() {
  const response = await fetch(`${API_BASE}/api/subjects`);
  return response.json();
}

export async function createSubject(subject) {
  console.log("👉 Sending to backend:", subject); // 🔥 ADD THIS

  const response = await fetch(`${API_BASE}/api/subjects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(subject)
  });

  console.log("👉 Response status:", response.status); // 🔥 ADD THIS

  return response.json();
}

export async function deleteSubject(id) {
  console.log("👉 Sending delete request for subject:", id); // 🔥 ADD THIS
  await fetch(`${API_BASE}/api/subjects/${id}`, {
    method: 'DELETE'
  });
}

// 🔥 NEW: DELETE ALL SUBJECTS
export async function deleteAllSubjects() {
  const response = await fetch(`${API_BASE}/api/subjects/all`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error("Failed to delete all subjects");
  }
}