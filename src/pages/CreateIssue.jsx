import { useState } from "react";
import { PROJECTS, PRIORITIES, ASSIGNEES } from "../data/constants";
import { createIssue } from "../services/api";

const EMPTY_FORM = {
  title: "",
  description: "",
  project: "",
  priority: "",
  status: "OPEN",
  assignee: "",
};

export default function CreateIssue({ setIssues, setPage, dark, addToast, fetchIssues }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field, val) {
    setForm((prev) => ({ ...prev, [field]: val }));
    // Clear error on edit
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate() {
    const e = {};
    if (!form.title.trim() || form.title.length > 255) e.title = "Title is required (max 255 chars)";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.project) e.project = "Select a project";
    if (!form.priority) e.priority = "Select a priority";
    if (!form.assignee) e.assignee = "Select an assignee";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit() {
    if (!validate() || submitting) return;
    setSubmitting(true);
    try {
      await createIssue(form);
      setSuccess(true);
      addToast("⚡", "Issue Created", `"${form.title}" added to ${form.project}`, "#2563eb");
      if (fetchIssues) await fetchIssues();
      setTimeout(() => { setSuccess(false); setForm(EMPTY_FORM); setPage("dashboard"); }, 1800);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.messages || "Failed to create issue";
      addToast("❌", "Create Failed", typeof msg === "object" ? JSON.stringify(msg) : msg, "#dc2626");
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls = (field) =>
    `w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-colors ${dark
      ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500 focus:border-orange-500"
      : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-orange-500"
    } ${errors[field] ? "border-red-400 focus:border-red-400" : ""}`;

  // ── Success screen ──────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 border-2 border-green-200 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">✅</div>
        <div className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-gray-900"}`}>Issue Created Successfully</div>
        <div className={`text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>Broadcasting to connected clients… redirecting to dashboard.</div>
      </div>
    );
  }

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto px-6 py-7">
      <button
        onClick={() => setPage("dashboard")}
        className={`flex items-center gap-1.5 text-sm mb-5 transition-colors ${dark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"}`}
      >
        ← Back to Dashboard
      </button>

      <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>

        {/* Card header */}
        <div className={`px-7 py-5 border-b ${dark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
          <h2 className={`text-base font-bold ${dark ? "text-white" : "text-gray-900"}`}>Report New Issue</h2>
          <p className={`text-xs mt-0.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>
            All fields required. Validated server-side via POST /api/issues
          </p>
        </div>

        {/* Fields */}
        <div className="p-7 space-y-5">
          {/* Title */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
              Title <span className="text-orange-500">*</span>
            </label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Login page throws 500 on empty email"
              className={inputCls("title")}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">⚠ {errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
              Description <span className="text-orange-500">*</span>
            </label>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Steps to reproduce, expected vs actual behaviour…"
              rows={4}
              className={`${inputCls("description")} resize-y leading-relaxed`}
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">⚠ {errors.description}</p>}
          </div>

          {/* Project + Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Project <span className="text-orange-500">*</span>
              </label>
              <select value={form.project} onChange={(e) => update("project", e.target.value)} className={inputCls("project")}>
                <option value="">Select project…</option>
                {PROJECTS.map((p) => <option key={p}>{p}</option>)}
              </select>
              {errors.project && <p className="text-red-500 text-xs mt-1">⚠ {errors.project}</p>}
            </div>
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Priority <span className="text-orange-500">*</span>
              </label>
              <select value={form.priority} onChange={(e) => update("priority", e.target.value)} className={inputCls("priority")}>
                <option value="">Select priority…</option>
                {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
              </select>
              {errors.priority && <p className="text-red-500 text-xs mt-1">⚠ {errors.priority}</p>}
            </div>
          </div>

          {/* Assignee + Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Assignee <span className="text-orange-500">*</span>
              </label>
              <select value={form.assignee} onChange={(e) => update("assignee", e.target.value)} className={inputCls("assignee")}>
                <option value="">Select assignee…</option>
                {ASSIGNEES.map((a) => <option key={a}>{a}</option>)}
              </select>
              {errors.assignee && <p className="text-red-500 text-xs mt-1">⚠ {errors.assignee}</p>}
            </div>
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Initial Status
              </label>
              <select value={form.status} onChange={(e) => update("status", e.target.value)} className={inputCls("status")}>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-7 py-4 border-t flex justify-end gap-3 ${dark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
          <button
            onClick={() => setPage("dashboard")}
            className={`px-5 py-2.5 text-sm font-medium border rounded-lg transition-colors ${dark ? "border-gray-600 text-gray-400 hover:bg-gray-700" : "border-gray-300 text-gray-600 hover:bg-gray-100"}`}
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-5 py-2.5 text-sm font-semibold bg-orange-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            ⚡ Submit Issue
          </button>
        </div>
      </div>
    </div>
  );
}
