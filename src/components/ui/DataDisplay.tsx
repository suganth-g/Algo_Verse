import React from 'react';
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { Button } from './Button';

export function Avatar({
  name,
  size = 'md',
}: {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
  };

  return (
    <div
      className={`${sizes[size]} rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold flex items-center justify-center shrink-0 select-none`}
      aria-label={name}
    >
      {initials}
    </div>
  );
}

export function ProgressBar({
  value,
  max = 100,
  accent = false,
  className = '',
}: {
  value: number;
  max?: number;
  accent?: boolean;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={`w-full h-2 rounded-full bg-[#F5F5F5] dark:bg-[#1A1A1A] overflow-hidden ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          accent ? 'bg-[#3B82F6]' : 'bg-black dark:bg-white'
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-[#F5F5F5] dark:bg-[#1A1A1A] ${className}`}
      aria-hidden="true"
    />
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-[#E5E5E5] dark:border-[#262626] rounded-xl">
      <div className="w-10 h-10 rounded-full bg-[#F5F5F5] dark:bg-[#1A1A1A] flex items-center justify-center mb-3">
        <Inbox className="w-5 h-5 text-[#737373] dark:text-[#A3A3A3]" />
      </div>
      <h3 className="text-sm font-semibold text-black dark:text-white">{title}</h3>
      <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A3A3A3]">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span>/</span>}
          <span
            className={
              idx === items.length - 1
                ? 'text-black dark:text-white font-medium'
                : 'hover:text-black dark:hover:text-white'
            }
          >
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
      <span>
        Page {page} of {totalPages}
      </span>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
