import { format } from "date-fns";

import { formatDayLabel, isToday as isTodayDate } from "../utils/dateUtils.js";
import EmptyState from "./EmptyState.jsx";
import HabitRow from "./HabitRow.jsx";

// Single source of truth for the grid template, used by both header and rows.
// Habit-name column flexes within a sensible min/max; day cells are touch-sized.
export const GRID_TEMPLATE = "minmax(180px, 1.4fr) repeat(7, minmax(48px, 64px))";

// Premium gradient accent rendered along the top edge of the main card.
const TOP_ACCENT =
  "h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400";

export default function WeekGrid({
  habits,
  weekDays,
  isCompleted,
  toggleCompletion,
  renameHabit,
  deleteHabit,
  getStreak,
  getWeekCompletion,
}) {
  if (!habits || habits.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-700 bg-gray-900 shadow-sm">
        <div aria-hidden="true" className={TOP_ACCENT} />
        <EmptyState />
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Weekly habit tracker"
      className="overflow-hidden rounded-xl border border-gray-700 bg-gray-900 shadow-sm"
    >
      <div aria-hidden="true" className={TOP_ACCENT} />
      <div className="overflow-x-auto">
        <div role="table" className="min-w-[560px]">
          {/* Header row */}
          <div
            role="row"
            className="grid border-b border-gray-800 bg-gray-900 text-xs font-bold uppercase tracking-widest text-gray-400"
            style={{ gridTemplateColumns: GRID_TEMPLATE }}
          >
            <div
              role="columnheader"
              className="sticky left-0 z-10 border-l-4 border-l-transparent bg-gray-900 px-4 py-3 text-left"
            >
              Habit
            </div>
            {weekDays.map((date) => {
              const today = isTodayDate(date);
              return (
                <div
                  key={date.toISOString()}
                  role="columnheader"
                  aria-current={today ? "date" : undefined}
                  className={`relative flex flex-col items-center justify-center py-2 ${
                    today ? "bg-indigo-900 text-indigo-300" : ""
                  }`}
                >
                  {today ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-1 top-0 h-[3px] rounded-b bg-indigo-400"
                    />
                  ) : null}
                  <span>{formatDayLabel(date)}</span>
                  <span
                    className={`mt-0.5 text-[11px] font-medium normal-case ${
                      today ? "text-indigo-300" : "text-gray-500"
                    }`}
                  >
                    {format(date, "MMM d")}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Body */}
          <div role="rowgroup">
            {habits.map((habit) => (
              <HabitRow
                key={habit.id}
                habit={habit}
                weekDays={weekDays}
                isCompleted={(date) => isCompleted(habit.id, date)}
                toggleCompletion={toggleCompletion}
                renameHabit={renameHabit}
                deleteHabit={deleteHabit}
                streak={getStreak(habit.id)}
                weekCompletion={getWeekCompletion(habit.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
