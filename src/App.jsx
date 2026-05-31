import DailySummary from "./components/DailySummary.jsx";
import HabitInput from "./components/HabitInput.jsx";
import WeekGrid from "./components/WeekGrid.jsx";
import WeekNav from "./components/WeekNav.jsx";
import { useHabits } from "./hooks/useHabits.js";
import { formatDateDisplay } from "./utils/dateUtils.js";

export default function App() {
  const {
    habits,
    weekDays,
    currentWeekStart,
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
  } = useHabits();

  return (
    <div className="min-h-screen bg-navy text-[#F9FAFB]">
      <main className="mx-auto w-full max-w-[900px] px-6 py-10">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#F9FAFB]">
              Habit Tracker
            </h1>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              Build streaks, one day at a time.
            </p>
          </div>
        </header>

        <section aria-label="Add habit" className="mb-5">
          <HabitInput addHabit={addHabit} />
        </section>

        <section aria-label="Today's progress" className="mb-5">
          <DailySummary
            completed={todayProgress.completed}
            total={todayProgress.total}
            percent={todayProgress.percent}
          />
        </section>

        <section aria-label="Week navigation" className="mb-5">
          <WeekNav
            currentWeekStart={currentWeekStart}
            goToPrev={goToPrevWeek}
            goToNext={goToNextWeek}
            goToThisWeek={goToThisWeek}
            isCurrentWeek={isCurrentWeek}
            formatDateDisplay={formatDateDisplay}
          />
        </section>

        <section aria-label="Weekly habits">
          <WeekGrid
            habits={habits}
            weekDays={weekDays}
            isCompleted={isCompleted}
            toggleCompletion={toggleCompletion}
            renameHabit={renameHabit}
            deleteHabit={deleteHabit}
            getStreak={getStreak}
            getWeekCompletion={getWeekCompletion}
          />
        </section>
      </main>
    </div>
  );
}
