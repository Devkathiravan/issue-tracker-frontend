import { PROJECTS, PRIORITIES, ASSIGNEES } from "../data/constants";

export default function FilterBar({ filters, setFilters, dark }) {
  const selCls = `px-3 py-2 text-sm rounded-lg border outline-none cursor-pointer transition-colors ${
    dark
      ? "bg-gray-800 border-gray-700 text-gray-300 focus:border-orange-500"
      : "bg-gray-50 border-gray-200 text-gray-700 focus:border-orange-500"
  }`;

  function update(key, val) {
    setFilters((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className={`p-3.5 rounded-xl border mb-4 flex gap-2.5 flex-wrap items-center ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>

      {/* Search */}
      <div className="relative flex-1 min-w-48">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">⌕</span>
        <input
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          placeholder="Search by title or description…"
          className={`w-full pl-8 pr-3 py-2 text-sm rounded-lg border outline-none transition-colors ${
            dark
              ? "bg-gray-800 border-gray-700 text-gray-300 placeholder-gray-500 focus:border-orange-500"
              : "bg-gray-50 border-gray-200 text-gray-700 placeholder-gray-400 focus:border-orange-500"
          }`}
        />
      </div>

      <div className={`w-px h-7 ${dark ? "bg-gray-700" : "bg-gray-200"}`} />

      {/* Project */}
      <select value={filters.project} onChange={(e) => update("project", e.target.value)} className={selCls}>
        <option value="">All Projects</option>
        {PROJECTS.map((p) => <option key={p}>{p}</option>)}
      </select>

      {/* Priority */}
      <select value={filters.priority} onChange={(e) => update("priority", e.target.value)} className={selCls}>
        <option value="">All Priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>

      {/* Status */}
      <select value={filters.status} onChange={(e) => update("status", e.target.value)} className={selCls}>
        <option value="">All Statuses</option>
        <option value="OPEN">Open</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="RESOLVED">Resolved</option>
        <option value="CLOSED">Closed</option>
      </select>

      {/* Assignee */}
      <select value={filters.assignee} onChange={(e) => update("assignee", e.target.value)} className={selCls}>
        <option value="">All Assignees</option>
        {ASSIGNEES.map((a) => <option key={a}>{a}</option>)}
      </select>
    </div>
  );
}
