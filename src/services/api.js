import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

// ── Interceptor: catches network errors globally ──────────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);

// ── Issues ────────────────────────────────────────────────────────────────────
export const getIssues = (params = {}) => api.get("/issues", { params });
// params: { project, priority, status, assignee, search }

export const getIssueById = (id) => api.get(`/issues/${id}`);

export const createIssue = (data) => api.post("/issues", data);

export const updateIssueStatus = (id, status) =>
  api.patch(`/issues/${id}/status`, { status });

export const deleteIssue = (id) => api.delete(`/issues/${id}`);

export const exportIssuesCSV = () =>
  api.get("/issues/export", { responseType: "blob" });

// ── Comments ──────────────────────────────────────────────────────────────────
export const getComments = (issueId) =>
  api.get(`/issues/${issueId}/comments`);

export const postComment = (issueId, text) =>
  api.post(`/issues/${issueId}/comments`, { text });

export default api;
