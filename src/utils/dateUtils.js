import {
  addDays,
  format,
  startOfWeek,
  getISOWeek,
  getISOWeekYear,
  isSameDay,
} from "date-fns";

// All week operations use Monday as the first day of the week.
const WEEK_OPTIONS = { weekStartsOn: 1 };

export function getWeekDays(weekStartDate) {
  const start = startOfWeek(weekStartDate, WEEK_OPTIONS);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function getWeekKey(date) {
  // ISO week handles year boundaries correctly (e.g. Dec 31 may belong to
  // week 1 of the following year), which a naive year+week scheme would miss.
  const week = String(getISOWeek(date)).padStart(2, "0");
  const year = getISOWeekYear(date);
  return `${year}-W${week}`;
}

export function getDayKey(date) {
  return format(date, "yyyy-MM-dd");
}

export function getThisWeekMonday() {
  return startOfWeek(new Date(), WEEK_OPTIONS);
}

export function formatDayLabel(date) {
  return format(date, "EEE");
}

export function formatDateDisplay(date) {
  const start = startOfWeek(date, WEEK_OPTIONS);
  const end = addDays(start, 6);
  // Collapse same-month ranges (e.g. "May 25 – 31, 2026") for cleaner copy.
  const sameMonth = format(start, "MMM") === format(end, "MMM");
  const startLabel = format(start, "MMM d");
  const endLabel = sameMonth ? format(end, "d") : format(end, "MMM d");
  return `${startLabel} – ${endLabel}, ${format(end, "yyyy")}`;
}

export function isToday(date) {
  return isSameDay(date, new Date());
}
