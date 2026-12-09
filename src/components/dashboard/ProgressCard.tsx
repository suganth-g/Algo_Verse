import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/DataDisplay';

interface ProgressCardProps {
  title: string;
  subtitle?: string;
  current: number;
  total: number;
  accent?: boolean;
}

export function ProgressCard({ title, subtitle, current, total, accent = false }: ProgressCardProps) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <Card className="p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <div>
          <p className="font-semibold text-black dark:text-white">{title}</p>
          {subtitle && <p className="text-[#737373] dark:text-[#A3A3A3]">{subtitle}</p>}
        </div>
        <span className="font-mono font-medium">{pct}%</span>
      </div>
      <ProgressBar value={pct} accent={accent} />
      <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
        {current} / {total} completed
      </p>
    </Card>
  );
}
