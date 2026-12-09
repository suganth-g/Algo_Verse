import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { SearchInput, Select } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';

const problems = [
  { id: 1, title: 'Two Sum', difficulty: 'easy' as const, topic: 'Arrays', company: 'Google', acceptance: '52.4%', solved: true },
  { id: 2, title: 'Valid Parentheses', difficulty: 'easy' as const, topic: 'Stack', company: 'Meta', acceptance: '41.2%', solved: true },
  { id: 3, title: 'LRU Cache', difficulty: 'medium' as const, topic: 'Design', company: 'Amazon', acceptance: '42.8%', solved: false },
  { id: 4, title: 'Longest Increasing Subsequence', difficulty: 'medium' as const, topic: 'DP', company: 'Microsoft', acceptance: '55.1%', solved: false },
  { id: 5, title: 'Word Ladder', difficulty: 'hard' as const, topic: 'Graphs', company: 'Google', acceptance: '38.6%', solved: false },
];

export function ProblemsPage() {
  const [query, setQuery] = useState('');
  const [diff, setDiff] = useState('all');
  const [selected, setSelected] = useState(problems[0]);
  const [detailTab, setDetailTab] = useState('desc');

  const filtered = problems.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) &&
      (diff === 'all' || p.difficulty === diff)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Coding Problems</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            Filter by difficulty, topic, or company and launch directly into the workspace.
          </p>
        </div>
        <Link to="/workspace">
          <Button variant="primary" size="sm">Open Workspace</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Problem List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchInput
              placeholder="Search problems..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Select
              value={diff}
              onChange={(e) => setDiff(e.target.value)}
              options={[
                { label: 'All Difficulties', value: 'all' },
                { label: 'Easy', value: 'easy' },
                { label: 'Medium', value: 'medium' },
                { label: 'Hard', value: 'hard' },
              ]}
            />
          </div>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] text-[#737373] dark:text-[#A3A3A3]">
                  <tr>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium">Title</th>
                    <th className="py-3 px-4 font-medium">Topic</th>
                    <th className="py-3 px-4 font-medium">Difficulty</th>
                    <th className="py-3 px-4 font-medium">Acceptance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelected(p)}
                      className={`cursor-pointer transition-colors hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] ${
                        selected.id === p.id ? 'bg-[#FAFAFA] dark:bg-[#151515]' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        {p.solved ? (
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-[#E5E5E5] dark:border-[#262626] inline-block" />
                        )}
                      </td>
                      <td className="py-3 px-4 font-medium">{p.id}. {p.title}</td>
                      <td className="py-3 px-4 text-[#737373] dark:text-[#A3A3A3]">{p.topic}</td>
                      <td className="py-3 px-4"><Badge variant={p.difficulty}>{p.difficulty}</Badge></td>
                      <td className="py-3 px-4 font-mono text-[#737373] dark:text-[#A3A3A3]">{p.acceptance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Problem Detail Preview */}
        <Card className="lg:col-span-2 p-5 space-y-4 h-fit">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant={selected.difficulty}>{selected.difficulty}</Badge>
                <Badge variant="outline">{selected.company}</Badge>
              </div>
              <h2 className="text-lg font-bold mt-2">{selected.id}. {selected.title}</h2>
            </div>
            <Link to="/workspace">
              <Button variant="outline" size="sm">
                Solve <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <Tabs
            activeTab={detailTab}
            onChange={setDetailTab}
            tabs={[
              { id: 'desc', label: 'Description' },
              { id: 'hints', label: 'Hints' },
              { id: 'editorial', label: 'Editorial' },
            ]}
          />

          {detailTab === 'desc' && (
            <div className="space-y-3 text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
              <p>
                Given an input structure for <strong className="text-black dark:text-white">{selected.title}</strong>,
                compute the optimal result within the specified time and space constraints.
              </p>
              <div className="p-3 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626] font-mono text-[11px]">
                Example: Input = [2, 7, 11, 15], Target = 9 → Output = [0, 1]
              </div>
            </div>
          )}
          {detailTab === 'hints' && (
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
              Hint 1: Consider trading O(n) extra space for O(1) average-case lookup using a hash map.
            </p>
          )}
          {detailTab === 'editorial' && (
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
              Optimal approach runs in O(n) time and O(n) space by storing visited elements in a single pass.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
