
interface LogoProps {
  variant?: 'auto' | 'light' | 'dark';
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AlgoVerseLogo({
  variant = 'auto',
  iconOnly = false,
  size = 'md',
  className = '',
}: LogoProps) {
  const sizes = {
    sm: { box: 'w-7 h-7', text: 'text-base' },
    md: { box: 'w-8 h-8', text: 'text-lg' },
    lg: { box: 'w-10 h-10', text: 'text-2xl' },
  };

  const iconBg =
    variant === 'light'
      ? 'bg-black text-white'
      : variant === 'dark'
      ? 'bg-white text-black'
      : 'bg-black text-white dark:bg-white dark:text-black';

  const textColor =
    variant === 'light'
      ? 'text-black'
      : variant === 'dark'
      ? 'text-white'
      : 'text-black dark:text-white';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`${sizes[size].box} ${iconBg} rounded-lg flex items-center justify-center shrink-0 border border-black/10 dark:border-white/10`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
          <path
            d="M10 10L6 16L10 22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 10L26 16L22 22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="11" r="2.1" fill="#3B82F6" />
          <circle cx="13" cy="20" r="1.8" fill="currentColor" />
          <circle cx="19" cy="20" r="1.8" fill="currentColor" />
          <path
            d="M16 13L13.5 18.5M16 13L18.5 18.5M14.8 20H17.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!iconOnly && (
        <span className={`${sizes[size].text} font-bold tracking-tight ${textColor}`}>
          Algo<span className="font-normal text-[#737373] dark:text-[#A3A3A3]">Verse</span>
        </span>
      )}
    </div>
  );
}
