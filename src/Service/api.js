import axios from "axios";

// ✅ Auto-detect API (local or deployed)
const base = import.meta.env.VITE_API_URL || "http://localhost:5000/";
const API_BASE = `${base.replace(/\/$/, "")}/api`;


// =======================
// 🧠 Skill APIs
// =======================
export const skillsApi = {
  // Get all skills for a user
  getAll: async (userId) =>
    (await axios.get(`${API_BASE}/skills/${userId}`)).data,

  // Create skill
  create: async (skillData) =>
    (await axios.post(`${API_BASE}/skills`, skillData)).data,

  // Delete skill
  delete: async (id) =>
    (await axios.delete(`${API_BASE}/skills/${id}`)).data,
};

// =======================
// 📘 Learning Logs APIs
// =======================
export const logsApi = {
  // Get all logs for a user
  getAll: async (userId) =>
    (await axios.get(`${API_BASE}/logs/${userId}`)).data,

  // Add log
  create: async (logData) =>
    (await axios.post(`${API_BASE}/logs`, logData)).data,

  // Delete log
  delete: async (id) =>
    (await axios.delete(`${API_BASE}/logs/${id}`)).data,
};
