import { useEffect, useState, type FormEvent, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Avatar, Skeleton } from '../../components/ui/DataDisplay';
import { dashboardService } from '../../services/dashboardService';

export function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    bio: '',
    college: '',
    degree: '',
    department: '',
    graduationYear: '',
    location: '',
    githubUrl: '',
    linkedinUrl: '',
    portfolioUrl: '',
    preferredLanguages: '',
    skills: '',
  });
  const [isPublic, setIsPublic] = useState(true);

  useEffect(() => {
    dashboardService
      .getMyProfile()
      .then((data) => {
        setEmail(data.email);
        setEmailVerified(data.emailVerified);
        setAvatarUrl(data.profile?.avatarUrl || '');
        setIsPublic(data.profile?.isPublic ?? true);
        setForm({
          fullName: data.profile?.fullName || '',
          username: data.username || '',
          bio: data.profile?.bio || '',
          college: data.profile?.college || '',
          degree: data.profile?.degree || '',
          department: data.profile?.department || '',
          graduationYear: data.profile?.graduationYear ? String(data.profile.graduationYear) : '',
          location: data.profile?.location || '',
          githubUrl: data.profile?.githubUrl || '',
          linkedinUrl: data.profile?.linkedinUrl || '',
          portfolioUrl: data.profile?.portfolioUrl || '',
          preferredLanguages: (data.profile?.preferredLanguages || []).join(', '),
          skills: (data.profile?.skills || []).join(', '),
        });
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load profile'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      await dashboardService.updateMyProfile({
        fullName: form.fullName,
        username: form.username,
        bio: form.bio,
        college: form.college,
        degree: form.degree,
        department: form.department,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : null,
        location: form.location,
        githubUrl: form.githubUrl,
        linkedinUrl: form.linkedinUrl,
        portfolioUrl: form.portfolioUrl,
        preferredLanguages: form.preferredLanguages.split(',').map((s) => s.trim()).filter(Boolean),
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      });
      await dashboardService.updatePrivacy({ isPublic });
      setMessage('Profile updated successfully.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setMessage('');
    try {
      const res = await dashboardService.uploadAvatar(file);
      setAvatarUrl(res.avatarUrl);
      setMessage('Profile image updated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Avatar upload failed');
    }
  };

  if (loading) return <Skeleton className="h-96 max-w-3xl" />;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile Management</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            Manage your student identity, academic background, and public visibility.
          </p>
        </div>
        {form.username && (
          <Link to={`/u/${form.username}`}>
            <Button variant="outline" size="sm">
              Public Profile <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </Link>
        )}
      </div>

      <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {avatarUrl ? (
            <img src={avatarUrl} alt={form.fullName} className="w-12 h-12 rounded-full object-cover border border-[#E5E5E5] dark:border-[#262626]" />
          ) : (
            <Avatar name={form.fullName || 'Student'} size="lg" />
          )}
          <div>
            <p className="font-semibold text-sm">{form.fullName || 'Student'}</p>
            <div className="flex items-center gap-2 text-xs text-[#737373] dark:text-[#A3A3A3] mt-0.5">
              <span>{email}</span>
              {emailVerified ? (
                <Badge variant="easy"><CheckCircle2 className="w-3 h-3 mr-1" /> Verified</Badge>
              ) : (
                <Badge variant="outline"><AlertCircle className="w-3 h-3 mr-1" /> Unverified</Badge>
              )}
            </div>
          </div>
        </div>
        <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E5E5E5] dark:border-[#262626] text-xs font-medium cursor-pointer hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]">
          <Upload className="w-3.5 h-3.5" /> Upload Avatar
          <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleAvatarChange} />
        </label>
      </Card>

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-4">
          {message && <p className="text-xs text-emerald-500">{message}</p>}
          {error && <p className="text-xs text-rose-500">{error}</p>}

          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            <Input label="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
            <Input label="College / Institution" value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
            <Input label="Degree" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} />
            <Input label="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            <Input label="Graduation Year" type="number" value={form.graduationYear} onChange={(e) => setForm({ ...form, graduationYear: e.target.value })} />
            <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <Input label="Preferred Languages (comma-separated)" value={form.preferredLanguages} onChange={(e) => setForm({ ...form, preferredLanguages: e.target.value })} placeholder="TypeScript, Python, C++" />
          </div>

          <Input label="Technical Skills (comma-separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Graphs, Dynamic Programming, React" />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full p-3 rounded-lg text-sm bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="GitHub URL" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} placeholder="https://github.com/..." />
            <Input label="LinkedIn URL" value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." />
            <Input label="Portfolio URL" value={form.portfolioUrl} onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })} placeholder="https://..." />
          </div>

          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} />
            <span>Allow public shareable profile at /u/{form.username || 'username'}</span>
          </label>

          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
