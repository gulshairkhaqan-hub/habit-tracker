import { subDays } from "date-fns";
import { getDayKey } from "./dateUtils.js";

/**
 * Build the flat completions key used throughout the app.
 * Shape: `${habitId}_${dayKey}`  e.g. "abc-123_2026-05-30"
 */
export function completionKey(habitId, date) {
  return `${habitId}_${getDayKey(date)}`;
}

/**
 * Calculate current streak for a habit.
 *
 * Rules:
 *  - Walk backwards from today.
 *  - If today is checked, include it; otherwise start counting from yesterday.
 *  - Stop at the first uncompleted day.
 *
 * @param {string} habitId
 * @param {Object} completions  shape: { [`${habitId}_${dayKey}`]: true }
 * @returns {number}
 */
export function calculateStreak(habitId, completions) {
  if (!habitId || !completions) return 0;

  const today = new Date();
  let cursor = today;
  let streak = 0;

  // If today isn't checked, the streak (if any) ends yesterday.
  if (!completions[completionKey(habitId, today)]) {
    cursor = subDays(today, 1);
  }

  // Safety bound prevents an unbounded loop on corrupt data.
  const MAX_LOOKBACK = 366 * 20;

  for (let i = 0; i < MAX_LOOKBACK; i++) {
    if (completions[completionKey(habitId, cursor)]) {
      streak += 1;
      cursor = subDays(cursor, 1);
    } else {
      break;
    }
  }

  return streak;
}
