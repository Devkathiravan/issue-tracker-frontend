export default function Toast({ toasts, remove }) {
  return (
    <div className="fixed top-16 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-white border border-gray-200 rounded-xl shadow-xl p-4 flex items-start gap-3 min-w-72 max-w-sm"
          style={{ animation: "toastIn .25s ease both" }}
        >
          <span className="text-lg flex-shrink-0">{t.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold" style={{ color: t.color }}>
              {t.title}
            </div>
            <div className="text-xs text-gray-500 mt-0.5">{t.sub}</div>
          </div>
          <button
            onClick={() => remove(t.id)}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none flex-shrink-0"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
