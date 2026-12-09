import React, { useRef, useState } from 'react';
import { useSpatialPrefs } from '../../hooks/useSpatialPrefs';

interface Tilt3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: number;
  holographic?: boolean;
  children: React.ReactNode;
}

export function Tilt3DCard({
  intensity = 7,
  holographic = true,
  className = '',
  children,
  ...props
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, tier } = useSpatialPrefs();
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const interactive = !reducedMotion && tier !== 'mobile';

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity;
    const ry = (px - 0.5) * intensity;
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 0.14 });
  };

  const handleLeave = () => {
    if (!interactive) return;
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: interactive ? transform : undefined,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease',
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden bg-white dark:bg-[#111111] border border-[#E5E5E5] dark:border-[#262626] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)] hover:border-black/30 dark:hover:border-white/30 ${className}`}
      {...props}
    >
      {holographic && interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, rgba(59,130,246,0.22), rgba(255,255,255,0.08) 45%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
