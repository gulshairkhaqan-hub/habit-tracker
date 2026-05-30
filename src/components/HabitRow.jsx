import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";

import { isToday as isTodayDate } from "../utils/dateUtils.js";
import { GRID_TEMPLATE } from "./WeekGrid.jsx";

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

  // Streak-tier color for the left accent border.
  // > 5 = green (hot streak), 2–5 = amber (building), 0–1 = neutral.
  const streakBorderClass =
    streak > 5
      ? "border-l-emerald-500"
      : streak >= 2
      ? "border-l-amber-500"
      : "border-l-gray-600";

  return (
    <div
      role="row"
      className="group grid items-stretch border-b border-gray-800 bg-gray-900 transition last:border-b-0 hover:bg-gray-800"
      style={{ gridTemplateColumns: GRID_TEMPLATE }}
    >
      {/* Habit name + streak + delete */}
      <div
        role="cell"
        className={`sticky left-0 z-[1] flex items-center gap-2 border-l-4 ${streakBorderClass} bg-gray-900 px-3 py-2 group-hover:bg-gray-800 sm:px-4`}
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
                className="w-full rounded-md border border-gray-600 bg-gray-800 px-2 py-1 text-sm text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {error ? (
                <span
                  id={`habit-rename-error-${habit.id}`}
                  role="alert"
                  className="mt-1 text-xs text-red-400"
                >
                  {error}
                </span>
              ) : null}
            </div>
          ) : (
            <button
              type="button"
              onClick={startEditing}
              className="flex w-full items-center gap-1.5 truncate rounded-md px-2 py-1 text-left text-sm font-semibold text-white hover:bg-gray-700/60 focus:bg-gray-700/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label={`Rename habit ${habit.name}`}
              title="Click to rename"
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

        <span
          className="hidden shrink-0 text-xs font-medium tabular-nums text-gray-500 sm:inline"
          aria-label={`Weekly completion ${weekCompletion} percent`}
          title="This week's completion"
        >
          {weekCompletion}%
        </span>

        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gray-800 px-2 py-0.5 text-xs font-semibold text-gray-300 ring-1 ring-gray-700"
          aria-label={`Current streak: ${streak} day${streak === 1 ? "" : "s"}`}
          title={`${streak}-day streak`}
        >
          <span aria-hidden="true">🔥</span>
          <span>{streak}</span>
        </span>

        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete habit ${habit.name}`}
          className="shrink-0 rounded-md p-1.5 text-gray-500 opacity-60 transition hover:bg-red-500/10 hover:text-red-400 hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400 group-hover:opacity-100 group-focus-within:opacity-100"
          title="Delete habit"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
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
        const ariaLabel = `Toggle ${habit.name} for ${format(
          date,
          "EEEE MMMM d"
        )}`;
        return (
          <div
            key={date.toISOString()}
            role="cell"
            className={`flex items-center justify-center py-2 ${
              today ? "bg-indigo-950" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => toggleCompletion(habit.id, date)}
              aria-label={ariaLabel}
              aria-pressed={completed}
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900 ${
                completed
                  ? "border-indigo-500 bg-indigo-500 text-white shadow-sm hover:bg-indigo-400"
                  : "border-gray-500 bg-gray-700 text-transparent hover:border-indigo-400 hover:text-indigo-300/40"
              }`}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.59a1 1 0 0 1-1.42.006L3.29 9.793a1 1 0 1 1 1.42-1.408l3.79 3.82 6.793-6.872a1 1 0 0 1 1.41-.043Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
