export default function DailySummary({ completed, total, percent }) {
  const hasHabits = total > 0;
  const allDone = hasHabits && completed === total;

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#111827] px-5 py-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-[#F9FAFB]">
          {hasHabits ? (
            <>
              <span className="font-semibold">{completed}</span>
              <span className="text-[#9CA3AF]"> of </span>
              <span className="font-semibold">{total}</span>
              <span className="text-[#9CA3AF]"> habits done today</span>
            </>
          ) : (
            <span className="text-[#9CA3AF]">No habits to track yet</span>
          )}
        </p>
        <span
          className={`text-sm font-semibold tabular-nums ${
            allDone ? "text-[#10B981]" : "text-[#6366F1]"
          }`}
        >
          {percent}%
        </span>
      </div>

      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1F2937]"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Today's habit completion"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ease-out ${
            allDone ? "bg-[#10B981]" : "bg-[#6366F1]"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
