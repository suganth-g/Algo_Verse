import { useEffect, useState } from 'react';

export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export function useSpatialPrefs() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [tier, setTier] = useState<ViewportTier>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 768) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });

  const [tabVisible, setTabVisible] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.visibilityState !== 'hidden';
  });

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq?.addEventListener?.('change', onMotion);

    const onResize = () => {
      if (window.innerWidth < 768) setTier('mobile');
      else if (window.innerWidth < 1024) setTier('tablet');
      else setTier('desktop');
    };
    window.addEventListener('resize', onResize);

    const onVis = () => setTabVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', onVis);

    return () => {
      mq?.removeEventListener?.('change', onMotion);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const particleCount = reducedMotion ? 24 : tier === 'desktop' ? 220 : tier === 'tablet' ? 110 : 48;
  const dpr: [number, number] = tier === 'mobile' ? [1, 1.25] : [1, 1.75];

  return { reducedMotion, tier, tabVisible, particleCount, dpr };
}
