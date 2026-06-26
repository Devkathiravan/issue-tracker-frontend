import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Dashboard   from "./pages/Dashboard";
import Kanban      from "./pages/Kanban";
import Charts      from "./pages/Charts";
import CreateIssue from "./pages/CreateIssue";
import IssueDetail from "./pages/IssueDetail";
import { getIssues } from "./services/api";

let toastCounter = 0;

export default function App() {
  // ── Global state ─────────────────────────────────────────────────────────
  const [page,        setPage]        = useState("dashboard");
  const [issues,      setIssues]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [dark,        setDark]        = useState(false);
  const [toasts,      setToasts]      = useState([]);
  const [detailIssue, setDetailIssue] = useState(null);

  // ── Fetch issues from backend on mount ──────────────────────────────────
  const fetchIssues = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getIssues();
      // Normalize createdAt → created_at for frontend compatibility
      const normalized = res.data.map((i) => ({
        ...i,
        created_at: i.createdAt ? i.createdAt.split("T")[0] : i.created_at,
      }));
      setIssues(normalized);
    } catch (err) {
      console.error("Failed to fetch issues:", err);
      addToast("❌", "Connection Error", "Could not load issues from backend", "#dc2626");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  // ── Toast helpers ─────────────────────────────────────────────────────────
  const addToast = useCallback((icon, title, sub, color = "#d4622a") => {
    const id = ++toastCounter;
    setToasts((prev) => [...prev, { id, icon, title, sub, color }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Dark mode toggle ──────────────────────────────────────────────────────
  function toggleDark() {
    setDark((d) => {
      addToast(!d ? "🌙" : "☀️", !d ? "Dark mode" : "Light mode", "Theme preference saved", "#6366f1");
      return !d;
    });
  }

  // ── Shared props ──────────────────────────────────────────────────────────
  const shared = { issues, setIssues, dark, addToast, fetchIssues };

  return (
    <div className={`${dark ? "bg-gray-950" : "bg-stone-100"} min-h-screen`}>
      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateY(16px) scale(.95); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>

      <Navbar page={page} setPage={setPage} dark={dark} toggleDark={toggleDark} />
      <Toast toasts={toasts} remove={removeToast} />

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className={`text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>Loading issues from backend…</div>
        </div>
      ) : (
        <>
          {page === "dashboard" && (
            <Dashboard {...shared} setPage={setPage} setDetailIssue={setDetailIssue} />
          )}
          {page === "kanban" && (
            <Kanban {...shared} />
          )}
          {page === "charts" && (
            <Charts issues={issues} dark={dark} />
          )}
          {page === "create" && (
            <CreateIssue setIssues={setIssues} setPage={setPage} dark={dark} addToast={addToast} fetchIssues={fetchIssues} />
          )}
          {page === "detail" && detailIssue && (
            <IssueDetail issue={detailIssue} setIssues={setIssues} setPage={setPage} dark={dark} addToast={addToast} fetchIssues={fetchIssues} />
          )}
        </>
      )}
    </div>
  );
}
