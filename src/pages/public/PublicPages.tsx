import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';

export function FeaturesPage() {
  const items = [
    { title: 'Monaco-Inspired Workspace', desc: 'Resizable split-pane IDE with custom inputs, test case runner, and execution status.' },
    { title: '9 Algorithm Visualizers', desc: 'Array, Sorting, Searching, Stack, Queue, Linked List, Tree, Graph, and DP visualizers.' },
    { title: 'AI Coding Mentor', desc: 'Context-aware assistant with model selection, code blocks, and Socratic hints.' },
    { title: 'Gamified Progression', desc: 'XP, levels, daily streaks, weekly missions, and achievement badges.' },
    { title: 'Live Contests & Community', desc: 'Timed contests, live leaderboards, shared solutions, and discussions.' },
    { title: 'Deep Analytics', desc: 'Learning heatmaps, topic completion, difficulty breakdown, and success rate trends.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="max-w-2xl space-y-3">
        <Badge variant="accent">Features</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need to master DSA</h1>
        <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
          Designed as a cohesive monochrome environment for learning, practicing, and visualizing algorithms.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((f) => (
          <Card key={f.title} hoverable className="p-6 space-y-2">
            <h3 className="font-semibold text-base">{f.title}</h3>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{f.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function RoadmapPage() {
  const stages = [
    { step: '01', title: 'Foundations', topics: ['Arrays & Hashing', 'Two Pointers', 'Sliding Window'], count: '24 Problems' },
    { step: '02', title: 'Linear Structures', topics: ['Stack', 'Queue', 'Linked List', 'Binary Search'], count: '32 Problems' },
    { step: '03', title: 'Trees & Graphs', topics: ['Binary Trees', 'Tries', 'Heap / Priority Queue', 'Graphs & BFS/DFS'], count: '40 Problems' },
    { step: '04', title: 'Advanced Paradigms', topics: ['Backtracking', 'Greedy', '1D & 2D Dynamic Programming', 'Bit Manipulation'], count: '38 Problems' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <Badge variant="outline">Curriculum</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">DSA Learning Roadmap</h1>
        <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
          A structured, dependency-ordered path from fundamentals to competitive programming mastery.
        </p>
      </div>
      <div className="space-y-4">
        {stages.map((s) => (
          <Card key={s.step} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#3B82F6] font-semibold">STAGE {s.step}</span>
                <h3 className="font-semibold text-base">{s.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.topics.map((t) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">{s.count}</span>
              <Link to="/learn">
                <Button variant="outline" size="sm">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function PricingPage() {
  const plans = [
    { name: 'Starter', price: '$0', desc: 'For students starting their DSA journey.', features: ['150+ Core Problems', 'Basic Visualizers', 'Community Discussions'] },
    { name: 'Pro', price: '$19/mo', desc: 'For serious interview & contest prep.', featured: true, features: ['All 500+ Problems', 'All 9 Interactive Visualizers', 'Unlimited AI Mentor', 'Company Tags & Analytics'] },
    { name: 'Team', price: '$49/mo', desc: 'For universities & coding clubs.', features: ['Everything in Pro', 'Admin Analytics Console', 'Custom Contests', 'Priority Support'] },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="text-center max-w-xl mx-auto space-y-3">
        <Badge variant="outline">Pricing (Sample)</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Simple, transparent plans</h1>
        <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
          Start free and upgrade when you are ready for unlimited AI mentorship and analytics.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <Card key={p.name} className={`p-6 flex flex-col justify-between space-y-6 ${p.featured ? 'border-[#3B82F6]' : ''}`}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{p.name}</h3>
                {p.featured && <Badge variant="accent">Popular</Badge>}
              </div>
              <div className="text-3xl font-bold">{p.price}</div>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{p.desc}</p>
              <ul className="space-y-2 pt-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs">
                    <Check className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/signup">
              <Button variant={p.featured ? 'primary' : 'outline'} className="w-full">
                Get Started
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-6">
      <Badge variant="outline">About AlgoVerse</Badge>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Clarity over clutter.</h1>
      <p className="text-sm text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
        AlgoVerse was designed around a simple conviction: learning algorithms requires deep focus.
        By combining a pure monochrome interface with interactive visualizers and an intelligent AI mentor,
        learners can build lasting mental models instead of memorizing solutions.
      </p>
    </div>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 space-y-6">
      <div className="space-y-2">
        <Badge variant="outline">Contact</Badge>
        <h1 className="text-3xl font-bold tracking-tight">Get in touch</h1>
        <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
          Have questions about AlgoVerse or institutional access? Send us a message.
        </p>
      </div>
      <Card className="p-6">
        {sent ? (
          <div className="text-center py-6 space-y-2">
            <p className="font-semibold text-sm">Message received (UI Prototype)</p>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
              No backend is connected in Phase 01.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <Input label="Name" placeholder="Aarav Mehta" required />
            <Input label="Email" type="email" placeholder="aarav@example.com" required />
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">Message</label>
              <textarea
                rows={4}
                required
                placeholder="Tell us how we can help..."
                className="w-full p-3 rounded-lg text-sm bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        )}
      </Card>
    </div>
  );
}
