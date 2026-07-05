import { useEffect, useRef } from 'react';

/**
 * Magnetic hover with damped inertia. The element eases toward the pointer via
 * a per-frame interpolation (requestAnimationFrame), then drifts naturally back
 * to origin on leave. Transforms are written to the element directly — no React
 * state updates per pointer move. Disabled on coarse pointers / reduced motion.
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.16;
      cur.y += (target.y - cur.y) * 0.16;
      el.style.transform = `translate(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px)`;
      if (Math.abs(cur.x - target.x) > 0.05 || Math.abs(cur.y - target.y) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        el.style.transform = `translate(${target.x.toFixed(2)}px, ${target.y.toFixed(2)}px)`;
        raf = 0;
      }
    };
    const ensure = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - (r.left + r.width / 2)) * strength;
      target.y = (e.clientY - (r.top + r.height / 2)) * strength;
      ensure();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      ensure();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);

  return ref;
}
