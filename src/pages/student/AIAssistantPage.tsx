import { useState, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Send, Copy, RotateCw, Bot } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { SceneBoundary } from '../../components/three/SceneBoundary';
import type { OrbState } from '../../components/three/AIOrbCanvas';

const AIOrbCanvas = lazy(() =>
  import('../../components/three/AIOrbCanvas').then((m) => ({ default: m.AIOrbCanvas }))
);

const suggested = [
  'Explain time complexity of Merge Sort',
  'Give me a hint for LRU Cache without spoiling',
  'Compare BFS vs DFS for shortest path',
];

export function AIAssistantPage() {
  const [model, setModel] = useState('algoverse-pro');
  const [prompt, setPrompt] = useState('');
  const [orbState, setOrbState] = useState<OrbState>('idle');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello Aarav! I am your AlgoVerse AI Mentor. Ask me about any algorithm, complexity bound, or problem hint.',
    },
  ]);

  const handleSend = (text?: string) => {
    const q = (text ?? prompt).trim();
    if (!q || orbState === 'thinking') return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setPrompt('');
    setOrbState('thinking');

    setTimeout(() => {
      setOrbState('responding');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Here is a structured breakdown for "${q}":\n1. Identify the core invariant or state.\n2. Aim for O(n) or O(n log n) using a hash map, two pointers, or heap.\n(Phase 05 UI Prototype Response — connect AI backend in later phase)`,
        },
      ]);
      setTimeout(() => setOrbState('idle'), 900);
    }, 650);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-4 h-[calc(100vh-8rem)] min-h-[540px]">
      {/* Sidebar with Interactive 3D AI Orb */}
      <Card className="hidden lg:flex flex-col p-3 space-y-3">
        <SceneBoundary fallback={<div className="h-36 rounded-xl border border-[#E5E5E5] dark:border-[#262626] flex items-center justify-center text-xs font-mono">AI Core</div>}>
          <AIOrbCanvas state={orbState} />
        </SceneBoundary>
        <div className="flex items-center justify-between px-1 text-[11px] font-mono text-[#737373] dark:text-[#A3A3A3]">
          <span>State:</span>
          <span className={orbState === 'thinking' ? 'text-[#3B82F6] font-semibold' : ''}>
            {orbState.toUpperCase()}
          </span>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={() => {
            setMessages(messages.slice(0, 1));
            setOrbState('idle');
          }}
        >
          <Plus className="w-4 h-4" /> New Conversation
        </Button>

        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737373] px-2 pt-2">
          Recent Chats
        </div>
        <div className="space-y-1 text-xs">
          {['Two Sum Optimization', 'DP State Transition', 'Dijkstra vs Bellman-Ford'].map((c) => (
            <div
              key={c}
              className="px-3 py-2 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] cursor-pointer truncate text-[#737373] dark:text-[#A3A3A3]"
            >
              {c}
            </div>
          ))}
        </div>
      </Card>

      {/* Main Chat */}
      <Card className="lg:col-span-3 flex flex-col overflow-hidden">
        <div className="h-12 px-4 border-b border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Bot className="w-4 h-4 text-[#3B82F6]" />
            <span>AlgoVerse AI</span>
            <Badge variant={orbState === 'thinking' ? 'accent' : 'outline'}>
              {orbState === 'thinking' ? 'Thinking...' : 'Ready'}
            </Badge>
          </div>
          <Select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            options={[
              { label: 'AlgoVerse Pro', value: 'algoverse-pro' },
              { label: 'AlgoVerse Fast', value: 'algoverse-fast' },
            ]}
          />
        </div>

        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`p-4 rounded-xl text-xs leading-relaxed max-w-2xl ${
                  m.role === 'user'
                    ? 'ml-auto bg-black text-white dark:bg-white dark:text-black'
                    : 'bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626]'
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                {m.role === 'assistant' && idx > 0 && (
                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#E5E5E5] dark:border-[#262626]">
                    <Button variant="ghost" size="sm" onClick={() => navigator.clipboard?.writeText(m.text)}>
                      <Copy className="w-3 h-3" /> Copy
                    </Button>
                    <Button variant="ghost" size="sm">
                      <RotateCw className="w-3 h-3" /> Regenerate
                    </Button>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-4 border-t border-[#E5E5E5] dark:border-[#262626] space-y-3">
          <div className="flex flex-wrap gap-2">
            {suggested.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="text-[11px] px-2.5 py-1 rounded-full border border-[#E5E5E5] dark:border-[#262626] hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about an algorithm, complexity, or problem..."
              className="flex-1 h-10 px-3 rounded-lg text-sm bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] focus:border-[#3B82F6] focus:outline-none"
            />
            <Button type="submit" variant="primary" size="icon" aria-label="Send message" disabled={orbState === 'thinking'}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
