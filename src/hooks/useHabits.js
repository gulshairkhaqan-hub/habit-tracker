import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addWeeks, isSameDay, subWeeks } from "date-fns";

import {
  loadHabits,
  loadCompletions,
  saveHabits,
  saveCompletions,
} from "../storage/localStorage.js";
import {
  getThisWeekMonday,
  getWeekDays,
} from "../utils/dateUtils.js";
import {
  calculateStreak,
  completionKey,
} from "../utils/streakUtils.js";

function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeName(name) {
  return typeof name === "string" ? name.trim() : "";
}

function nameExists(habits, name, ignoreId = null) {
  const lower = name.toLowerCase();
  return habits.some(
    (h) => h.id !== ignoreId && h.name.toLowerCase() === lower
  );
}

function validateName(habits, rawName, ignoreId = null) {
  const name = normalizeName(rawName);
  if (!name) {
    return { ok: false, name, error: "Habit name cannot be empty." };
  }
  if (nameExists(habits, name, ignoreId)) {
    return { ok: false, name, error: "A habit with this name already exists." };
  }
  return { ok: true, name, error: "" };
}

export function useHabits() {
  const [habits, setHabits] = useState(() => loadHabits());
  const [completions, setCompletions] = useState(() => loadCompletions());
  const [currentWeekStart, setCurrentWeekStart] = useState(() =>
    getThisWeekMonday()
  );

  // Skip persisting on the initial mount; the state already came from storage.
  const skipFirstHabitsSave = useRef(true);
  const skipFirstCompletionsSave = useRef(true);

  useEffect(() => {
    if (skipFirstHabitsSave.current) {
      skipFirstHabitsSave.current = false;
      return;
    }
    saveHabits(habits);
  }, [habits]);

  useEffect(() => {
    if (skipFirstCompletionsSave.current) {
      skipFirstCompletionsSave.current = false;
      return;
    }
    saveCompletions(completions);
  }, [completions]);

  const weekDays = useMemo(
    () => getWeekDays(currentWeekStart),
    [currentWeekStart]
  );

  const isCurrentWeek = useMemo(
    () => isSameDay(currentWeekStart, getThisWeekMonday()),
    [currentWeekStart]
  );

  const addHabit = useCallback(
    (rawName, emoji = "") => {
      let result = { success: false, error: "" };
      setHabits((prev) => {
        const validation = validateName(prev, rawName);
        if (!validation.ok) {
          result = { success: false, error: validation.error };
          return prev;
        }
        result = { success: true, error: "" };
        return [
          ...prev,
          {
            id: generateId(),
            name: validation.name,
            emoji: typeof emoji === "string" ? emoji : "",
            createdAt: new Date().toISOString(),
          },
        ];
      });
      return result;
    },
    []
  );

  const renameHabit = useCallback((id, rawName) => {
    let result = { success: false, error: "" };
    setHabits((prev) => {
      if (!prev.some((h) => h.id === id)) {
        result = { success: false, error: "Habit not found." };
        return prev;
      }
      const validation = validateName(prev, rawName, id);
      if (!validation.ok) {
        result = { success: false, error: validation.error };
        return prev;
      }
      result = { success: true, error: "" };
      return prev.map((h) =>
        h.id === id ? { ...h, name: validation.name } : h
      );
    });
    return result;
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    setCompletions((prev) => {
      const prefix = `${id}_`;
      let changed = false;
      const next = {};
      for (const key of Object.keys(prev)) {
        if (key.startsWith(prefix)) {
          changed = true;
          continue;
        }
        next[key] = prev[key];
      }
      return changed ? next : prev;
    });
  }, []);

  const toggleCompletion = useCallback((habitId, date) => {
    setCompletions((prev) => {
      const key = completionKey(habitId, date);
      if (prev[key]) {
        const { [key]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [key]: true };
    });
  }, []);

  const isCompleted = useCallback(
    (habitId, date) => Boolean(completions[completionKey(habitId, date)]),
    [completions]
  );

  const goToPrevWeek = useCallback(() => {
    setCurrentWeekStart((d) => subWeeks(d, 1));
  }, []);

  const goToNextWeek = useCallback(() => {
    setCurrentWeekStart((d) => addWeeks(d, 1));
  }, []);

  const goToThisWeek = useCallback(() => {
    setCurrentWeekStart(getThisWeekMonday());
  }, []);

  const getStreak = useCallback(
    (habitId) => calculateStreak(habitId, completions),
    [completions]
  );

  // Today's progress across all habits, used by the daily summary bar.
  // Always based on the real "today", independent of the viewed week.
  const todayProgress = useMemo(() => {
    const total = habits.length;
    const today = new Date();
    const completed = habits.reduce(
      (acc, h) => acc + (completions[completionKey(h.id, today)] ? 1 : 0),
      0
    );
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, percent };
  }, [habits, completions]);

  // Percentage of the currently viewed week (7 days) a habit was completed.
  const getWeekCompletion = useCallback(
    (habitId) => {
      const done = weekDays.reduce(
        (acc, day) => acc + (completions[completionKey(habitId, day)] ? 1 : 0),
        0
      );
      return Math.round((done / weekDays.length) * 100);
    },
    [weekDays, completions]
  );

  return {
    habits,
    completions,
    currentWeekStart,
    weekDays,
    addHabit,
    renameHabit,
    deleteHabit,
    toggleCompletion,
    isCompleted,
    goToPrevWeek,
    goToNextWeek,
    goToThisWeek,
    isCurrentWeek,
    getStreak,
    todayProgress,
    getWeekCompletion,
  };
}

export default useHabits;
