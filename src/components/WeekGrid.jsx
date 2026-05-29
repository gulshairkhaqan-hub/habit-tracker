import { format } from "date-fns";

import { formatDayLabel, isToday as isTodayDate } from "../utils/dateUtils.js";
import EmptyState from "./EmptyState.jsx";
import HabitRow from "./HabitRow.jsx";

// Single source of truth for the grid template, used by both header and rows.
// Habit-name column flexes within a sensible min/max; day cells are touch-sized.
export const GRID_TEMPLATE = "minmax(180px, 1.4fr) repeat(7, minmax(48px, 64px))";

export default function WeekGrid({
  habits,
  weekDays,
  isCompleted,
  toggleCompletion,
  renameHabit,
  deleteHabit,
  getStreak,
}) {
  if (!habits || habits.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <EmptyState />
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Weekly habit tracker"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <div role="table" className="min-w-[560px]">
        {/* Header row */}
        <div
          role="row"
          className="grid border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500"
          style={{ gridTemplateColumns: GRID_TEMPLATE }}
        >
          <div
            role="columnheader"
            className="sticky left-0 z-10 bg-slate-50 px-4 py-3 text-left"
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
                  today ? "bg-indigo-50 text-indigo-700" : ""
                }`}
              >
                {today ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 top-0 h-1 rounded-b bg-indigo-500"
                  />
                ) : null}
                <span>{formatDayLabel(date)}</span>
                <span
                  className={`mt-0.5 text-[11px] font-medium normal-case ${
                    today ? "text-indigo-600" : "text-slate-400"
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
            />
          ))}
        </div>
      </div>
    </div>
  );
}
