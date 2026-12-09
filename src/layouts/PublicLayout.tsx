import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { AlgoVerseLogo } from '../components/brand/AlgoVerseLogo';
import { Button } from '../components/ui/Button';
import { ThemeToggle } from '../components/ui/ThemeToggle';

const navLinks = [
  { label: 'Features', to: '/features' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <header className="sticky top-0 z-40 h-16 border-b border-[#E5E5E5] dark:border-[#262626] bg-white/90 dark:bg-black/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <AlgoVerseLogo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? 'text-black dark:text-white'
                      : 'text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Demo App
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">
                Log in
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary" size="sm">
                Start Learning
              </Button>
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-b border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#E5E5E5] dark:border-[#262626] flex flex-col gap-2">
              <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full">
                  Open Student Demo
                </Button>
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Log in
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Sign up
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1 space-y-3">
              <AlgoVerseLogo size="sm" />
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
                Learn. Code. Visualize. Master.
                <br />
                AI-Powered DSA & Competitive Programming Platform.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-3">Platform</h4>
              <ul className="space-y-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
                <li><Link to="/features" className="hover:text-black dark:hover:text-white">Features</Link></li>
                <li><Link to="/roadmap" className="hover:text-black dark:hover:text-white">DSA Roadmap</Link></li>
                <li><Link to="/pricing" className="hover:text-black dark:hover:text-white">Pricing</Link></li>
                <li><Link to="/dashboard" className="hover:text-black dark:hover:text-white">Student Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-3">Workspace</h4>
              <ul className="space-y-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
                <li><Link to="/workspace" className="hover:text-black dark:hover:text-white">Coding IDE</Link></li>
                <li><Link to="/visualizer" className="hover:text-black dark:hover:text-white">Visualizer</Link></li>
                <li><Link to="/ai-assistant" className="hover:text-black dark:hover:text-white">AI Assistant</Link></li>
                <li><Link to="/admin" className="hover:text-black dark:hover:text-white">Admin Console</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-3">Company</h4>
              <ul className="space-y-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
                <li><Link to="/about" className="hover:text-black dark:hover:text-white">About</Link></li>
                <li><Link to="/contact" className="hover:text-black dark:hover:text-white">Contact</Link></li>
                <li><Link to="/design-system" className="hover:text-black dark:hover:text-white">Design System</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-[#E5E5E5] dark:border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
            <span>© 2026 AlgoVerse. Phase 01 UI/UX Prototype.</span>
            <span>Monochrome SaaS Design System</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
