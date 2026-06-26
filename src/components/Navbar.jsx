const NAV_LINKS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "kanban",    label: "Kanban"    },
  { id: "charts",   label: "Analytics" },
  { id: "create",   label: "New Issue" },
];

export default function Navbar({ page, setPage, dark, toggleDark }) {
  return (
    <nav className={`${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} border-b sticky top-0 z-40 h-14 flex items-center px-6 justify-between`}>

      {/* Brand */}
      <div
        className="flex items-center gap-2.5 font-bold text-base cursor-pointer"
        onClick={() => setPage("dashboard")}
      >
        <div className="w-7 h-7 bg-orange-600 rounded-lg flex items-center justify-center text-white text-sm">
          ◈
        </div>
        <span className={dark ? "text-white" : "text-gray-900"}>IssueTracker</span>
      </div>

      {/* Links */}
      <div className="flex gap-0.5">
        {NAV_LINKS.map((l) => (
          <button
            key={l.id}
            onClick={() => setPage(l.id)}
            className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
              page === l.id
                ? dark ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"
                : dark ? "text-gray-400 hover:text-white hover:bg-gray-800"
                       : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2.5">
        {/* Live indicator */}
        <div className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border ${dark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-500"}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          Live
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDark}
          className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${dark ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"}`}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {/* New issue CTA */}
        <button
          onClick={() => setPage("create")}
          className="px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          + New Issue
        </button>
      </div>
    </nav>
  );
}
