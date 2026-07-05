import { useEffect } from 'react';
import { getLenis } from './useSmoothScroll';

/** Locks page scroll (including Lenis) while `locked` is true — for modals. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const lenis = getLenis();
    const prevOverflow = document.body.style.overflow;
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [locked]);
}
