import { Users, Code2, Bot, Activity } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/Input';

export function AdminDashboardPage() {
  const users = [
    { name: 'Aarav Mehta', role: 'Student', solved: 142, status: 'Active' },
    { name: 'Elena Rostova', role: 'Pro', solved: 318, status: 'Active' },
    { name: 'Marcus Chen', role: 'Student', solved: 204, status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            Platform analytics, user management, problem bank, and AI usage telemetry (UI Prototype).
          </p>
        </div>
        <Button variant="primary" size="sm">+ New Problem</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <div className="flex justify-between text-xs text-[#737373]"><span>Total Users</span><Users className="w-4 h-4 text-[#3B82F6]" /></div>
          <div className="text-2xl font-bold">14,820</div>
        </Card>
        <Card className="p-4 space-y-1">
          <div className="flex justify-between text-xs text-[#737373]"><span>Problems</span><Code2 className="w-4 h-4 text-[#3B82F6]" /></div>
          <div className="text-2xl font-bold">512</div>
        </Card>
        <Card className="p-4 space-y-1">
          <div className="flex justify-between text-xs text-[#737373]"><span>AI Queries / Day</span><Bot className="w-4 h-4 text-[#3B82F6]" /></div>
          <div className="text-2xl font-bold">38,410</div>
        </Card>
        <Card className="p-4 space-y-1">
          <div className="flex justify-between text-xs text-[#737373]"><span>System Uptime</span><Activity className="w-4 h-4 text-[#3B82F6]" /></div>
          <div className="text-2xl font-bold">99.98%</div>
        </Card>
      </div>

      <Card className="p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">User Management</h2>
          <SearchInput placeholder="Filter users..." className="sm:w-64" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5E5] dark:border-[#262626] text-[#737373]">
              <tr>
                <th className="py-2.5 px-3 font-medium">Name</th>
                <th className="py-2.5 px-3 font-medium">Plan</th>
                <th className="py-2.5 px-3 font-medium">Solved</th>
                <th className="py-2.5 px-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
              {users.map((u) => (
                <tr key={u.name}>
                  <td className="py-3 px-3 font-medium">{u.name}</td>
                  <td className="py-3 px-3"><Badge variant="outline">{u.role}</Badge></td>
                  <td className="py-3 px-3 font-mono">{u.solved}</td>
                  <td className="py-3 px-3"><Badge variant="easy">{u.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
