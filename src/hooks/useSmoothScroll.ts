import { useEffect } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

/** Smoothly scroll to a target element id or Y position via Lenis (or native fallback). */
export function scrollToTarget(target: string | number) {
  if (lenisInstance) {
    // Recompute cached dimensions first — right after a route change the page
    // height differs from the previous route, and a stale scroll limit would
    // clamp the target to the wrong (shorter) page, landing on an earlier section.
    lenisInstance.resize();
    lenisInstance.scrollTo(typeof target === 'string' ? `#${target}` : target, {
      offset: -8,
      duration: 1.2,
    });
    return;
  }
  if (typeof target === 'string') {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }
}

const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar']);

/**
 * Scroll to a hash target and keep correcting it while late-loading images and
 * lazy content shift the layout — otherwise a deep target like #projects lands
 * short (on an earlier section) because its position is measured before the
 * content above it has loaded. Re-issues the scroll only when the target's
 * document position actually moves, and bails out the instant the visitor
 * scrolls manually. Returns a cleanup function.
 */
export function scrollToHashWhenStable(id: string): () => void {
  const DURATION = 1800; // window over which we keep watching for layout shifts
  const THROTTLE = 180; // min gap between re-issued scrolls
  const start = performance.now();
  let aborted = false;
  let lastTop = Number.NaN;
  let lastDocH = Number.NaN;
  let lastScrollAt = -Infinity;
  let rafId = 0;

  const abort = () => { aborted = true; };
  const onKey = (e: KeyboardEvent) => { if (SCROLL_KEYS.has(e.key)) aborted = true; };
  window.addEventListener('wheel', abort, { passive: true });
  window.addEventListener('touchstart', abort, { passive: true });
  window.addEventListener('keydown', onKey);

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('wheel', abort);
    window.removeEventListener('touchstart', abort);
    window.removeEventListener('keydown', onKey);
  };

  const tick = (now: number) => {
    if (aborted) return cleanup();
    const node = document.getElementById(id);
    if (node) {
      // Document-absolute position — invariant under scrolling, so it only
      // changes when content above the target loads and reflows.
      const top = Math.round(node.getBoundingClientRect().top + window.scrollY);
      const docH = Math.round(document.documentElement.scrollHeight);
      // Re-issue when the target moves OR the page height changes — the latter
      // means Lenis's cached scroll limit is stale and would clamp the target.
      if ((top !== lastTop || docH !== lastDocH) && now - lastScrollAt >= THROTTLE) {
        lastTop = top;
        lastDocH = docH;
        lastScrollAt = now;
        scrollToTarget(id);
      }
    }
    if (now - start < DURATION) rafId = requestAnimationFrame(tick);
    else cleanup();
  };
  rafId = requestAnimationFrame(tick);
  return cleanup;
}

/** Initialise Lenis smooth scrolling on the document. Disabled under reduced motion. */
export function useSmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisInstance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [reduced]);
}
