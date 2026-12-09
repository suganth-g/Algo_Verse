import { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

const complexityClasses = [
  { label: 'O(1)', name: 'Constant', example: 'Array index lookup, Hash Map get' },
  { label: 'O(log n)', name: 'Logarithmic', example: 'Binary Search, Balanced BST lookup' },
  { label: 'O(n)', name: 'Linear', example: "Single array pass, Kadane's algorithm" },
  { label: 'O(n log n)', name: 'Linearithmic', example: 'Merge Sort, Heap Sort' },
  { label: 'O(n²)', name: 'Quadratic', example: 'Bubble Sort, Nested pair comparisons' },
  { label: 'O(2^n)', name: 'Exponential', example: 'Naive Fibonacci recursion, Subset generation' },
  { label: 'O(n!)', name: 'Factorial', example: 'All permutations generation' },
];

export function ComplexityChart() {
  const [maxN, setMaxN] = useState(16);

  const data = useMemo(() => {
    const pts = [];
    const step = Math.max(1, Math.floor(maxN / 8));
    for (let n = 1; n <= maxN; n += step) {
      pts.push({
        n,
        'O(1)': 1,
        'O(log n)': Number(Math.log2(n).toFixed(2)),
        'O(n)': n,
        'O(n log n)': Number((n * Math.log2(n)).toFixed(1)),
        'O(n²)': n * n,
      });
    }
    return pts;
  }, [maxN]);

  return (
    <Card className="p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold">Asymptotic Complexity Comparison</h2>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
            Compare operation growth across input size n = {maxN}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <label htmlFor="complexity-n">n = {maxN}</label>
          <input
            id="complexity-n"
            type="range"
            min={6}
            max={40}
            value={maxN}
            onChange={(e) => setMaxN(Number(e.target.value))}
            className="accent-[#3B82F6]"
          />
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" opacity={0.25} />
            <XAxis dataKey="n" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line type="monotone" dataKey="O(1)" stroke="#737373" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="O(log n)" stroke="#3B82F6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="O(n)" stroke="#10B981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="O(n log n)" stroke="#F59E0B" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="O(n²)" stroke="#EF4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        {complexityClasses.map((c) => (
          <div key={c.label} className="p-3 rounded-lg border border-[#E5E5E5] dark:border-[#262626] space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-[#3B82F6]">{c.label}</span>
              <Badge variant="outline">{c.name}</Badge>
            </div>
            <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{c.example}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
