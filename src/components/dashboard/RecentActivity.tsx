import { Award } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { EmptyState, Skeleton } from '../ui/DataDisplay';
import { ProgressCard } from './ProgressCard';

export interface SubmissionItem {
  id: string;
  language: string;
  status: string;
  createdAt: string;
  problem: {
    id: string;
    slug: string;
    title: string;
    difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  };
}

export interface AchievementItem {
  code: string;
  title: string;
  description: string;
  xpReward: number;
  earnedAt: string;
}

export function RecentSubmissionList({ submissions }: { submissions: SubmissionItem[] }) {
  return (
    <Card className="p-5 space-y-4">
      <h2 className="text-sm font-semibold">Recent Submissions</h2>
      {submissions.length === 0 ? (
        <EmptyState
          title="No submissions yet"
          description="Your coding problem submissions will appear here once you submit solutions."
        />
      ) : (
        <div className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
          {submissions.map((s) => (
            <div key={s.id} className="py-3 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <Badge variant={s.problem.difficulty.toLowerCase() as 'easy' | 'medium' | 'hard'}>
                  {s.problem.difficulty}
                </Badge>
                <span className="font-medium">{s.problem.title}</span>
              </div>
              <div className="flex items-center gap-3 text-[#737373] dark:text-[#A3A3A3]">
                <span className="font-mono">{s.language}</span>
                <span>{s.status}</span>
                <span>{new Date(s.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export function CourseProgressList({
  courses,
}: {
  courses: { id: string; completedCount: number; totalCount: number; course: { title: string; level: string } }[];
}) {
  return (
    <Card className="p-5 space-y-4">
      <h2 className="text-sm font-semibold">My Learning Overview</h2>
      {courses.length === 0 ? (
        <EmptyState
          title="No enrolled courses yet"
          description="Enroll in a DSA course when the learning module opens to track completion progress."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {courses.map((c) => (
            <ProgressCard
              key={c.id}
              title={c.course.title}
              subtitle={c.course.level}
              current={c.completedCount}
              total={c.totalCount}
              accent={c.totalCount > 0 && c.completedCount >= c.totalCount}
            />
          ))}
        </div>
      )}
    </Card>
  );
}

export function AchievementPreviewList({ achievements }: { achievements: AchievementItem[] }) {
  return (
    <Card className="p-5 space-y-4">
      <h2 className="text-sm font-semibold">Achievements</h2>
      {achievements.length === 0 ? (
        <EmptyState
          title="No achievements earned yet"
          description="Verified achievements will unlock automatically as you complete learning and coding milestones."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {achievements.map((a) => (
            <div
              key={a.code}
              className="p-3.5 rounded-lg border border-[#E5E5E5] dark:border-[#262626] flex items-start gap-3"
            >
              <Award className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{a.title}</span>
                  <Badge variant="outline">+{a.xpReward} XP</Badge>
                </div>
                <p className="text-[#737373] dark:text-[#A3A3A3]">{a.description}</p>
                <p className="text-[11px] text-[#737373]">Earned {new Date(a.earnedAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading dashboard">
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-9 w-40" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-44" />
    </div>
  );
}
