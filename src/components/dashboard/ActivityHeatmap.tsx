import { Card } from '../ui/Card';
import { EmptyState } from '../ui/DataDisplay';

export interface CalendarEntry {
  date: string;
  problemsSolved: number;
  lessonsDone: number;
  minutesSpent: number;
  level: number;
}

interface ActivityHeatmapProps {
  entries: CalendarEntry[];
  totalActiveDays: number;
  currentStreak: number;
  longestStreak: number;
  timezone?: string;
}

export function ActivityHeatmap({
  entries,
  totalActiveDays,
  currentStreak,
  longestStreak,
  timezone = 'UTC',
}: ActivityHeatmapProps) {
  const levelClass = (level: number) => {
    if (level <= 0) return 'bg-[#F5F5F5] dark:bg-[#1A1A1A]';
    if (level === 1) return 'bg-neutral-300 dark:bg-neutral-700';
    if (level === 2) return 'bg-neutral-500 dark:bg-neutral-500';
    if (level === 3) return 'bg-neutral-800 dark:bg-neutral-300';
    return 'bg-[#3B82F6]';
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">Activity Heatmap</h2>
          <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
            Calculated in {timezone} · {totalActiveDays} active days
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span>Current streak: <strong>{currentStreak}d</strong></span>
          <span>Longest: <strong>{longestStreak}d</strong></span>
        </div>
      </div>

      {entries.length === 0 ? (
        <EmptyState
          title="No recorded activity yet"
          description="Solve a problem or complete a lesson to start building your UTC activity streak."
        />
      ) : (
        <div className="flex flex-wrap gap-1.5" role="grid" aria-label="Daily activity calendar">
          {entries.map((entry) => (
            <div
              key={entry.date}
              title={`${entry.date}: ${entry.problemsSolved} solved, ${entry.lessonsDone} lessons, ${entry.minutesSpent}m`}
              className={`w-3.5 h-3.5 rounded-sm ${levelClass(entry.level)}`}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
