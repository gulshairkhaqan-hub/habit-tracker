export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#1F2937] bg-[#6366F1]/10 text-2xl"
      >
        🌱
      </div>
      <h2 className="mt-5 text-base font-semibold text-[#F9FAFB]">
        No habits yet — start building your streaks!
      </h2>
      <p className="mt-2 max-w-sm text-sm text-[#9CA3AF]">
        Add your first habit above. Small daily wins stack up fast — pick
        something you can actually do today.
      </p>
    </div>
  );
}
