import { useState } from "react";
import PriorityBadge from "../components/PriorityBadge";
import Avatar from "../components/Avatar";
import { STATUS_LABELS } from "../data/constants";
import { updateIssueStatus } from "../services/api";

const COLUMNS = [
  { key: "OPEN", label: "Open", color: "#2563eb" },
  { key: "IN_PROGRESS", label: "In Progress", color: "#d97706" },
  { key: "RESOLVED", label: "Resolved", color: "#16a34a" },
  { key: "CLOSED", label: "Closed", color: "#64748b" },
];

export default function Kanban({ issues, setIssues, dark, addToast, fetchIssues }) {
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  async function handleDrop(newStatus) {
    if (!dragging || dragging.status === newStatus) {
      setDragging(null);
      setDragOver(null);
      return;
    }
    try {
      await updateIssueStatus(dragging.id, newStatus);
      addToast(
        "✅",
        "Status Updated",
        `"${dragging.title.slice(0, 35)}…" → ${STATUS_LABELS[newStatus]}`,
        "#16a34a"
      );
      if (fetchIssues) await fetchIssues();
    } catch (err) {
      addToast("❌", "Update Failed", err.response?.data?.message || "Could not update status", "#dc2626");
    }
    setDragging(null);
    setDragOver(null);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-7">
      <div className="mb-5">
        <h1 className={`text-xl font-bold ${dark ? "text-white" : "text-gray-900"}`}>Kanban Board</h1>
        <p className={`text-sm mt-0.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
          Drag and drop issues to update their status
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3.5 items-start">
        {COLUMNS.map((col) => {
          const colIssues = issues.filter((i) => i.status === col.key);
          const isOver = dragOver === col.key;

          return (
            <div
              key={col.key}
              onDragOver={(e) => { e.preventDefault(); setDragOver(col.key); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(col.key)}
              className={`rounded-xl border min-h-48 transition-colors ${dark ? "bg-gray-900 border-gray-800" : "bg-gray-50 border-gray-200"
                } ${isOver ? "border-orange-400 border-dashed bg-orange-50" : ""}`}
            >
              {/* Column header */}
              <div className={`px-4 py-3 border-b flex items-center justify-between ${dark ? "border-gray-800" : "border-gray-200"}`}>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                  <span className={`text-xs font-bold uppercase tracking-wider ${dark ? "text-gray-400" : "text-gray-500"}`}>
                    {col.label}
                  </span>
                </div>
                <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${dark ? "bg-gray-800 text-gray-500" : "bg-gray-200 text-gray-500"}`}>
                  {colIssues.length}
                </span>
              </div>

              {/* Cards */}
              <div className="p-3 flex flex-col gap-2 min-h-24">
                {colIssues.map((issue) => (
                  <div
                    key={issue.id}
                    draggable
                    onDragStart={() => setDragging(issue)}
                    onDragEnd={() => { setDragging(null); setDragOver(null); }}
                    className={`p-3 rounded-lg border cursor-grab transition-all hover:shadow-md ${dragging?.id === issue.id ? "opacity-50 rotate-1 scale-105" : ""
                      } ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}
                  >
                    <div className={`text-xs font-semibold leading-snug mb-2 ${dark ? "text-white" : "text-gray-900"}`}>
                      {issue.title}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>
                        {issue.project}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <PriorityBadge priority={issue.priority} />
                        <Avatar name={issue.assignee} />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Drop target hint */}
                {isOver && (
                  <div className="border-2 border-dashed border-orange-400 rounded-lg h-12 flex items-center justify-center text-xs text-orange-500">
                    Drop here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
