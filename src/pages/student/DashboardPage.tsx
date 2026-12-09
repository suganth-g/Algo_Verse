import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Zap, CheckCircle2, BookOpen, RefreshCw } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { dashboardService } from '../../services/dashboardService';
import { StatCard } from '../../components/dashboard/StatCard';
import { ActivityHeatmap, type CalendarEntry } from '../../components/dashboard/ActivityHeatmap';
import { GoalManagerCard, type DailyGoalItem } from '../../components/dashboard/GoalManagerCard';
import {
  RecentSubmissionList,
  CourseProgressList,
  AchievementPreviewList,
  DashboardSkeleton,
  type SubmissionItem,
  type AchievementItem,
} from '../../components/dashboard/RecentActivity';

interface OverviewData {
  statistics: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    totalSubmissions: number;
    totalXp: number;
    level: number;
    coursesEnrolled: number;
    coursesCompleted: number;
  };
  streak: {
    currentStreak: number;
    longestStreak: number;
  };
  goals: DailyGoalItem[];
  recentSubmissions: SubmissionItem[];
  learningOverview: { id: string; completedCount: number; totalCount: number; course: { title: string; level: string } }[];
  achievements: AchievementItem[];
}

interface CalendarData {
  timezone: string;
  totalActiveDays: number;
  currentStreak: number;
  longestStreak: number;
  entries: CalendarEntry[];
}

export function DashboardPage() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [calendar, setCalendar] = useState<CalendarData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [ov, cal] = await Promise.all([
        dashboardService.getOverview(),
        dashboardService.getActivityCalendar(90),
      ]);
      setOverview(ov);
      setCalendar(cal);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleSaveGoal = async (title: string, targetValue: number) => {
    await dashboardService.upsertGoal({ title, targetValue });
    await loadDashboard();
  };

  if (loading) return <DashboardSkeleton />;

  if (error || !overview) {
    return (
      <Card className="p-8 text-center space-y-3">
        <h1 className="text-lg font-bold">Dashboard Unavailable</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
          {error || 'Database connection unavailable. Ensure PostgreSQL is running.'}
        </p>
        <Button variant="outline" size="sm" onClick={loadDashboard}>
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </Button>
      </Card>
    );
  }

  const { statistics, streak } = overview;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, {user?.fullName || 'Student'}
          </h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            Level {statistics.level} · {streak.currentStreak}-day active streak
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/problems">
            <Button variant="primary" size="sm">Solve Problems</Button>
          </Link>
          <Link to="/visualizer">
            <Button variant="outline" size="sm">3D Visualizer</Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline" size="sm">Edit Profile</Button>
          </Link>
        </div>
      </div>

      {/* Real Database-Backed Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Problems Solved"
          value={statistics.totalSolved}
          icon={<CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />}
          footer={
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <Badge variant="easy">E: {statistics.easySolved}</Badge>
              <Badge variant="medium">M: {statistics.mediumSolved}</Badge>
              <Badge variant="hard">H: {statistics.hardSolved}</Badge>
            </div>
          }
        />
        <StatCard
          label="Current Streak"
          value={`${streak.currentStreak} Days`}
          sublabel={`Longest streak: ${streak.longestStreak} days`}
          icon={<Flame className="w-4 h-4 text-[#3B82F6]" />}
        />
        <StatCard
          label="Total XP"
          value={statistics.totalXp.toLocaleString()}
          sublabel={`${statistics.totalSubmissions} total submissions`}
          icon={<Zap className="w-4 h-4 text-[#3B82F6]" />}
        />
        <StatCard
          label="Courses Enrolled"
          value={statistics.coursesEnrolled}
          sublabel={`${statistics.coursesCompleted} completed`}
          icon={<BookOpen className="w-4 h-4 text-[#3B82F6]" />}
        />
      </div>

      {/* Activity Calendar + Daily Goals */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ActivityHeatmap
          entries={calendar?.entries || []}
          totalActiveDays={calendar?.totalActiveDays || 0}
          currentStreak={calendar?.currentStreak || 0}
          longestStreak={calendar?.longestStreak || 0}
          timezone={calendar?.timezone || 'UTC'}
        />
        <GoalManagerCard goals={overview.goals} onSaveGoal={handleSaveGoal} />
      </div>

      {/* Learning Overview + Recent Submissions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <CourseProgressList courses={overview.learningOverview} />
        <RecentSubmissionList submissions={overview.recentSubmissions} />
      </div>

      {/* Achievement Preview */}
      <AchievementPreviewList achievements={overview.achievements} />
    </div>
  );
}
