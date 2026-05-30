import { useEffect, useRef, useState } from "react";

const EMOJI_CHOICES = [
  "💪", "🏃", "📚", "🧘", "💧", "🥗", "😴", "✍️",
  "🎯", "🧠", "🎸", "🦷", "💊", "🌱", "☀️", "💰",
];

export default function HabitInput({ addHabit }) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("");
  const [error, setError] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef(null);

  // Close the emoji popover on outside click or Escape.
  useEffect(() => {
    if (!pickerOpen) return undefined;

    function handlePointer(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") setPickerOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [pickerOpen]);

  function handleSubmit(e) {
    e.preventDefault();
    const result = addHabit(name, emoji);
    if (result?.success) {
      setName("");
      setEmoji("");
      setError("");
      setPickerOpen(false);
    } else {
      setError(result?.error || "Could not add habit.");
    }
  }

  function handleChange(e) {
    setName(e.target.value);
    if (error) setError("");
  }

  function pickEmoji(value) {
    setEmoji((current) => (current === value ? "" : value));
    setPickerOpen(false);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <label htmlFor="habit-name-input" className="sr-only">
        New habit name
      </label>
      <div className="flex gap-2">
        {/* Emoji picker */}
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            aria-label={emoji ? `Selected icon ${emoji}. Change icon` : "Pick an icon (optional)"}
            aria-haspopup="true"
            aria-expanded={pickerOpen}
            className="flex h-full min-h-[42px] w-12 items-center justify-center rounded-lg border border-gray-700 bg-gray-800 text-xl transition hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950"
          >
            {emoji ? (
              <span aria-hidden="true">{emoji}</span>
            ) : (
              <span aria-hidden="true" className="text-gray-500">
                {/* simple smile-face outline as the "add icon" affordance */}
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                  <circle cx="9" cy="10" r="1" fill="currentColor" />
                  <circle cx="15" cy="10" r="1" fill="currentColor" />
                  <path d="M8.5 14c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            )}
          </button>

          {pickerOpen ? (
            <div
              role="menu"
              aria-label="Choose an icon"
              className="absolute left-0 top-full z-20 mt-2 w-56 rounded-lg border border-gray-700 bg-gray-800 p-2 shadow-xl"
            >
              <div className="grid grid-cols-8 gap-1">
                {EMOJI_CHOICES.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    role="menuitemradio"
                    aria-checked={emoji === choice}
                    onClick={() => pickEmoji(choice)}
                    className={`flex h-7 w-7 items-center justify-center rounded text-lg transition hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      emoji === choice ? "bg-indigo-600/40 ring-1 ring-indigo-400" : ""
                    }`}
                  >
                    <span aria-hidden="true">{choice}</span>
                  </button>
                ))}
              </div>
              {emoji ? (
                <button
                  type="button"
                  onClick={() => {
                    setEmoji("");
                    setPickerOpen(false);
                  }}
                  className="mt-2 w-full rounded-md px-2 py-1 text-xs font-medium text-gray-400 transition hover:bg-gray-700 hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Clear icon
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        <input
          id="habit-name-input"
          type="text"
          value={name}
          onChange={handleChange}
          placeholder="e.g. Read 30 min, Exercise..."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "habit-name-error" : undefined}
          className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 shadow-sm placeholder:text-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950"
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950"
        >
          Add Habit
        </button>
      </div>
      {error ? (
        <p
          id="habit-name-error"
          role="alert"
          className="mt-2 text-sm text-red-400"
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
