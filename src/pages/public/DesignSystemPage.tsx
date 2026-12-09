import { useState } from 'react';
import { AlgoVerseLogo } from '../../components/brand/AlgoVerseLogo';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input, SearchInput } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { ProgressBar, Skeleton, Avatar } from '../../components/ui/DataDisplay';

export function DesignSystemPage() {
  const [tab, setTab] = useState('buttons');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="space-y-2">
        <Badge variant="accent">Phase 01 Deliverable</Badge>
        <h1 className="text-3xl font-bold tracking-tight">AlgoVerse Design System</h1>
        <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
          Brand identity, strict monochrome color tokens, typography, and reusable UI components.
        </p>
      </div>

      {/* Brand Identity */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">1. Brand Identity</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-xl bg-white text-black border border-[#E5E5E5] flex items-center justify-between">
            <AlgoVerseLogo variant="light" size="lg" />
            <span className="text-xs font-mono text-[#737373]">Light Theme Logo</span>
          </div>
          <div className="p-6 rounded-xl bg-black text-white border border-[#262626] flex items-center justify-between">
            <AlgoVerseLogo variant="dark" size="lg" />
            <span className="text-xs font-mono text-[#A3A3A3]">Dark Theme Logo</span>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">2. Interactive Components</h2>
        <Tabs
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'buttons', label: 'Buttons & Badges' },
            { id: 'inputs', label: 'Inputs & Data' },
          ]}
        />
        {tab === 'buttons' ? (
          <Card className="p-6 space-y-6">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="accent">Electric Blue</Badge>
              <Badge variant="easy">Easy</Badge>
              <Badge variant="medium">Medium</Badge>
              <Badge variant="hard">Hard</Badge>
            </div>
          </Card>
        ) : (
          <Card className="p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Standard Input" placeholder="Enter value..." />
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">Search</span>
                <SearchInput placeholder="Search..." />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Avatar name="Aarav Mehta" />
              <div className="flex-1 space-y-2">
                <ProgressBar value={68} accent />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
          </Card>
        )}
      </section>
    </div>
  );
}
