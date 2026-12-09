import { Award, Flame, Trophy, Target } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, Avatar } from '../../components/ui/DataDisplay';

export function GamificationPage() {
  const leaderboard = [
    { rank: 1, name: 'Elena Rostova', xp: '18,920', level: 19 },
    { rank: 2, name: 'Marcus Chen', xp: '16,400', level: 17 },
    { rank: 3, name: 'Aarav Mehta', xp: '12,450', level: 14 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Gamification & Rewards</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
          Track XP, levels, weekly missions, achievement badges, and leaderboard rank.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>Level 14</span>
            <Trophy className="w-4 h-4 text-[#3B82F6]" />
          </div>
          <div className="text-lg font-bold">12,450 / 15,000 XP</div>
          <ProgressBar value={83} accent />
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>Daily Streak</span>
            <Flame className="w-4 h-4 text-[#3B82F6]" />
          </div>
          <div className="text-lg font-bold">14 Days</div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>Badges Earned</span>
            <Award className="w-4 h-4 text-[#3B82F6]" />
          </div>
          <div className="text-lg font-bold">9 / 24</div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>Weekly Mission</span>
            <Target className="w-4 h-4 text-[#3B82F6]" />
          </div>
          <div className="text-lg font-bold">4 / 5 DP Problems</div>
        </Card>
      </div>

      <Card className="p-5 space-y-4">
        <h2 className="text-sm font-semibold">Global Leaderboard (Sample)</h2>
        <div className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
          {leaderboard.map((u) => (
            <div key={u.rank} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono w-5 text-[#737373]">#{u.rank}</span>
                <Avatar name={u.name} size="sm" />
                <span className="font-medium">{u.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline">Lvl {u.level}</Badge>
                <span className="font-mono font-semibold">{u.xp} XP</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
