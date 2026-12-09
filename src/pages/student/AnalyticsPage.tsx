import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/DataDisplay';

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics & Progress</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
          Personal performance metrics, topic completion, and submission success rate.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1">
          <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">Acceptance Rate</span>
          <div className="text-2xl font-bold">68.4%</div>
          <Badge variant="accent">+4.2% this month</Badge>
        </Card>
        <Card className="p-5 space-y-1">
          <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">Avg. Solve Time</span>
          <div className="text-2xl font-bold">18m 40s</div>
          <span className="text-xs text-[#737373]">Medium problems</span>
        </Card>
        <Card className="p-5 space-y-1">
          <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">Total Submissions</span>
          <div className="text-2xl font-bold">412</div>
          <span className="text-xs text-[#737373]">Last 90 days</span>
        </Card>
      </div>

      <Card className="p-5 space-y-4">
        <h2 className="text-sm font-semibold">Learning Heatmap (Last 12 Weeks)</h2>
        <div className="grid grid-cols-12 gap-1.5">
          {Array.from({ length: 48 }).map((_, i) => {
            const level = i % 5;
            const bg =
              level === 0
                ? 'bg-[#F5F5F5] dark:bg-[#1A1A1A]'
                : level < 3
                ? 'bg-neutral-400 dark:bg-neutral-600'
                : 'bg-black dark:bg-white';
            return <div key={i} className={`h-4 rounded-sm ${bg}`} />;
          })}
        </div>
      </Card>

      <Card className="p-5 space-y-4">
        <h2 className="text-sm font-semibold">Topic Mastery</h2>
        <div className="space-y-3">
          {[
            { name: 'Arrays & Hashing', pct: 92 },
            { name: 'Trees & Graphs', pct: 64 },
            { name: 'Dynamic Programming', pct: 38 },
          ].map((t) => (
            <div key={t.name} className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="font-medium">{t.name}</span>
                <span className="text-[#737373]">{t.pct}%</span>
              </div>
              <ProgressBar value={t.pct} accent={t.pct > 80} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
