import { useCallback, useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

/**
 * Card interaction: damped 3D tilt + a spotlight that follows the pointer.
 * The tilt is interpolated per-frame (inertia, natural return-to-origin) and
 * written to CSS variables (--rx/--ry); the spotlight (--mx/--my) tracks the
 * pointer immediately. No React state updates per pointer move. Tilt is
 * disabled on coarse pointers and under reduced motion (spotlight still works).
 */
export function useCardInteract<T extends HTMLElement = HTMLElement>(tilt = 7) {
  const ref = useRef<T>(null);
  const target = useRef({ rx: 0, ry: 0 });
  const cur = useRef({ rx: 0, ry: 0 });
  const raf = useRef(0);
  const enabledRef = useRef<boolean | null>(null);

  const allowed = () => {
    if (enabledRef.current === null) {
      enabledRef.current =
        typeof window !== 'undefined' &&
        !window.matchMedia('(pointer: coarse)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return enabledRef.current;
  };

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) {
      raf.current = 0;
      return;
    }
    cur.current.rx += (target.current.rx - cur.current.rx) * 0.12;
    cur.current.ry += (target.current.ry - cur.current.ry) * 0.12;
    const dx = Math.abs(cur.current.rx - target.current.rx);
    const dy = Math.abs(cur.current.ry - target.current.ry);
    if (dx < 0.02 && dy < 0.02) {
      cur.current.rx = target.current.rx;
      cur.current.ry = target.current.ry;
      raf.current = 0;
    } else {
      raf.current = requestAnimationFrame(tick);
    }
    el.style.setProperty('--rx', `${cur.current.rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${cur.current.ry.toFixed(2)}deg`);
  }, []);

  const start = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  }, [tick]);

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      if (allowed()) {
        target.current.rx = (0.5 - py) * tilt;
        target.current.ry = (px - 0.5) * tilt;
        start();
      }
    },
    [tilt, start],
  );

  const onPointerLeave = useCallback(() => {
    target.current.rx = 0;
    target.current.ry = 0;
    start();
  }, [start]);

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  return { ref, bind: { onPointerMove, onPointerLeave } };
}
