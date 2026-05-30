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
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-gray-100 sm:text-3xl">
            Habit Tracker
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Build streaks, one day at a time.
          </p>
        </header>

        <section aria-label="Add habit" className="mb-4">
          <HabitInput addHabit={addHabit} />
        </section>

        <section aria-label="Today's progress" className="mb-4">
          <DailySummary
            completed={todayProgress.completed}
            total={todayProgress.total}
            percent={todayProgress.percent}
          />
        </section>

        <section aria-label="Week navigation" className="mb-4">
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
