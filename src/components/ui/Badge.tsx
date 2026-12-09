
interface BadgeProps {
  variant?: 'default' | 'outline' | 'accent' | 'easy' | 'medium' | 'hard';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  const styles = {
    default: 'bg-[#F5F5F5] text-black dark:bg-[#1A1A1A] dark:text-white',
    outline: 'border border-[#E5E5E5] dark:border-[#262626] text-[#737373] dark:text-[#A3A3A3]',
    accent: 'bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20',
    easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
    hard: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
