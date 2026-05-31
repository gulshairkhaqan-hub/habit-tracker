import { format } from "date-fns";

import { formatDayLabel, isToday as isTodayDate } from "../utils/dateUtils.js";
import EmptyState from "./EmptyState.jsx";
import HabitRow from "./HabitRow.jsx";

// Single source of truth for the grid template, shared by header and rows.
// The habit-name column gets generous space so names aren't truncated; it
// widens further on large screens while day columns lock to 56px.
export const GRID_COLS_CLASS =
  "grid-cols-[minmax(160px,2fr)_repeat(7,minmax(44px,1fr))] lg:grid-cols-[minmax(200px,2.5fr)_repeat(7,56px)]";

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
      <div className="overflow-hidden rounded-xl border border-[#1F2937] bg-[#111827]">
        <EmptyState />
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Weekly habit tracker"
      className="overflow-hidden rounded-xl border border-[#1F2937] bg-[#111827]"
    >
      <div className="overflow-x-auto">
        <div role="table" className="min-w-[600px]">
          {/* Header row */}
          <div
            role="row"
            className={`grid border-b border-[#1F2937] ${GRID_COLS_CLASS}`}
          >
            <div
              role="columnheader"
              className="sticky left-0 z-10 bg-[#111827] px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.05em] text-[#4B5563]"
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
                  className={`flex flex-col items-center justify-center py-2 ${
                    today
                      ? "border-l-2 border-[#6366F1] bg-[#6366F1]/[0.06]"
                      : ""
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.05em] ${
                      today ? "text-[#A5B4FC]" : "text-[#9CA3AF]"
                    }`}
                  >
                    {formatDayLabel(date)}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] font-medium ${
                      today ? "text-[#818CF8]" : "text-[#4B5563]"
                    }`}
                  >
                    {format(date, "d")}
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
