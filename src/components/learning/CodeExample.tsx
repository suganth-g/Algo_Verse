import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Card } from '../ui/Card';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface CodeExampleData {
  explanation?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  testCases?: { input: string; output: string }[];
  javascript?: string;
  python?: string;
  cpp?: string;
  java?: string;
}

export function CodeExample({ data }: { data: CodeExampleData }) {
  const [lang, setLang] = useState<'javascript' | 'python' | 'cpp' | 'java'>('javascript');
  const [copied, setCopied] = useState(false);

  const code = data[lang] || '// Example unavailable in this language';

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          activeTab={lang}
          onChange={(id) => setLang(id as typeof lang)}
          tabs={[
            { id: 'javascript', label: 'JavaScript' },
            { id: 'python', label: 'Python' },
            { id: 'cpp', label: 'C++' },
            { id: 'java', label: 'Java' },
          ]}
        />
        <div className="flex items-center gap-2">
          {data.timeComplexity && <Badge variant="accent">Time: {data.timeComplexity}</Badge>}
          {data.spaceComplexity && <Badge variant="outline">Space: {data.spaceComplexity}</Badge>}
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </div>

      <pre className="p-4 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626] text-xs font-mono overflow-x-auto leading-relaxed">
        {code}
      </pre>

      {data.explanation && (
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
          <strong className="text-black dark:text-white">How it works:</strong> {data.explanation}
        </p>
      )}

      {data.testCases && data.testCases.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold">Example Test Cases (Educational Reference)</p>
          <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono">
            {data.testCases.map((tc, i) => (
              <div key={i} className="p-2.5 rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A]">
                <div>In: {tc.input}</div>
                <div className="text-[#3B82F6]">Out: {tc.output}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
