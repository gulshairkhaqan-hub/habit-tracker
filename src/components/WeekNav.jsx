export default function WeekNav({
  currentWeekStart,
  goToPrev,
  goToNext,
  goToThisWeek,
  isCurrentWeek,
  formatDateDisplay,
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-700 bg-gray-900 px-3 py-2 shadow-sm">
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous week"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-200 transition hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900"
      >
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12.78 4.22a.75.75 0 0 1 0 1.06L8.06 10l4.72 4.72a.75.75 0 1 1-1.06 1.06l-5.25-5.25a.75.75 0 0 1 0-1.06l5.25-5.25a.75.75 0 0 1 1.06 0Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div className="flex flex-1 flex-col items-center text-center">
        <span
          className="text-lg font-semibold text-gray-100"
          aria-live="polite"
        >
          {formatDateDisplay(currentWeekStart)}
        </span>
        <span className="text-xs text-gray-400">
          {isCurrentWeek ? "This week" : "Viewing past or future week"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {!isCurrentWeek ? (
          <button
            type="button"
            onClick={goToThisWeek}
            className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-3 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Today
          </button>
        ) : null}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next week"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-200 transition hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M7.22 4.22a.75.75 0 0 1 1.06 0l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 0 1-1.06-1.06L11.94 10 7.22 5.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
