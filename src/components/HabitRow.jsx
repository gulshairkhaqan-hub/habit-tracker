import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";

import { getDayKey, isToday as isTodayDate } from "../utils/dateUtils.js";
import { GRID_COLS_CLASS } from "./WeekGrid.jsx";

export default function HabitRow({
  habit,
  weekDays,
  isCompleted,
  toggleCompletion,
  renameHabit,
  deleteHabit,
  streak,
  weekCompletion = 0,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(habit.name);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Keep draft in sync when name updates from elsewhere (and we're not editing).
  useEffect(() => {
    if (!isEditing) setDraftName(habit.name);
  }, [habit.name, isEditing]);

  function startEditing() {
    setDraftName(habit.name);
    setError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftName(habit.name);
    setError("");
    setIsEditing(false);
  }

  function commitEditing() {
    const trimmed = draftName.trim();
    if (trimmed === habit.name) {
      cancelEditing();
      return;
    }
    const result = renameHabit(habit.id, draftName);
    if (result?.success) {
      setIsEditing(false);
      setError("");
    } else {
      setError(result?.error || "Could not rename habit.");
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      commitEditing();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEditing();
    }
  }

  function handleDelete() {
    const ok = window.confirm(
      `Delete "${habit.name}"? This will also remove its completion history.`
    );
    if (ok) deleteHabit(habit.id);
  }

  const todayKey = getDayKey(new Date());

  return (
    <div
      role="row"
      className={`group grid min-h-[56px] items-center border-b border-[#1F2937] bg-[#111827] transition-all duration-150 ease-out last:border-b-0 hover:-translate-y-px hover:bg-[#151C2E] hover:shadow-lg hover:shadow-black/30 ${GRID_COLS_CLASS}`}
    >
      {/* Habit name + badges + delete. Sticky so it stays put on horizontal scroll. */}
      <div
        role="cell"
        className="sticky left-0 z-[1] flex h-full items-center gap-2 bg-[#111827] px-4 transition-colors duration-150 group-hover:bg-[#151C2E]"
      >
        <div className="min-w-0 flex-1">
          {isEditing ? (
            <div className="flex flex-col">
              <label htmlFor={`habit-rename-${habit.id}`} className="sr-only">
                Rename habit
              </label>
              <input
                id={`habit-rename-${habit.id}`}
                ref={inputRef}
                type="text"
                value={draftName}
                onChange={(e) => {
                  setDraftName(e.target.value);
                  if (error) setError("");
                }}
                onBlur={commitEditing}
                onKeyDown={handleKeyDown}
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? `habit-rename-error-${habit.id}` : undefined
                }
                className="w-full rounded-lg border border-[#374151] bg-[#0A0F1E] px-2 py-1 text-sm font-medium text-[#F9FAFB] placeholder:text-[#4B5563] focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
              />
              {error ? (
                <span
                  id={`habit-rename-error-${habit.id}`}
                  role="alert"
                  className="mt-1 text-xs text-[#EF4444]"
                >
                  {error}
                </span>
              ) : null}
            </div>
          ) : (
            <button
              type="button"
              onClick={startEditing}
              className="flex w-full items-center gap-2 rounded-md py-1 text-left text-sm font-medium text-[#F9FAFB] transition-colors duration-150 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
              aria-label={`Rename habit ${habit.name}`}
              title={habit.name}
            >
              {habit.emoji ? (
                <span aria-hidden="true" className="shrink-0 text-base leading-none">
                  {habit.emoji}
                </span>
              ) : null}
              <span className="truncate">{habit.name}</span>
            </button>
          )}
        </div>

        {/* Weekly completion percentage — pill, muted background. */}
        <span
          className="hidden shrink-0 rounded-full bg-[#1F2937] px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#9CA3AF] sm:inline"
          aria-label={`Weekly completion ${weekCompletion} percent`}
          title="This week's completion"
        >
          {weekCompletion}%
        </span>

        {/* Streak — amber fire pill. */}
        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#F59E0B]"
          aria-label={`Current streak: ${streak} day${streak === 1 ? "" : "s"}`}
          title={`${streak}-day streak`}
        >
          <span aria-hidden="true">🔥</span>
          <span>{streak}</span>
        </span>

        {/* Delete — appears on row hover/focus only. */}
        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete habit ${habit.name}`}
          className="shrink-0 rounded-md p-1.5 text-[#EF4444] opacity-0 transition duration-150 hover:bg-[#EF4444]/10 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#EF4444] group-hover:opacity-100 group-focus-within:opacity-100"
          title="Delete habit"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M8.75 3a1.75 1.75 0 0 0-1.75 1.75V5H4.5a.75.75 0 0 0 0 1.5h.532l.74 9.246A2.25 2.25 0 0 0 8.014 17.75h3.972a2.25 2.25 0 0 0 2.243-2.004l.74-9.246h.531a.75.75 0 0 0 0-1.5H13V4.75A1.75 1.75 0 0 0 11.25 3h-2.5ZM8.5 4.75a.25.25 0 0 1 .25-.25h2.5a.25.25 0 0 1 .25.25V5h-3v-.25Zm-.75 3.5a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75Zm5 0a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Day toggle cells */}
      {weekDays.map((date) => {
        const completed = isCompleted(date);
        const today = isTodayDate(date);
        const dayKey = getDayKey(date);
        const isFuture = dayKey > todayKey;
        const ariaLabel = `Toggle ${habit.name} for ${format(date, "EEEE MMMM d")}`;

        // Resolve the visual state of the day circle.
        let circleClass;
        if (completed) {
          circleClass = "border-2 border-transparent bg-[#6366F1] text-white";
        } else if (today) {
          // Today, not yet done — dashed indigo ring.
          circleClass =
            "border-2 border-dashed border-[#6366F1] bg-[#1F2937] text-transparent";
        } else if (isFuture) {
          // Future day — heavily muted, no border.
          circleClass =
            "border-2 border-transparent bg-[#1F2937] text-transparent opacity-30";
        } else {
          // Past, missed — flat dark circle, no border.
          circleClass =
            "border-2 border-transparent bg-[#1F2937] text-transparent";
        }

        return (
          <div
            key={date.toISOString()}
            role="cell"
            className={`flex h-full items-center justify-center ${
              today ? "border-l-2 border-[#6366F1] bg-[#6366F1]/[0.06]" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => toggleCompletion(habit.id, date)}
              aria-label={ariaLabel}
              aria-pressed={completed}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ease-out hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:ring-offset-2 focus:ring-offset-[#111827] ${circleClass}`}
            >
              {completed ? (
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 animate-scale-in"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.59a1 1 0 0 1-1.42.006L3.29 9.793a1 1 0 1 1 1.42-1.408l3.79 3.82 6.793-6.872a1 1 0 0 1 1.41-.043Z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : null}
            </button>
          </div>
        );
      })}
    </div>
  );
}
