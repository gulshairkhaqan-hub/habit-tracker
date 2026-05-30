export default function DailySummary({ completed, total, percent }) {
  const hasHabits = total > 0;
  const allDone = hasHabits && completed === total;

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-gray-200">
          {hasHabits ? (
            <>
              <span className="font-semibold text-white">{completed}</span>
              <span className="text-gray-400"> of </span>
              <span className="font-semibold text-white">{total}</span>
              <span className="text-gray-400"> habits completed today</span>
            </>
          ) : (
            <span className="text-gray-400">No habits to track yet</span>
          )}
        </p>
        <span
          className={`text-sm font-semibold tabular-nums ${
            allDone ? "text-emerald-400" : "text-indigo-300"
          }`}
        >
          {percent}%
        </span>
      </div>

      <div
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Today's habit completion"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            allDone
              ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
              : "bg-gradient-to-r from-indigo-600 to-indigo-400"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
