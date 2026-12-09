import { useState } from 'react';
import { Calendar, MessageSquare } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';

export function CommunityPage() {
  const [tab, setTab] = useState('contests');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Contests & Community</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            Compete in weekly rated rounds and discuss optimal solutions.
          </p>
        </div>
        <Tabs
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'contests', label: 'Contests' },
            { id: 'forum', label: 'Discussions' },
          ]}
        />
      </div>

      {tab === 'contests' ? (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="accent">Upcoming · Rated</Badge>
              <span className="text-xs font-mono text-[#737373]">Starts in 2d 14h</span>
            </div>
            <h3 className="text-base font-bold">AlgoVerse Weekly Contest #42</h3>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Sunday · 90 Minutes · 4 Problems
            </p>
            <Button variant="primary" size="sm">Register Now</Button>
          </Card>

          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="outline">Past Contest</Badge>
              <span className="text-xs font-mono text-[#737373]">1,840 Participants</span>
            </div>
            <h3 className="text-base font-bold">AlgoVerse Biweekly #19</h3>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
              Your Rank: #112 · Score: 14 / 18
            </p>
            <Button variant="outline" size="sm">View Leaderboard</Button>
          </Card>
        </div>
      ) : (
        <Card className="p-5 divide-y divide-[#E5E5E5] dark:divide-[#262626]">
          {[
            { title: 'Clean O(n) Monotonic Stack template for Histogram problems', replies: 24, tag: 'Stack' },
            { title: 'Why Binary Search on Answer works for Capacity To Ship Packages', replies: 18, tag: 'Binary Search' },
          ].map((post) => (
            <div key={post.title} className="py-3.5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">{post.title}</p>
                <Badge variant="outline">{post.tag}</Badge>
              </div>
              <span className="text-xs text-[#737373] flex items-center gap-1 shrink-0">
                <MessageSquare className="w-3.5 h-3.5" /> {post.replies}
              </span>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
