import { useState } from "react";
import FilterBar from "../components/FilterBar";
import IssueCard from "../components/IssueCard";
import { fmtId } from "../data/constants";
import { exportIssuesCSV, createIssue } from "../services/api";

const STAT_CARDS = [
  { key: "OPEN", label: "Open", sub: "Needs attention", color: "#2563eb" },
  { key: "IN_PROGRESS", label: "In Progress", sub: "Being worked on", color: "#d97706" },
  { key: "RESOLVED", label: "Resolved", sub: "Awaiting closure", color: "#16a34a" },
  { key: "CLOSED", label: "Closed", sub: "Completed", color: "#64748b" },
];

export default function Dashboard({ issues, setIssues, setPage, setDetailIssue, dark, addToast, fetchIssues }) {
  const [filters, setFilters] = useState({ search: "", project: "", priority: "", status: "", assignee: "" });
  const [newId, setNewId] = useState(null);

  // Count per status across ALL issues (not filtered)
  const counts = { OPEN: 0, IN_PROGRESS: 0, RESOLVED: 0, CLOSED: 0 };
  issues.forEach((i) => counts[i.status]++);

  // Apply filters
  const filtered = issues.filter((i) => {
    if (filters.project && i.project !== filters.project) return false;
    if (filters.priority && i.priority !== filters.priority) return false;
    if (filters.status && i.status !== filters.status) return false;
    if (filters.assignee && i.assignee !== filters.assignee) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!i.title.toLowerCase().includes(q) && !i.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  // Click a stat card → filter by that status (toggle off if already active)
  function filterByStatus(key) {
    setFilters((prev) => ({ ...prev, status: prev.status === key ? "" : key }));
  }

  // CSV export from backend
  async function exportCSV() {
    try {
      const res = await exportIssuesCSV();
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a"); a.href = url; a.download = "issues_export.csv"; a.click();
      URL.revokeObjectURL(url);
      addToast("📥", "CSV Exported", `Issues exported from backend`, "#16a34a");
    } catch (err) {
      addToast("❌", "Export Failed", err.response?.data?.message || "Could not export CSV", "#dc2626");
    }
  }

  // Simulate a real-time WebSocket push (creates a real issue via API)
  async function simulateNew() {
    const titles = ["Cache causes stale data", "Rate limiter blocks valid requests", "Image upload fails on PNG", "Pagination off-by-one"];
    const picks = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const issue = {
      title: picks(titles) + " " + Date.now(),
      description: "Auto-simulated issue via WebSocket broadcast.",
      project: picks(["Alpha", "Beta", "Gamma", "Delta"]),
      priority: picks(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
      status: "OPEN",
      assignee: picks(["Alice", "Bob", "Carol", "David", "Eve"]),
    };
    try {
      await createIssue(issue);
      addToast("⚡", "New Issue Broadcast", `"${issue.title}" created`, "#2563eb");
      if (fetchIssues) await fetchIssues();
    } catch (err) {
      addToast("❌", "Simulate Failed", err.response?.data?.message || "Could not create issue", "#dc2626");
    }
  }

  const outlineBtnCls = `px-3.5 py-2 text-xs font-semibold border rounded-lg flex items-center gap-1.5 transition-colors ${dark ? "border-gray-600 text-gray-300 hover:bg-gray-800" : "border-gray-300 text-gray-600 hover:bg-gray-50"
    }`;

  return (
    <div className="max-w-6xl mx-auto px-6 py-7">

      {/* Page header */}
      <div className="flex items-start justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className={`text-xl font-bold ${dark ? "text-white" : "text-gray-900"}`}>All Issues</h1>
          <p className={`text-sm mt-0.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
            Track and manage issues across all 4 projects
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className={outlineBtnCls}>↓ Export CSV</button>
          <button onClick={simulateNew} className={outlineBtnCls}>⚡ Simulate</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {STAT_CARDS.map(({ key, label, sub, color }) => (
          <div
            key={key}
            onClick={() => filterByStatus(key)}
            className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
              } ${filters.status === key ? "ring-2 ring-orange-500" : ""}`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${dark ? "text-gray-500" : "text-gray-400"}`}>
                {label}
              </span>
              <span className="w-2 h-2 rounded-full" style={{ background: color }} />
            </div>
            <div className="text-3xl font-bold" style={{ color }}>{counts[key]}</div>
            <div className={`text-xs mt-0.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <FilterBar filters={filters} setFilters={setFilters} dark={dark} />

      {/* Table */}
      <div className={`rounded-xl border overflow-hidden ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
        <table className="w-full border-collapse">
          <thead>
            <tr className={`border-b ${dark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
              {["Issue", "Project", "Priority", "Status", "Assignee", "Created"].map((h) => (
                <th key={h} className={`px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider ${dark ? "text-gray-500" : "text-gray-400"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-16">
                  <div className="text-4xl mb-3 opacity-30">◎</div>
                  <div className={`font-semibold mb-1 ${dark ? "text-gray-400" : "text-gray-600"}`}>No issues found</div>
                  <div className={`text-sm ${dark ? "text-gray-600" : "text-gray-400"}`}>Try adjusting your search or filters</div>
                </td>
              </tr>
            ) : (
              filtered.map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  dark={dark}
                  highlight={issue.id === newId}
                  onClick={() => { setDetailIssue(issue); setPage("detail"); }}
                />
              ))
            )}
          </tbody>
        </table>

        {/* Footer */}
        <div className={`px-4 py-2.5 border-t flex justify-between items-center text-xs ${dark ? "bg-gray-800 border-gray-700 text-gray-500" : "bg-gray-50 border-gray-200 text-gray-400"}`}>
          <span>{filtered.length} of {issues.length} issues</span>
          <span className="font-mono">GET /api/issues</span>
        </div>
      </div>
    </div>
  );
}
