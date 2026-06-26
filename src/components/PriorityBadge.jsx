const CONFIG = {
  LOW:      "bg-green-50 text-green-700 border-green-100",
  MEDIUM:   "bg-amber-50 text-amber-700 border-amber-100",
  HIGH:     "bg-orange-50 text-orange-700 border-orange-100",
  CRITICAL: "bg-red-50 text-red-600 border-red-100",
};

export default function PriorityBadge({ priority }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${CONFIG[priority] || "bg-gray-100 text-gray-500"}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {priority}
    </span>
  );
}
