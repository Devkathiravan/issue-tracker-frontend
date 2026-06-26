import { STATUS_LABELS } from "../data/constants";

const CONFIG = {
  OPEN:        "bg-blue-50 text-blue-600 border-blue-100",
  IN_PROGRESS: "bg-amber-50 text-amber-600 border-amber-100",
  RESOLVED:    "bg-green-50 text-green-600 border-green-100",
  CLOSED:      "bg-slate-100 text-slate-500 border-slate-200",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${CONFIG[status] || "bg-gray-100 text-gray-500"}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status] || status}
    </span>
  );
}
