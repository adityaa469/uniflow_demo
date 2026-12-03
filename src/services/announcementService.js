// Replace these demo/local functions with Axios requests when the Express API is ready.
// Keep API communication in this service rather than scattering fetch calls across components.

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchAnnouncements() {
  const response = await fetch(`${API_BASE_URL}/announcements`);
  if (!response.ok) throw new Error("Unable to load announcements");
  return response.json();
}

export async function submitAnnouncement(data, token) {
  const response = await fetch(`${API_BASE_URL}/announcements`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Unable to submit announcement");
  return response.json();
}