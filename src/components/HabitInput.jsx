import { useState } from "react";

export default function HabitInput({ addHabit }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const result = addHabit(name);
    if (result?.success) {
      setName("");
      setError("");
    } else {
      setError(result?.error || "Could not add habit.");
    }
  }

  function handleChange(e) {
    setName(e.target.value);
    if (error) setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <label htmlFor="habit-name-input" className="sr-only">
        New habit name
      </label>
      <div className="flex gap-2">
        <input
          id="habit-name-input"
          type="text"
          value={name}
          onChange={handleChange}
          placeholder="e.g. Read 30 min, Exercise..."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "habit-name-error" : undefined}
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-1"
        >
          Add Habit
        </button>
      </div>
      {error ? (
        <p
          id="habit-name-error"
          role="alert"
          className="mt-2 text-sm text-rose-600"
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
