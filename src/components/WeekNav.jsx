export default function WeekNav({
  currentWeekStart,
  goToPrev,
  goToNext,
  goToThisWeek,
  isCurrentWeek,
  formatDateDisplay,
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1F2937] bg-[#111827] px-3 py-2.5">
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous week"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-transparent text-[#9CA3AF] transition duration-200 hover:border-[#374151] hover:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12.78 4.22a.75.75 0 0 1 0 1.06L8.06 10l4.72 4.72a.75.75 0 1 1-1.06 1.06l-5.25-5.25a.75.75 0 0 1 0-1.06l5.25-5.25a.75.75 0 0 1 1.06 0Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div className="flex flex-1 flex-col items-center text-center">
        <span className="text-base font-bold text-[#F9FAFB]" aria-live="polite">
          {formatDateDisplay(currentWeekStart)}
        </span>
        {isCurrentWeek ? (
          <span className="text-xs text-[#9CA3AF]">This week</span>
        ) : (
          <button
            type="button"
            onClick={goToThisWeek}
            className="rounded text-xs font-medium text-[#6366F1] transition duration-150 hover:text-[#818CF8] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
          >
            Jump to this week
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next week"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-transparent text-[#9CA3AF] transition duration-200 hover:border-[#374151] hover:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M7.22 4.22a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 0 1-1.06-1.06L11.94 10 7.22 5.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}
