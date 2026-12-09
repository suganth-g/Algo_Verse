
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  children: React.ReactNode;
}

export function Card({ hoverable = false, className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] rounded-xl ${
        hoverable
          ? 'transition-colors duration-150 hover:border-black/30 dark:hover:border-white/30 hover:bg-[#FAFAFA] dark:hover:bg-[#151515]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Panel({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-[#FAFAFA] dark:bg-[#0A0A0A] border border-[#E5E5E5] dark:border-[#262626] rounded-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
