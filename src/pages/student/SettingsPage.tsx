import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { Badge } from '../../components/ui/Badge';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { dashboardService } from '../../services/dashboardService';
import { apiClient } from '../../services/api/apiClient';

interface SessionItem {
  id: string;
  userAgent: string | null;
  lastActiveAt: string;
  createdAt: string;
}

export function SettingsPage() {
  const [tab, setTab] = useState('account');
  const [prefs, setPrefs] = useState({
    themePreference: 'system',
    isPublic: true,
    showActivity: true,
    showAchievements: true,
    emailEnabled: true,
    inAppEnabled: true,
  });
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [deleteText, setDeleteText] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const { setTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    dashboardService.getPreferences().then(setPrefs).catch(() => {});
    dashboardService.listSessions().then(setSessions).catch(() => {});
  }, []);

  const saveTheme = async (mode: 'light' | 'dark' | 'system') => {
    if (mode === 'light' || mode === 'dark') {
      setTheme(mode);
    } else {
      const sysDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      setTheme(sysDark ? 'dark' : 'light');
    }
    setPrefs((p) => ({ ...p, themePreference: mode }));
    await dashboardService.updatePreferences({ themePreference: mode }).catch(() => {});
    setStatus('Appearance preference saved.');
  };

  const savePrivacy = async () => {
    setError('');
    try {
      await dashboardService.updatePrivacy({
        isPublic: prefs.isPublic,
        showActivity: prefs.showActivity,
        showAchievements: prefs.showAchievements,
      });
      await dashboardService.updatePreferences({
        emailEnabled: prefs.emailEnabled,
        inAppEnabled: prefs.inAppEnabled,
      });
      setStatus('Privacy & notification preferences updated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Update failed');
    }
  };

  const revokeSession = async (id: string) => {
    await dashboardService.revokeSession(id);
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const logoutAll = async () => {
    await apiClient.post('/auth/logout-all');
    await logout();
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    setError('');
    try {
      await dashboardService.deleteAccount(deleteText);
      await logout();
      navigate('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Account deletion failed');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
          Configure appearance, privacy, notifications, and active sessions.
        </p>
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'account', label: 'Account' },
          { id: 'appearance', label: 'Appearance' },
          { id: 'privacy', label: 'Privacy' },
          { id: 'security', label: 'Security' },
        ]}
      />

      {status && <p className="text-xs text-emerald-500">{status}</p>}
      {error && <p className="text-xs text-rose-500">{error}</p>}

      {tab === 'account' && (
        <Card className="p-6 space-y-5 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Registered Email</p>
              <p className="text-[#737373] dark:text-[#A3A3A3]">{user?.email || 'Unavailable'}</p>
            </div>
            <Link to="/profile"><Button variant="outline" size="sm">Edit Profile</Button></Link>
          </div>
          <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Password</p>
              <p className="text-[#737373] dark:text-[#A3A3A3]">Reset via verified email token flow.</p>
            </div>
            <Link to="/forgot-password"><Button variant="outline" size="sm">Change Password</Button></Link>
          </div>
          <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#262626] space-y-3">
            <p className="font-semibold text-sm text-rose-500">Delete Account</p>
            <p className="text-[#737373] dark:text-[#A3A3A3]">
              Soft-deletes your account, revokes all active sessions, and hides public profile access. Type <code className="font-mono">DELETE MY ACCOUNT</code> to confirm.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input value={deleteText} onChange={(e) => setDeleteText(e.target.value)} placeholder="DELETE MY ACCOUNT" />
              <Button variant="outline" onClick={handleDeleteAccount}>Delete Account</Button>
            </div>
          </div>
        </Card>
      )}

      {tab === 'appearance' && (
        <Card className="p-6 space-y-4">
          <Select
            label="Theme Preference"
            value={prefs.themePreference}
            onChange={(e) => saveTheme(e.target.value as 'light' | 'dark' | 'system')}
            options={[
              { label: 'Light (#FFFFFF)', value: 'light' },
              { label: 'Dark (#000000)', value: 'dark' },
              { label: 'System Preference', value: 'system' },
            ]}
          />
        </Card>
      )}

      {tab === 'privacy' && (
        <Card className="p-6 space-y-4 text-xs">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={prefs.isPublic} onChange={(e) => setPrefs({ ...prefs, isPublic: e.target.checked })} />
            <span>Public profile visible via /u/username</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={prefs.showActivity} onChange={(e) => setPrefs({ ...prefs, showActivity: e.target.checked })} />
            <span>Show streak & coding activity summary on public profile</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={prefs.showAchievements} onChange={(e) => setPrefs({ ...prefs, showAchievements: e.target.checked })} />
            <span>Show earned achievements on public profile</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={prefs.emailEnabled} onChange={(e) => setPrefs({ ...prefs, emailEnabled: e.target.checked })} />
            <span>Enable email notifications</span>
          </label>
          <Button size="sm" onClick={savePrivacy}>Save Privacy & Preferences</Button>
        </Card>
      )}

      {tab === 'security' && (
        <Card className="p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Active Sessions</h2>
            <Button variant="outline" size="sm" onClick={logoutAll}>Logout All Sessions</Button>
          </div>
          {sessions.length === 0 ? (
            <p className="text-[#737373]">No active sessions returned.</p>
          ) : (
            <div className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
              {sessions.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium truncate max-w-xs">{s.userAgent || 'Browser Session'}</p>
                    <p className="text-[#737373]">Last active: {new Date(s.lastActiveAt).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Active</Badge>
                    <Button variant="ghost" size="sm" onClick={() => revokeSession(s.id)}>Revoke</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
