import { PROJ_COLORS, PRIO_COLORS, AVC, STATUS_LABELS } from "../data/constants";

const STATUS_COLORS = {
  OPEN: "#2563eb",
  IN_PROGRESS: "#d97706",
  RESOLVED: "#16a34a",
  CLOSED: "#64748b",
};

const PRIO_ORDER = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
const PRIO_LABELS = { CRITICAL: "Critical", HIGH: "High", MEDIUM: "Medium", LOW: "Low" };

// ── Horizontal bar chart ──────────────────────────────────────────────────
function BarChart({ data, colors, maxVal, dark, showPercent, total }) {
  return (
    <div className="flex flex-col gap-3">
      {Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .map(([key, val]) => {
          const pct = total ? Math.round((val / total) * 100) : 0;
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: colors?.[key] || "#6366f1" }} />
                  <span className={`text-xs font-medium ${dark ? "text-gray-300" : "text-gray-600"}`}>{key}</span>
                </div>
                <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>
                  {val} {showPercent && `(${pct}%)`}
                </span>
              </div>
              <div className={`h-3 rounded-full overflow-hidden ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${maxVal ? (val / maxVal) * 100 : 0}%`,
                    background: `linear-gradient(90deg, ${colors?.[key] || "#6366f1"}, ${colors?.[key] || "#6366f1"}dd)`,
                  }}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
}

// ── Stacked horizontal bar ────────────────────────────────────────────────
function StackedBar({ segments, dark }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  return (
    <div>
      <div className={`h-5 rounded-full overflow-hidden flex ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
        {segments.map((seg) => {
          const pct = (seg.value / total) * 100;
          return pct > 0 ? (
            <div
              key={seg.key}
              className="h-full transition-all duration-700 first:rounded-l-full last:rounded-r-full"
              style={{ width: `${pct}%`, background: seg.color, minWidth: "3px" }}
              title={`${seg.label}: ${seg.value} (${Math.round(pct)}%)`}
            />
          ) : null;
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2.5">
        {segments.map((seg) => (
          <div key={seg.key} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: seg.color }} />
            <span className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>{seg.label}</span>
            <span className={`text-xs font-bold ${dark ? "text-gray-300" : "text-gray-700"}`}>{seg.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Metric card ───────────────────────────────────────────────────────────
function MetricCard({ icon, label, value, sub, color, dark }) {
  return (
    <div className={`p-4 rounded-xl border transition-all hover:shadow-md ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      }`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className={`text-xs font-bold uppercase tracking-wider ${dark ? "text-gray-500" : "text-gray-400"}`}>{label}</span>
      </div>
      <div className="text-2xl font-bold" style={{ color }}>{value}</div>
      <div className={`text-xs mt-0.5 ${dark ? "text-gray-600" : "text-gray-400"}`}>{sub}</div>
    </div>
  );
}

// ── Per-project stacked status bar ────────────────────────────────────────
function ProjectStatusBreakdown({ issues, dark }) {
  const projects = {};
  issues.forEach((i) => {
    if (!projects[i.project]) projects[i.project] = { OPEN: 0, IN_PROGRESS: 0, RESOLVED: 0, CLOSED: 0 };
    projects[i.project][i.status]++;
  });

  const entries = Object.entries(projects).sort(
    (a, b) => Object.values(b[1]).reduce((s, v) => s + v, 0) - Object.values(a[1]).reduce((s, v) => s + v, 0)
  );

  return (
    <div className="space-y-4">
      {entries.map(([proj, statuses]) => {
        const projTotal = Object.values(statuses).reduce((s, v) => s + v, 0);
        return (
          <div key={proj}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded" style={{ background: PROJ_COLORS[proj] || "#6366f1" }} />
                <span className={`text-sm font-semibold ${dark ? "text-gray-200" : "text-gray-700"}`}>{proj}</span>
              </div>
              <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>{projTotal} issues</span>
            </div>
            <div className={`h-3.5 rounded-full overflow-hidden flex ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
              {Object.entries(statuses).map(([status, count]) => {
                const pct = (count / projTotal) * 100;
                return pct > 0 ? (
                  <div
                    key={status}
                    className="h-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: STATUS_COLORS[status], minWidth: "3px" }}
                    title={`${STATUS_LABELS[status]}: ${count}`}
                  />
                ) : null;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Assignee workload with status breakdown ───────────────────────────────
function AssigneeWorkload({ issues, dark }) {
  const assignees = {};
  issues.forEach((i) => {
    if (!assignees[i.assignee]) assignees[i.assignee] = { total: 0, OPEN: 0, IN_PROGRESS: 0, RESOLVED: 0, CLOSED: 0 };
    assignees[i.assignee].total++;
    assignees[i.assignee][i.status]++;
  });

  const entries = Object.entries(assignees).sort((a, b) => b[1].total - a[1].total);
  const maxCount = Math.max(...entries.map(([, v]) => v.total), 1);
  const avatarColors = ["#6366f1", "#0ea5e9", "#f59e0b", "#10b981", "#ec4899"];

  return (
    <div className="space-y-3.5">
      {entries.map(([name, data], idx) => {
        const aColor = AVC[name] || avatarColors[idx % avatarColors.length];
        const openPct = Math.round(((data.OPEN + data.IN_PROGRESS) / data.total) * 100);
        return (
          <div key={name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ background: aColor }}>
                  {name[0]}
                </div>
                <span className={`text-xs font-semibold ${dark ? "text-gray-200" : "text-gray-700"}`}>{name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs ${openPct > 60 ? "text-orange-500" : "text-green-500"} font-medium`}>
                  {openPct}% active
                </span>
                <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>{data.total} tasks</span>
              </div>
            </div>
            <div className={`h-2.5 rounded-full overflow-hidden flex ${dark ? "bg-gray-800" : "bg-gray-100"}`} style={{ width: `${(data.total / maxCount) * 100}%`, minWidth: "40px" }}>
              {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((s) => {
                const pct = (data[s] / data.total) * 100;
                return pct > 0 ? (
                  <div key={s} className="h-full transition-all duration-500" style={{ width: `${pct}%`, background: STATUS_COLORS[s], minWidth: "2px" }} />
                ) : null;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Priority-by-Project heatmap ───────────────────────────────────────────
function PriorityProjectGrid({ issues, dark }) {
  const projects = [...new Set(issues.map((i) => i.project))].sort();
  const grid = {};
  issues.forEach((i) => {
    const key = `${i.priority}-${i.project}`;
    grid[key] = (grid[key] || 0) + 1;
  });
  const maxCell = Math.max(...Object.values(grid), 1);

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className={`text-left text-xs font-bold uppercase tracking-wider pb-2 pr-3 ${dark ? "text-gray-500" : "text-gray-400"}`}></th>
            {projects.map((p) => (
              <th key={p} className={`text-center text-xs font-bold uppercase tracking-wider pb-2 px-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PRIO_ORDER.map((prio) => (
            <tr key={prio}>
              <td className="pr-3 py-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: PRIO_COLORS[prio] }} />
                  <span className={`text-xs font-medium ${dark ? "text-gray-300" : "text-gray-600"}`}>{PRIO_LABELS[prio]}</span>
                </div>
              </td>
              {projects.map((proj) => {
                const val = grid[`${prio}-${proj}`] || 0;
                const intensity = val / maxCell;
                const bg = val > 0
                  ? `${PRIO_COLORS[prio]}${Math.round(intensity * 200 + 55).toString(16).padStart(2, "0")}`
                  : (dark ? "#1f2937" : "#f9fafb");
                return (
                  <td key={proj} className="px-1 py-1 text-center">
                    <div
                      className="rounded-lg py-2 text-xs font-bold transition-all"
                      style={{ background: bg, color: val > 0 ? (intensity > 0.5 ? "#fff" : (dark ? "#d1d5db" : "#374151")) : (dark ? "#4b5563" : "#d1d5db") }}
                    >
                      {val}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// ── Main Analytics Component ──────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════════════
export default function Charts({ issues, dark }) {
  // Build data sets
  const statData = { OPEN: 0, IN_PROGRESS: 0, RESOLVED: 0, CLOSED: 0 };
  const projData = {};
  const prioData = { LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0 };
  const assignData = {};

  issues.forEach((i) => {
    statData[i.status]++;
    projData[i.project] = (projData[i.project] || 0) + 1;
    prioData[i.priority]++;
    assignData[i.assignee] = (assignData[i.assignee] || 0) + 1;
  });

  const total = issues.length;
  const maxP = Math.max(...Object.values(projData), 1);
  const maxPr = Math.max(...Object.values(prioData), 1);
  const resolved = statData.RESOLVED + statData.CLOSED;
  const resolutionRate = total ? Math.round((resolved / total) * 100) : 0;
  const criticalOpen = issues.filter((i) => i.priority === "CRITICAL" && i.status === "OPEN").length;

  // Donut chart arcs
  const r = 52, cx = 65, cy = 65, stroke = 16;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const arcs = Object.entries(statData).map(([k, v]) => {
    if (!v) return null;
    const dash = (v / total) * circ;
    const arc = (
      <circle key={k} cx={cx} cy={cy} r={r} fill="none"
        stroke={STATUS_COLORS[k]} strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeDashoffset={-offset} strokeLinecap="butt"
        transform={`rotate(-90 ${cx} ${cy})`}
        className="transition-all duration-700"
      />
    );
    offset += dash;
    return arc;
  }).filter(Boolean);

  const cardCls = `p-5 rounded-xl border ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`;
  const sectionLabel = (text) => (
    <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>{text}</div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-7">

      {/* Header */}
      <div className="mb-6">
        <h1 className={`text-xl font-bold ${dark ? "text-white" : "text-gray-900"}`}>Analytics</h1>
        <p className={`text-sm mt-0.5 ${dark ? "text-gray-400" : "text-gray-500"}`}>
          Deep insights into issue distribution, team workload, and project health
        </p>
      </div>

      {/* ══════════ Row 1: Key metrics ══════════ */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <MetricCard icon="📊" label="Total Issues" value={total} sub="Across all projects" color={dark ? "#f9fafb" : "#111827"} dark={dark} />
        <MetricCard icon="✅" label="Resolution Rate" value={`${resolutionRate}%`} sub={`${resolved} of ${total} resolved`} color={resolutionRate >= 50 ? "#16a34a" : "#d97706"} dark={dark} />
        <MetricCard icon="🔥" label="Critical Open" value={criticalOpen} sub="Needs immediate attention" color={criticalOpen > 0 ? "#dc2626" : "#16a34a"} dark={dark} />
        <MetricCard icon="👥" label="Team Size" value={Object.keys(assignData).length} sub="Active assignees" color="#6366f1" dark={dark} />
      </div>

      {/* ══════════ Row 2: Status overview + resolution bar ══════════ */}
      <div className="grid grid-cols-2 gap-4 mb-4">

        {/* Status donut chart */}
        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Issues by Status</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Current status breakdown</p>
          <div className="flex items-center gap-6">
            <svg width="130" height="130" viewBox="0 0 130 130" className="flex-shrink-0">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? "#374151" : "#e5e7eb"} strokeWidth={stroke} />
              {arcs}
              <text x={cx} y={cy - 4} textAnchor="middle" fontSize="18" fontWeight="700" fill={dark ? "#f9fafb" : "#111827"}>{total}</text>
              <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fill={dark ? "#6b7280" : "#9ca3af"}>total</text>
            </svg>
            <div className="flex flex-col gap-2.5 flex-1">
              {Object.entries(statData).map(([k, v]) => {
                const pct = total ? Math.round((v / total) * 100) : 0;
                return (
                  <div key={k}>
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: STATUS_COLORS[k] }} />
                        <span className={dark ? "text-gray-300" : "text-gray-600"}>{STATUS_LABELS[k]}</span>
                      </div>
                      <span className={`text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>
                        {v} ({pct}%)
                      </span>
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: STATUS_COLORS[k] }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status distribution stacked bar + Priority bars */}
        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Issue Flow Overview</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Status pipeline & priority distribution</p>

          {sectionLabel("Status Pipeline")}
          <StackedBar
            segments={Object.entries(statData).map(([k, v]) => ({ key: k, label: STATUS_LABELS[k], value: v, color: STATUS_COLORS[k] }))}
            dark={dark}
          />

          <div className={`my-4 h-px ${dark ? "bg-gray-800" : "bg-gray-100"}`} />

          {sectionLabel("Resolution Progress")}
          <div className="flex items-center gap-3 mt-2">
            <div className={`flex-1 h-4 rounded-full overflow-hidden ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
              <div
                className="h-full rounded-full transition-all duration-700 flex items-center justify-end pr-2"
                style={{ width: `${resolutionRate}%`, background: "linear-gradient(90deg, #f59e0b, #16a34a)" }}
              >
                {resolutionRate >= 15 && <span className="text-[10px] font-bold text-white">{resolutionRate}%</span>}
              </div>
            </div>
            {resolutionRate < 15 && <span className={`text-xs font-bold ${dark ? "text-gray-400" : "text-gray-600"}`}>{resolutionRate}%</span>}
          </div>
        </div>
      </div>

      {/* ══════════ Row 3: Projects + Priority ══════════ */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Issues by Project</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Total issues per project</p>
          <BarChart data={projData} colors={PROJ_COLORS} maxVal={maxP} dark={dark} showPercent total={total} />
        </div>

        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Issues by Priority</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Distribution across severity levels</p>
          <BarChart data={prioData} colors={PRIO_COLORS} maxVal={maxPr} dark={dark} showPercent total={total} />
        </div>
      </div>

      {/* ══════════ Row 4: Project health + Heatmap ══════════ */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Project Health</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Status breakdown per project</p>
          <ProjectStatusBreakdown issues={issues} dark={dark} />
        </div>

        <div className={cardCls}>
          <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Priority × Project Heatmap</h3>
          <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Where severity concentrates</p>
          <PriorityProjectGrid issues={issues} dark={dark} />
        </div>
      </div>

      {/* ══════════ Row 5: Team workload ══════════ */}
      <div className={cardCls}>
        <h3 className={`text-sm font-bold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>Team Workload</h3>
        <p className={`text-xs mb-4 ${dark ? "text-gray-500" : "text-gray-400"}`}>Issues per assignee with status breakdown — wider bars = more issues</p>
        <div className="flex gap-4 mb-3 flex-wrap">
          {Object.entries(STATUS_COLORS).map(([k, color]) => (
            <div key={k} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
              <span className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>{STATUS_LABELS[k]}</span>
            </div>
          ))}
        </div>
        <AssigneeWorkload issues={issues} dark={dark} />
      </div>

    </div>
  );
}
