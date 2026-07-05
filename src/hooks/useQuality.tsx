import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { detectQuality } from '@/lib/quality';
import type { QualityProfile } from '@/lib/quality';

const QualityContext = createContext<QualityProfile | null>(null);

export function QualityProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<QualityProfile>(() => detectQuality());

  // Re-evaluate on orientation / large viewport changes (debounced).
  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setProfile(detectQuality()));
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  const value = useMemo(() => profile, [profile]);
  return <QualityContext.Provider value={value}>{children}</QualityContext.Provider>;
}

export function useQuality(): QualityProfile {
  const ctx = useContext(QualityContext);
  if (!ctx) {
    // Fallback for components rendered outside the provider (e.g. error states).
    return detectQuality();
  }
  return ctx;
}
