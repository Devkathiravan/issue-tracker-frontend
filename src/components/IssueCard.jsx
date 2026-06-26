import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import Avatar from "./Avatar";
import { fmtId } from "../data/constants";

export default function IssueCard({ issue, onClick, dark, highlight }) {
  return (
    <tr
      onClick={onClick}
      className={`border-b cursor-pointer transition-colors last:border-b-0 ${
        dark ? "border-gray-800 hover:bg-gray-800" : "border-gray-100 hover:bg-gray-50"
      } ${highlight ? (dark ? "bg-orange-950" : "bg-orange-50") : ""}`}
    >
      {/* Title + description + ID */}
      <td className="px-4 py-3.5">
        <div className={`text-sm font-semibold mb-0.5 ${dark ? "text-white" : "text-gray-900"}`}>
          {issue.title}
        </div>
        <div className={`text-xs truncate max-w-xs mb-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>
          {issue.description}
        </div>
        <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${dark ? "bg-gray-800 text-gray-500" : "bg-gray-100 text-gray-400"}`}>
          {fmtId(issue.id)}
        </span>
      </td>

      {/* Project */}
      <td className="px-4 py-3.5">
        <span className={`text-xs font-mono font-medium px-2 py-1 rounded border ${dark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-500"}`}>
          {issue.project}
        </span>
      </td>

      {/* Priority */}
      <td className="px-4 py-3.5">
        <PriorityBadge priority={issue.priority} />
      </td>

      {/* Status */}
      <td className="px-4 py-3.5">
        <StatusBadge status={issue.status} />
      </td>

      {/* Assignee */}
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Avatar name={issue.assignee} />
          <span className={`text-sm ${dark ? "text-gray-300" : "text-gray-700"}`}>
            {issue.assignee}
          </span>
        </div>
      </td>

      {/* Created */}
      <td className={`px-4 py-3.5 text-xs font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>
        {issue.created_at}
      </td>
    </tr>
  );
}
