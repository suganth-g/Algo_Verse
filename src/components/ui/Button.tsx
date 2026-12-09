
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 cursor-pointer select-none disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.99]';

  const variants = {
    primary:
      'bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200',
    secondary:
      'bg-[#F5F5F5] text-black hover:bg-[#E5E5E5] dark:bg-[#1A1A1A] dark:text-white dark:hover:bg-[#262626]',
    outline:
      'border border-[#E5E5E5] dark:border-[#262626] bg-transparent text-black dark:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]',
    ghost:
      'bg-transparent text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]',
    accent:
      'bg-[#3B82F6] text-white hover:bg-[#2563EB]',
  };

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-6 text-sm',
    icon: 'h-9 w-9 p-0',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
