import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Bot,
  GitBranch,
  Layers,
  Sparkles,
  Terminal,
  ChevronDown,
  Check,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Tilt3DCard } from '../../components/three/Tilt3DCard';
import { useSpatialPrefs } from '../../hooks/useSpatialPrefs';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Terminal,
    title: 'Precision Coding Workspace',
    desc: 'Split-pane IDE with multi-language support, custom test cases, and instant execution feedback.',
  },
  {
    icon: GitBranch,
    title: '3D DSA Visualization Universe',
    desc: 'Step through arrays, trees, graphs, heaps, and DP tables in interactive 3D space.',
  },
  {
    icon: Bot,
    title: 'Context-Aware AI Mentor',
    desc: 'Get Socratic hints, complexity analysis, and code reviews without spoiling the solution.',
  },
  {
    icon: Layers,
    title: 'Structured DSA Roadmap',
    desc: 'Master 12 core categories from Arrays to Dynamic Programming with curated problem sets.',
  },
];

const faqs = [
  {
    q: 'What is AlgoVerse?',
    a: 'AlgoVerse is an AI-powered Data Structures, Algorithms, and Competitive Programming platform designed with a distraction-free monochrome spatial interface.',
  },
  {
    q: 'How do the 3D & 8D-inspired spatial effects work?',
    a: 'AlgoVerse combines React Three Fiber, instanced particles, mouse-reactive 3D camera parallax, GSAP scroll depth layers, and reduced-motion fallbacks while keeping all code and data razor-sharp.',
  },
  {
    q: 'Which languages are supported in the workspace UI?',
    a: 'The workspace UI supports TypeScript, Python, C++, Java, and Go via Monaco Editor with syntax-ready monospace typography.',
  },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { reducedMotion } = useSpatialPrefs();
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.spatial-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }
        );
      });
    }, sectionsRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={sectionsRef} className="divide-y divide-[#E5E5E5] dark:divide-[#262626] overflow-x-clip">
      {/* Clean Monochrome Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <Badge variant="outline" className="px-3 py-1">
            <Sparkles className="w-3 h-3 mr-1.5 text-[#3B82F6]" />
            AlgoVerse Spatial Coding Universe
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08]">
            Learn. Code. Visualize.{' '}
            <span className="text-[#737373] dark:text-[#A3A3A3]">Master.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#737373] dark:text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed">
            An AI-powered DSA learning and competitive programming universe engineered with 3D spatial
            visualizations, precision typography, and zero visual clutter.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/dashboard">
              <Button variant="primary" size="lg">
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/visualizer">
              <Button variant="outline" size="lg">
                Explore 3D Visualizer
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Product Preview with 3D Depth Tilt */}
        <div className="relative z-10 mt-14 max-w-5xl mx-auto w-full">
          <Tilt3DCard intensity={4} className="p-2 sm:p-4 bg-[#FAFAFA] dark:bg-[#0A0A0A]">
            <div className="rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#111111] overflow-hidden">
              <div className="h-10 px-4 border-b border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between text-xs text-[#737373] dark:text-[#A3A3A3]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5] dark:bg-[#262626]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5] dark:bg-[#262626]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5E5E5] dark:bg-[#262626]" />
                  <span className="ml-2 font-mono">two-sum.ts — AlgoVerse Workspace</span>
                </div>
                <Badge variant="accent">O(n) Optimal</Badge>
              </div>
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5] dark:divide-[#262626] text-left">
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="easy">Easy</Badge>
                    <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">Arrays & Hashing</span>
                  </div>
                  <h3 className="font-semibold text-base">1. Two Sum</h3>
                  <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
                    Given an array of integers <code className="font-mono">nums</code> and an integer{' '}
                    <code className="font-mono">target</code>, return indices of the two numbers such
                    that they add up to target.
                  </p>
                </div>
                <pre className="p-5 text-xs font-mono overflow-x-auto text-black dark:text-white bg-[#FAFAFA] dark:bg-[#0A0A0A]">
{`function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) return [seen.get(comp)!, i];
    seen.set(nums[i], i);
  }
  return [];
}`}
                </pre>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* Features with Interactive 3D Tilt */}
      <section className="spatial-reveal max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Built for serious mastery</h2>
          <p className="text-sm text-[#737373] dark:text-[#A3A3A3] mt-2">
            Every surface blends spatial depth with monochrome discipline so algorithms stay front and center.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Tilt3DCard key={f.title} className="p-6 space-y-3">
                <div className="w-9 h-9 rounded-lg border border-[#E5E5E5] dark:border-[#262626] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#3B82F6]" />
                </div>
                <h3 className="font-semibold text-sm">{f.title}</h3>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">{f.desc}</p>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* Interactive Previews */}
      <section className="spatial-reveal max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-6">
          <Tilt3DCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                DSA Roadmap
              </span>
              <Link to="/roadmap" className="text-xs text-[#3B82F6] hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-2.5 text-xs">
              {['Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Trees & Graphs', 'Dynamic Programming'].map(
                (topic, i) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-[#E5E5E5] dark:border-[#262626]"
                  >
                    <span className="font-medium">{topic}</span>
                    <Check className={`w-3.5 h-3.5 ${i < 3 ? 'text-[#3B82F6]' : 'text-[#737373]'}`} />
                  </div>
                )
              )}
            </div>
          </Tilt3DCard>

          <Tilt3DCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                3D Visualizer Preview
              </span>
              <Link to="/visualizer" className="text-xs text-[#3B82F6] hover:underline">
                Launch
              </Link>
            </div>
            <div className="h-40 flex items-end justify-center gap-2 pt-4">
              {[38, 72, 24, 90, 54, 64, 42].map((h, idx) => (
                <div
                  key={idx}
                  className={`w-6 rounded-t-md transition-all ${
                    idx === 3 ? 'bg-[#3B82F6]' : 'bg-black dark:bg-white'
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] text-center font-mono">
              14 Interactive Algorithms · 3D Spatial Graph
            </p>
          </Tilt3DCard>

          <Tilt3DCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                AI Assistant
              </span>
              <Link to="/ai-assistant" className="text-xs text-[#3B82F6] hover:underline">
                Open Chat
              </Link>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626]">
                <p className="text-[#737373] dark:text-[#A3A3A3] mb-1">You</p>
                <p>How can I optimize my O(n²) solution for Two Sum?</p>
              </div>
              <div className="p-3 rounded-lg border border-[#E5E5E5] dark:border-[#262626]">
                <p className="text-[#3B82F6] font-medium mb-1">AlgoVerse AI</p>
                <p className="text-[#737373] dark:text-[#A3A3A3]">
                  Store visited values in a hash map so each complement lookup takes O(1) average time.
                </p>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* Testimonials (Sample Content) */}
      <section className="spatial-reveal max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Loved by learners</h2>
          <Badge variant="outline">Sample Preview Content</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              name: 'Riya Sharma',
              role: 'CS Undergrad (Sample)',
              quote: 'The monochrome workspace and 3D tree/DP visualizer finally made recursion click.',
            },
            {
              name: 'Marcus Chen',
              role: 'Software Engineer (Sample)',
              quote: 'Cleanest DSA platform I have used. Zero clutter, fast keyboard navigation, great hints.',
            },
            {
              name: 'Elena Rostova',
              role: 'Competitive Programmer (Sample)',
              quote: 'Having complexity analysis and an interactive AI orb right next to the editor saves hours.',
            },
          ].map((t) => (
            <Tilt3DCard key={t.name} className="p-6 space-y-3">
              <p className="text-sm leading-relaxed">“{t.quote}”</p>
              <div className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                <span className="font-semibold text-black dark:text-white">{t.name}</span> · {t.role}
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="spatial-reveal max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-2xl font-bold tracking-tight text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Card key={item.q} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-medium cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
