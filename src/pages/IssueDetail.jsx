import { useState, useEffect } from "react";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import Avatar from "../components/Avatar";
import CommentBox from "../components/CommentBox";
import { fmtId } from "../data/constants";
import { updateIssueStatus, deleteIssue, getComments, postComment } from "../services/api";

export default function IssueDetail({ issue, setIssues, setPage, dark, addToast, fetchIssues }) {
  const [status, setStatus] = useState(issue.status);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch comments from backend
  useEffect(() => {
    async function loadComments() {
      try {
        const res = await getComments(issue.id);
        setComments(res.data.map((c) => ({
          id: c.id,
          author: "User",
          text: c.text,
          time: c.createdAt ? new Date(c.createdAt).toLocaleString() : "Unknown",
        })));
      } catch (err) {
        console.error("Failed to load comments:", err);
      }
    }
    loadComments();
  }, [issue.id]);

  async function patchStatus() {
    setLoading(true);
    try {
      await updateIssueStatus(issue.id, status);
      addToast("✅", "Status Updated", `PATCH /api/issues/${issue.id}/status → ${status}`, "#16a34a");
      if (fetchIssues) await fetchIssues();
    } catch (err) {
      addToast("❌", "Update Failed", err.response?.data?.message || "Could not update status", "#dc2626");
    } finally {
      setLoading(false);
    }
  }

  async function handlePostComment(text) {
    try {
      const res = await postComment(issue.id, text);
      setComments((prev) => [
        ...prev,
        {
          id: res.data.id,
          author: "You",
          text: res.data.text,
          time: res.data.createdAt ? new Date(res.data.createdAt).toLocaleString() : "Just now",
        },
      ]);
      addToast("💬", "Comment Posted", `POST /api/issues/${issue.id}/comments → 201 Created`, "#6366f1");
    } catch (err) {
      addToast("❌", "Comment Failed", err.response?.data?.message || "Could not post comment", "#dc2626");
    }
  }

  async function handleDelete() {
    try {
      await deleteIssue(issue.id);
      addToast("🗑️", "Issue Deleted", `${fmtId(issue.id)} removed`, "#dc2626");
      if (fetchIssues) await fetchIssues();
      setPage("dashboard");
    } catch (err) {
      addToast("❌", "Delete Failed", err.response?.data?.message || "Could not delete issue", "#dc2626");
    }
  }

  const selCls = `w-full px-3 py-2 text-sm rounded-lg border outline-none transition-colors ${dark
      ? "bg-gray-800 border-gray-700 text-gray-300 focus:border-orange-500"
      : "bg-gray-50 border-gray-200 text-gray-700 focus:border-orange-500"
    }`;

  return (
    <div className="max-w-5xl mx-auto px-6 py-7">
      <button
        onClick={() => setPage("dashboard")}
        className={`flex items-center gap-1.5 text-sm mb-5 transition-colors ${dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"}`}
      >
        ← Back to Dashboard
      </button>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 288px" }}>

        {/* ── Main panel ── */}
        <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>

          {/* Header */}
          <div className={`px-7 py-5 border-b ${dark ? "border-gray-800" : "border-gray-200"}`}>
            <div className="flex items-center gap-2 mb-3">
              <span className={`font-mono text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>{fmtId(issue.id)}</span>
              <StatusBadge status={issue.status} />
            </div>
            <h1 className={`text-xl font-bold leading-snug mb-3 ${dark ? "text-white" : "text-gray-900"}`}>
              {issue.title}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <PriorityBadge priority={issue.priority} />
              <span className={`text-xs font-mono px-2 py-1 rounded border ${dark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-500"}`}>
                {issue.project}
              </span>
              <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>
                Created {issue.created_at || (issue.createdAt && issue.createdAt.split("T")[0])}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className={`px-7 py-5 border-b ${dark ? "border-gray-800" : "border-gray-200"}`}>
            <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-gray-500" : "text-gray-400"}`}>
              Description
            </div>
            <p className={`text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>
              {issue.description}
            </p>
          </div>

          {/* Comments */}
          <div className="px-7 py-5">
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs font-bold uppercase tracking-wider ${dark ? "text-gray-500" : "text-gray-400"}`}>
                Comments
              </span>
              <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${dark ? "bg-gray-800 border border-gray-700 text-gray-500" : "bg-gray-100 text-gray-400"}`}>
                {comments.length}
              </span>
            </div>
            <CommentBox comments={comments} onPost={handlePostComment} dark={dark} />
          </div>
        </div>

        {/* ── Sidebar ── */}
        <div className="flex flex-col gap-3">
          <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <div className={`px-4 py-3 border-b text-xs font-bold uppercase tracking-wider ${dark ? "bg-gray-800 border-gray-700 text-gray-500" : "bg-gray-50 border-gray-200 text-gray-400"}`}>
              Details
            </div>
            <div className="p-4 space-y-4">
              {/* Status update */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${dark ? "text-gray-500" : "text-gray-400"}`}>Status</div>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={selCls}>
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="CLOSED">Closed</option>
                </select>
                <button onClick={patchStatus} disabled={loading} className="mt-2 px-3 py-1.5 bg-orange-600 text-white text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
                  {loading ? "Updating…" : "Update Status"}
                </button>
              </div>

              <div className={`h-px ${dark ? "bg-gray-800" : "bg-gray-100"}`} />

              {/* Priority */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>Priority</div>
                <PriorityBadge priority={issue.priority} />
              </div>

              {/* Project */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>Project</div>
                <span className={`text-xs font-mono px-2 py-1 rounded border ${dark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-500"}`}>
                  {issue.project}
                </span>
              </div>

              {/* Assignee */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>Assignee</div>
                <div className="flex items-center gap-2">
                  <Avatar name={issue.assignee} />
                  <span className={`text-sm ${dark ? "text-gray-300" : "text-gray-700"}`}>{issue.assignee}</span>
                </div>
              </div>

              {/* Created */}
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>Created</div>
                <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>{issue.created_at || (issue.createdAt && issue.createdAt.split("T")[0])}</span>
              </div>
            </div>
          </div>

          {/* Delete */}
          <button
            onClick={handleDelete}
            className={`w-full py-2.5 text-sm font-medium border rounded-xl transition-colors text-red-500 ${dark ? "border-red-900 hover:bg-red-950" : "border-red-200 hover:bg-red-50"}`}
          >
            🗑 Delete Issue
          </button>
        </div>
      </div>
    </div>
  );
}
