import { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Send, Maximize2, Minimize2, CheckCircle2, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { useTheme } from '../../context/ThemeContext';

const MonacoEditor = lazy(() => import('@monaco-editor/react'));

const starterCode: Record<string, string> = {
  typescript: `function twoSum(nums: number[], target: number): number[] {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff)!, i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
  python: `def two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        if target - num in seen:\n            return [seen[target - num], i]\n        seen[num] = i\n    return []`,
  cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < nums.size(); ++i) {\n        if (seen.count(target - nums[i])) return {seen[target - nums[i]], i};\n        seen[nums[i]] = i;\n    }\n    return {};\n}`,
};

export function WorkspacePage() {
  const { theme } = useTheme();
  const [lang, setLang] = useState('typescript');
  const [code, setCode] = useState(starterCode.typescript);
  const [consoleTab, setConsoleTab] = useState('cases');
  const [status, setStatus] = useState<'idle' | 'running' | 'ran' | 'submitted'>('idle');
  const [fullscreen, setFullscreen] = useState(false);

  const handleLangChange = (next: string) => {
    setLang(next);
    setCode(starterCode[next] || '');
  };

  const simulateAction = (target: 'ran' | 'submitted') => {
    setStatus('running');
    setConsoleTab('output');
    setTimeout(() => setStatus(target), 450);
  };

  return (
    <div className={`space-y-4 ${fullscreen ? 'fixed inset-0 z-50 bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 overflow-auto' : ''}`}>
      {/* Workspace Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Badge variant="easy">Easy</Badge>
          <h1 className="text-base font-bold">1. Two Sum</h1>
          <Badge variant="outline">Monaco IDE · UI Prototype</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={lang}
            onChange={(e) => handleLangChange(e.target.value)}
            options={[
              { label: 'TypeScript', value: 'typescript' },
              { label: 'Python 3', value: 'python' },
              { label: 'C++ 20', value: 'cpp' },
            ]}
          />
          <Button variant="outline" size="sm" onClick={() => simulateAction('ran')} disabled={status === 'running'}>
            <Play className="w-3.5 h-3.5" /> Run
          </Button>
          <Button variant="accent" size="sm" onClick={() => simulateAction('submitted')} disabled={status === 'running'}>
            <Send className="w-3.5 h-3.5" /> Submit
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setFullscreen(!fullscreen)}
            aria-label="Toggle fullscreen"
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Depth Split Pane */}
      <div className="grid lg:grid-cols-12 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5"
        >
          <Card className="p-5 space-y-4 h-full transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
            <h2 className="text-sm font-semibold">Problem Description</h2>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
              Given an array of integers <code className="font-mono">nums</code> and an integer{' '}
              <code className="font-mono">target</code>, return indices of the two numbers such that
              they add up to <code className="font-mono">target</code>.
            </p>
            <div className="space-y-2 text-xs font-mono p-3 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626]">
              <div>Input: nums = [2,7,11,15], target = 9</div>
              <div>Output: [0,1]</div>
            </div>
            <div className="text-xs text-[#737373] dark:text-[#A3A3A3] space-y-1">
              <p className="font-semibold text-black dark:text-white">Constraints:</p>
              <p>• 2 ≤ nums.length ≤ 10⁴</p>
              <p>• -10⁹ ≤ nums[i] ≤ 10⁹</p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 space-y-4"
        >
          <Card className="overflow-hidden transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
            <div className="h-9 px-4 border-b border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] flex items-center justify-between text-xs font-mono text-[#737373]">
              <span>solution.{lang === 'typescript' ? 'ts' : lang === 'python' ? 'py' : 'cpp'}</span>
              <span>Monaco Editor</span>
            </div>
            <div className="h-[320px]">
              <Suspense
                fallback={
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-full p-4 font-mono text-xs bg-white dark:bg-[#111111] focus:outline-none"
                  />
                }
              >
                <MonacoEditor
                  height="320px"
                  language={lang}
                  value={code}
                  onChange={(val) => setCode(val ?? '')}
                  theme={theme === 'dark' ? 'vs-dark' : 'light'}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 13,
                    fontFamily: 'JetBrains Mono, monospace',
                    scrollBeyondLastLine: false,
                    padding: { top: 12 },
                  }}
                />
              </Suspense>
            </div>
          </Card>

          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <Tabs
                activeTab={consoleTab}
                onChange={setConsoleTab}
                tabs={[
                  { id: 'cases', label: 'Test Cases' },
                  { id: 'output', label: 'Output Console' },
                ]}
              />
              <AnimatePresence mode="wait">
                {status === 'running' && (
                  <motion.span
                    key="running"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs text-[#3B82F6] font-medium"
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Executing...
                  </motion.span>
                )}
                {(status === 'ran' || status === 'submitted') && (
                  <motion.span
                    key="done"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-500 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {status === 'ran' ? 'Sample Passed (0ms · Prototype)' : 'Accepted · 100% (Prototype)'}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {consoleTab === 'cases' ? (
              <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626]">
                  Case 1: [2,7,11,15], 9 → [0,1]
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626]">
                  Case 2: [3,2,4], 6 → [1,2]
                </div>
              </div>
            ) : (
              <pre className="p-3 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626] text-xs font-mono">
                {status === 'idle'
                  ? 'Click Run or Submit to preview execution output.'
                  : status === 'running'
                  ? '> Initializing sandbox runner...'
                  : '> Running 2 sample test cases...\n> All test cases passed (Simulated UI Output).'}
              </pre>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
