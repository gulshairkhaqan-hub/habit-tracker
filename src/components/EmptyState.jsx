export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl shadow-inner"
      >
        🌱
      </div>
      <h2 className="mt-5 text-lg font-semibold text-slate-900">
        No habits yet — start building your streaks!
      </h2>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Add your first habit above. Small daily wins stack up fast — pick
        something you can actually do today.
      </p>
    </div>
  );
}
