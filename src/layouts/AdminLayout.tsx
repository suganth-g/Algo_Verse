import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ShieldCheck, Users, BookOpen, Code2, BarChart3, Settings, Menu, X, ArrowLeft } from 'lucide-react';
import { AlgoVerseLogo } from '../components/brand/AlgoVerseLogo';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const adminLinks = [
  { label: 'Overview & Analytics', icon: BarChart3 },
  { label: 'User Management', icon: Users },
  { label: 'Topics & Courses', icon: BookOpen },
  { label: 'Problems & Test Cases', icon: Code2 },
  { label: 'System Settings', icon: Settings },
];

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] dark:bg-[#0A0A0A] text-black dark:text-white">
      <aside className="hidden lg:flex flex-col w-60 border-r border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black shrink-0">
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E5E5E5] dark:border-[#262626]">
          <Link to="/">
            <AlgoVerseLogo size="sm" />
          </Link>
          <Badge variant="accent">Admin</Badge>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {adminLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                  idx === 0
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[#E5E5E5] dark:border-[#262626]">
          <Link to="/dashboard">
            <Button variant="outline" size="sm" className="w-full">
              <ArrowLeft className="w-3.5 h-3.5" />
              Student View
            </Button>
          </Link>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 bg-white dark:bg-black border-r border-[#E5E5E5] dark:border-[#262626] p-4 z-10">
            <div className="flex items-center justify-between mb-4">
              <AlgoVerseLogo size="sm" />
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-1">
              {adminLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-6 border-b border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
              <span>Admin Control Center</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
