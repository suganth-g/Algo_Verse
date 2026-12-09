import { useEffect, useState, useCallback } from 'react';
import { CheckCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState, Pagination, Skeleton } from '../../components/ui/DataDisplay';
import { dashboardService } from '../../services/dashboardService';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async (p: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await dashboardService.listNotifications(p, 10);
      setItems(res.data.notifications || []);
      setUnreadCount(res.data.unreadCount || 0);
      setTotalPages(res.meta?.totalPages || 1);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to fetch notifications');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(page);
  }, [page, load]);

  const markRead = async (id: string) => {
    await dashboardService.markNotificationRead(id);
    await load(page);
  };

  const markAllRead = async () => {
    await dashboardService.markAllNotificationsRead();
    await load(page);
  };

  if (loading) return <Skeleton className="h-64 max-w-3xl" />;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="w-3.5 h-3.5" /> Mark all as read
          </Button>
        )}
      </div>

      {error ? (
        <Card className="p-6 text-xs text-rose-500">{error}</Card>
      ) : items.length === 0 ? (
        <EmptyState
          title="You're all caught up"
          description="No notifications have been recorded for your account yet."
        />
      ) : (
        <>
          <Card className="divide-y divide-[#E5E5E5] dark:divide-[#262626]">
            {items.map((n) => (
              <div key={n.id} className="p-4 flex items-start justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{n.title}</span>
                    {!n.isRead && <Badge variant="accent">Unread</Badge>}
                  </div>
                  <p className="text-[#737373] dark:text-[#A3A3A3]">{n.body}</p>
                  <p className="text-[11px] text-[#737373]">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
                {!n.isRead && (
                  <Button variant="ghost" size="sm" onClick={() => markRead(n.id)}>
                    Mark read
                  </Button>
                )}
              </div>
            ))}
          </Card>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
