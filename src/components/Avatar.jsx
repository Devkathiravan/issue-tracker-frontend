import { AVC } from "../data/constants";

export default function Avatar({ name, size = "sm" }) {
  const sizeClass = size === "lg" ? "w-8 h-8 text-sm" : "w-6 h-6 text-xs";
  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0`}
      style={{ background: AVC[name] || "#888" }}
    >
      {name?.[0]}
    </div>
  );
}
