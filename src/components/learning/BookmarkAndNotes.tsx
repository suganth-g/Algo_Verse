import { useEffect, useState, type FormEvent } from 'react';
import { Bookmark, Trash2, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { EmptyState } from '../ui/DataDisplay';
import { learningService } from '../../services/learningService';

export function BookmarkButton({
  targetType,
  targetId,
}: {
  targetType: 'LESSON' | 'TOPIC' | 'PROBLEM';
  targetId: string;
}) {
  const [bookmarkId, setBookmarkId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    learningService
      .getBookmarks(targetType)
      .then((list: { id: string; targetId: string }[]) => {
        const match = list.find((b) => b.targetId === targetId);
        setBookmarkId(match?.id || null);
      })
      .catch(() => {});
  }, [targetType, targetId]);

  const toggle = async () => {
    setBusy(true);
    try {
      if (bookmarkId) {
        await learningService.deleteBookmark(bookmarkId);
        setBookmarkId(null);
      } else {
        const created = await learningService.createBookmark(targetType, targetId);
        setBookmarkId(created.id);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={toggle} disabled={busy}>
      <Bookmark className={`w-3.5 h-3.5 ${bookmarkId ? 'fill-[#3B82F6] text-[#3B82F6]' : ''}`} />
      {bookmarkId ? 'Bookmarked' : 'Bookmark'}
    </Button>
  );
}

interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export function PersonalNotes({ topicId }: { topicId?: string }) {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    learningService.getNotes().then(setNotes).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      await learningService.createNote({ topicId: topicId || null, title, content });
      setTitle('');
      setContent('');
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await learningService.deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <Card className="p-5 space-y-4">
      <h3 className="text-sm font-semibold">Personal Study Notes</h3>
      <form onSubmit={handleCreate} className="space-y-3">
        <Input label="Note Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Key takeaway..." required />
        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write complexity notes or edge cases..."
          className="w-full p-3 rounded-lg text-xs bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] focus:border-[#3B82F6] focus:outline-none"
          required
        />
        <Button type="submit" size="sm" disabled={saving}>
          <Plus className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Note'}
        </Button>
      </form>

      {notes.length === 0 ? (
        <EmptyState title="No notes yet" description="Save private notes while studying topics and lessons." />
      ) : (
        <div className="space-y-2">
          {notes.map((n) => (
            <div key={n.id} className="p-3 rounded-lg border border-[#E5E5E5] dark:border-[#262626] text-xs flex justify-between gap-3">
              <div>
                <p className="font-semibold">{n.title}</p>
                <p className="text-[#737373] dark:text-[#A3A3A3] mt-1 whitespace-pre-line">{n.content}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(n.id)} aria-label="Delete note">
                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
