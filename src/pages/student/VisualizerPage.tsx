import { useState, useEffect, lazy } from 'react';
import { Play, Pause, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Input';
import { SceneBoundary } from '../../components/three/SceneBoundary';
import { DSA_MODULES } from '../../utils/dsaAlgorithms';

const DSAVisualizer3D = lazy(() =>
  import('../../components/three/DSAVisualizer3D').then((m) => ({ default: m.DSAVisualizer3D }))
);

export function VisualizerPage() {
  const [moduleId, setModuleId] = useState(DSA_MODULES[10].id); // Sorting default
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(900);

  const activeModule = DSA_MODULES.find((m) => m.id === moduleId) || DSA_MODULES[0];
  const steps = activeModule.steps;
  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[safeStepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [playing, speedMs, steps.length]);

  const handleSelectModule = (id: string) => {
    setPlaying(false);
    setStepIdx(0);
    setModuleId(id);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">3D DSA Visualization Universe</h1>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
              Interactive 3D spatial structures with synchronized step controls and pseudocode.
            </p>
          </div>
          <Badge variant="outline">{activeModule.complexity}</Badge>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DSA_MODULES.map((m) => (
            <Button
              key={m.id}
              variant={moduleId === m.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleSelectModule(m.id)}
            >
              {m.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Playback Controls */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            disabled={safeStepIdx <= 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            aria-label="Step backward"
          >
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              if (safeStepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause' : 'Play'}
          </Button>
          <Button
            variant="outline"
            size="icon"
            disabled={safeStepIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            aria-label="Step forward"
          >
            <SkipForward className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="accent">{current.operation}</Badge>
          <Badge variant="outline">Step {safeStepIdx + 1} / {steps.length}</Badge>
          <Select
            value={String(speedMs)}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            options={[
              { label: '0.5x', value: '1500' },
              { label: '1x', value: '900' },
              { label: '2x', value: '450' },
            ]}
          />
        </div>
      </Card>

      {/* 3D Canvas + Synchronized Readout & Pseudocode */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <SceneBoundary
            fallback={
              <Card className="p-6 h-[300px] flex items-center justify-center gap-3">
                {current.nodes.map((n) => (
                  <Badge key={n.id} variant={n.state === 'active' ? 'accent' : 'outline'}>
                    {n.label}
                  </Badge>
                ))}
              </Card>
            }
          >
            <DSAVisualizer3D step={current} />
          </SceneBoundary>

          {/* Always-readable 2D state strip */}
          <Card className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{current.explanation}</p>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {current.nodes.map((n) => (
                <span
                  key={n.id}
                  className={`px-2 py-0.5 rounded font-mono text-[11px] border ${
                    n.state === 'active'
                      ? 'border-[#3B82F6] bg-[#3B82F6]/10 text-[#3B82F6]'
                      : n.state === 'done'
                      ? 'border-emerald-500/40 text-emerald-500'
                      : 'border-[#E5E5E5] dark:border-[#262626]'
                  }`}
                >
                  {n.label}
                </span>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-5 space-y-3">
          <h2 className="text-sm font-semibold">{activeModule.name} Pseudocode</h2>
          <div className="space-y-1 bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 rounded-lg border border-[#E5E5E5] dark:border-[#262626] font-mono text-xs overflow-x-auto">
            {activeModule.pseudocode.map((line, idx) => (
              <div
                key={idx}
                className={`px-2 py-1 rounded ${
                  idx === current.activeLine
                    ? 'bg-[#3B82F6]/15 text-[#3B82F6] font-semibold'
                    : 'text-[#737373] dark:text-[#A3A3A3]'
                }`}
              >
                {idx + 1}. {line}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
            Drag inside the 3D viewport to orbit camera depth; scroll to zoom.
          </p>
        </Card>
      </div>
    </div>
  );
}
