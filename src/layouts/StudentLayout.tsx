import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Code2,
  FileCode2,
  GitBranch,
  Bot,
  BarChart3,
  Trophy,
  Medal,
  Users,
  StickyNote,
  Bookmark,
  Bell,
  User,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  LogOut,
  Shield,
} from 'lucide-react';
import { AlgoVerseLogo } from '../components/brand/AlgoVerseLogo';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/DataDisplay';
import { SearchInput } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';

const studentNav = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My Learning', to: '/learn', icon: BookOpen },
  { label: 'DSA Topics', to: '/learn/topics', icon: Layers },
  { label: 'Coding Problems', to: '/problems', icon: Code2 },
  { label: 'Code Submissions', to: '/submissions', icon: FileCode2, comingSoon: true },
  { label: 'Visualizer', to: '/visualizer', icon: GitBranch },
  { label: 'AI Assistant', to: '/ai-assistant', icon: Bot },
  { label: 'My Progress', to: '/progress', icon: BarChart3 },
  { label: 'Achievements', to: '/achievements', icon: Trophy },
  { label: 'Leaderboard', to: '/leaderboard', icon: Medal },
  { label: 'Community', to: '/community', icon: Users },
  { label: 'Notes', to: '/notes', icon: StickyNote },
  { label: 'Bookmarks', to: '/bookmarks', icon: Bookmark },
  { label: 'Notifications', to: '/notifications', icon: Bell },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export function StudentLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user) return;
    dashboardService
      .listNotifications(1, 5)
      .then((res) => setUnreadCount(res.data?.unreadCount || 0))
      .catch(() => {});
  }, [user, location.pathname]);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] dark:bg-[#0A0A0A] text-black dark:text-white">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black transition-all duration-200 shrink-0 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E5E5E5] dark:border-[#262626]">
          <Link to="/">
            <AlgoVerseLogo iconOnly={collapsed} size="sm" />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </Button>
        </div>

        <nav className="flex-1 p-2.5 space-y-1 overflow-y-auto" aria-label="Student navigation">
          {studentNav.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!collapsed && item.comingSoon && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F5F5] dark:bg-[#1A1A1A] text-[#737373]">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {user?.roles?.includes('ADMIN') && (
          <div className="p-2.5 border-t border-[#E5E5E5] dark:border-[#262626]">
            <Link
              to="/admin"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]"
            >
              <Shield className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Admin Console</span>}
            </Link>
          </div>
        )}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 max-w-[80vw] bg-white dark:bg-black border-r border-[#E5E5E5] dark:border-[#262626] flex flex-col z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-[#E5E5E5] dark:border-[#262626]">
              <AlgoVerseLogo size="sm" />
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Mobile student navigation">
              {studentNav.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-black text-white dark:bg-white dark:text-black'
                        : 'text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.comingSoon && <span className="text-[10px] text-[#737373]">Soon</span>}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-[#E5E5E5] dark:border-[#262626] bg-white/90 dark:bg-black/90 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <SearchInput placeholder="Search problems, topics, or algorithms..." className="hidden sm:block" />
          </div>

          <div className="flex items-center gap-2 relative">
            <ThemeToggle />
            <Link to="/notifications" aria-label="Notifications" className="relative">
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="w-4 h-4" />
              </Button>
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#3B82F6]" />
              )}
            </Link>

            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 pl-1 py-1 pr-2 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] cursor-pointer"
                aria-expanded={menuOpen}
                aria-label="User menu"
              >
                <Avatar name={user?.fullName || 'Student'} size="sm" />
                <span className="hidden md:inline text-xs font-medium">{user?.fullName || 'Student'}</span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] rounded-xl p-1.5 shadow-lg z-50 text-xs">
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]"
                  >
                    <User className="w-3.5 h-3.5" /> Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]"
                  >
                    <Settings className="w-3.5 h-3.5" /> Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-rose-500 hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
