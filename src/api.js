
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000";

// Reusable API request function

async function request(endpoint, options = {}) {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    options
  );

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`
    );
  }

  return response.json();
}

// Check backend health

export function checkBackendHealth() {
  return request("/api/health");
}

// Get memory training activities

export function getActivities() {
  return request("/api/activities");
}

export function registerUser(data) { return request("/api/auth/register", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data)}); }
export function loginUser(data) { return request("/api/auth/login", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data)}); }
export function getCurrentUser(token) { return request("/api/auth/me", {headers:{Authorization:`Bearer ${token}`}}); }

export function getProgress(token) { return request("/api/progress", {headers:{Authorization:`Bearer ${token}`}}); }
export function saveProgress(token, activity, data) { return request(`/api/progress/${activity}`, {method:"PUT", headers:{Authorization:`Bearer ${token}`, "Content-Type":"application/json"}, body:JSON.stringify({data})}); }
