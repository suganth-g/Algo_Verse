import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Avatar, Skeleton } from '../../components/ui/DataDisplay';
import { dashboardService } from '../../services/dashboardService';

interface PublicProfileData {
  username: string;
  joinedAt: string;
  profile: {
    fullName: string;
    bio?: string;
    avatarUrl?: string;
    college?: string;
    degree?: string;
    department?: string;
    graduationYear?: number;
    location?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    portfolioUrl?: string;
    preferredLanguages: string[];
    skills: string[];
  };
  statistics: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    totalXp: number;
    level: number;
  } | null;
  activitySummary: { currentStreak: number; longestStreak: number } | null;
  achievements: { code: string; title: string; description: string; earnedAt: string }[];
}

export function PublicProfilePage() {
  const { username = '' } = useParams();
  const [data, setData] = useState<PublicProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    dashboardService
      .getPublicProfile(username)
      .then(setData)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Profile unavailable'))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) return <div className="max-w-4xl mx-auto p-6"><Skeleton className="h-64" /></div>;

  if (error || !data) {
    return (
      <div className="max-w-lg mx-auto p-6 py-16">
        <Card className="p-8 text-center space-y-3">
          <h1 className="text-lg font-bold">Profile Unavailable</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{error || 'Profile not found or private.'}</p>
          <Link to="/"><Button variant="outline" size="sm">Return Home</Button></Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {data.profile.avatarUrl ? (
            <img src={data.profile.avatarUrl} alt={data.profile.fullName} className="w-14 h-14 rounded-full object-cover" />
          ) : (
            <Avatar name={data.profile.fullName} size="lg" />
          )}
          <div>
            <h1 className="text-xl font-bold">{data.profile.fullName}</h1>
            <p className="text-xs font-mono text-[#737373] dark:text-[#A3A3A3]">@{data.username}</p>
            {data.profile.bio && <p className="text-xs mt-1.5">{data.profile.bio}</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {data.profile.githubUrl && <a href={data.profile.githubUrl} target="_blank" rel="noreferrer"><Button variant="outline" size="sm">GitHub</Button></a>}
          {data.profile.linkedinUrl && <a href={data.profile.linkedinUrl} target="_blank" rel="noreferrer"><Button variant="outline" size="sm">LinkedIn</Button></a>}
          {data.profile.portfolioUrl && <a href={data.profile.portfolioUrl} target="_blank" rel="noreferrer"><Button variant="outline" size="sm">Portfolio</Button></a>}
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-5 space-y-2 text-xs">
          <h2 className="text-sm font-semibold">Skills & Languages</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.profile.skills.length === 0 && data.profile.preferredLanguages.length === 0 ? (
              <span className="text-[#737373]">No public skills listed.</span>
            ) : (
              [...data.profile.preferredLanguages, ...data.profile.skills].map((s) => (
                <Badge key={s} variant="outline">{s}</Badge>
              ))
            )}
          </div>
        </Card>

        <Card className="p-5 space-y-2 text-xs">
          <h2 className="text-sm font-semibold">Solved Summary</h2>
          {data.statistics ? (
            <div className="space-y-1">
              <p className="text-lg font-bold">{data.statistics.totalSolved} Solved · Level {data.statistics.level}</p>
              <p className="text-[#737373]">
                Easy {data.statistics.easySolved} · Medium {data.statistics.mediumSolved} · Hard {data.statistics.hardSolved}
              </p>
            </div>
          ) : (
            <p className="text-[#737373]">No problem statistics recorded yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
