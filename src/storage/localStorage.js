const HABITS_KEY = "ht_habits";
const COMPLETIONS_KEY = "ht_completions";

function safeParse(raw, fallback) {
  if (raw == null) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveHabits(habits) {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits ?? []));
  } catch (err) {
    console.error("Failed to save habits", err);
  }
}

export function loadHabits() {
  try {
    const value = safeParse(localStorage.getItem(HABITS_KEY), []);
    return Array.isArray(value) ? value : [];
  } catch (err) {
    console.error("Failed to load habits", err);
    return [];
  }
}

export function saveCompletions(completions) {
  try {
    localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions ?? {}));
  } catch (err) {
    console.error("Failed to save completions", err);
  }
}

export function loadCompletions() {
  try {
    const value = safeParse(localStorage.getItem(COMPLETIONS_KEY), {});
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch (err) {
    console.error("Failed to load completions", err);
    return {};
  }
}
