export const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export async function apiHealth() {
  const res = await fetch(`${API_URL}/api/health/`);
  if (!res.ok) throw new Error("API error");
  return res.json();
}
