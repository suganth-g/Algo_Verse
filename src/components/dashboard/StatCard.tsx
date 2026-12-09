import type { ReactNode } from 'react';
import { Tilt3DCard } from '../three/Tilt3DCard';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: ReactNode;
  footer?: ReactNode;
}

export function StatCard({ label, value, sublabel, icon, footer }: StatCardProps) {
  return (
    <Tilt3DCard className="p-4 space-y-2">
      <div className="flex items-center justify-between text-xs text-[#737373] dark:text-[#A3A3A3]">
        <span>{label}</span>
        {icon}
      </div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      {sublabel && <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{sublabel}</p>}
      {footer}
    </Tilt3DCard>
  );
}
