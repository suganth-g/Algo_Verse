import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState, Skeleton } from '../../components/ui/DataDisplay';
import { PersonalNotes } from '../../components/learning/BookmarkAndNotes';
import { learningService } from '../../services/learningService';

export function NotesPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Study Notes</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
          Private database-backed notes scoped exclusively to your account.
        </p>
      </div>
      <PersonalNotes />
    </div>
  );
}

export function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<{ id: string; targetType: string; targetId: string; createdAt: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    learningService
      .getBookmarks()
      .then(setBookmarks)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id: string) => {
    await learningService.deleteBookmark(id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  if (loading) return <Skeleton className="h-48 max-w-3xl" />;

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold tracking-tight">Bookmarks</h1>
      {bookmarks.length === 0 ? (
        <EmptyState
          title="No bookmarks yet"
          description="Bookmark DSA topics or lessons from the learning pages to revisit them quickly."
        />
      ) : (
        <Card className="divide-y divide-[#E5E5E5] dark:divide-[#262626] text-xs">
          {bookmarks.map((b) => (
            <div key={b.id} className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Badge variant="outline">{b.targetType}</Badge>
                <span className="font-mono">{b.targetId}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => remove(b.id)} aria-label="Remove bookmark">
                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              </Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

export function SubmissionsPlaceholderPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Code Submissions</h1>
        <Badge variant="outline">Coming Soon</Badge>
      </div>
      <Card className="p-6">
        <EmptyState
          title="Code execution engine scheduled for later phase"
          description="Live submission judging and history will connect here once the problem execution service is built."
        />
      </Card>
    </div>
  );
}
