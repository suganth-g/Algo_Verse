import { useState, type FormEvent } from 'react';
import { Target } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select, Input } from '../ui/Input';
import { ProgressBar, EmptyState } from '../ui/DataDisplay';

export interface DailyGoalItem {
  id: string;
  title: string;
  targetValue: number;
  currentVal: number;
  percentage: number;
  remaining: number;
}

export function GoalManagerCard({
  goals,
  onSaveGoal,
}: {
  goals: DailyGoalItem[];
  onSaveGoal: (title: string, targetValue: number) => Promise<void>;
}) {
  const [title, setTitle] = useState('Problems per day');
  const [targetValue, setTargetValue] = useState('3');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const val = Number(targetValue);
    if (!val || val < 1) return;
    setSaving(true);
    try {
      await onSaveGoal(title, val);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-[#3B82F6]" />
          <h2 className="text-sm font-semibold">Daily Learning Goals</h2>
        </div>
      </div>

      {goals.length === 0 ? (
        <EmptyState
          title="No daily goals configured"
          description="Set a realistic daily target for problems, minutes, or lessons below."
        />
      ) : (
        <div className="space-y-3">
          {goals.map((g) => (
            <div key={g.id} className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="font-medium">{g.title}</span>
                <span className="font-mono text-[#737373] dark:text-[#A3A3A3]">
                  {g.currentVal} / {g.targetValue} ({g.percentage}% · {g.remaining} left)
                </span>
              </div>
              <ProgressBar value={g.percentage} accent={g.percentage >= 100} />
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="pt-2 border-t border-[#E5E5E5] dark:border-[#262626] flex flex-col sm:flex-row gap-2 items-end">
        <Select
          label="Goal Type"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          options={[
            { label: 'Problems per day', value: 'Problems per day' },
            { label: 'Learning minutes per day', value: 'Learning minutes per day' },
            { label: 'Lessons per day', value: 'Lessons per day' },
          ]}
        />
        <Input
          label="Target"
          type="number"
          min={1}
          max={500}
          value={targetValue}
          onChange={(e) => setTargetValue(e.target.value)}
          className="sm:w-24"
        />
        <Button type="submit" size="md" disabled={saving}>
          {saving ? 'Saving...' : 'Save Goal'}
        </Button>
      </form>
    </Card>
  );
}
