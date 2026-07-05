import { useEffect, useRef, useState } from 'react';

export interface PointerState {
  x: number; // normalised -1..1
  y: number; // normalised -1..1
}

/**
 * Tracks pointer position normalised to [-1, 1] across the viewport,
 * coalesced to one update per animation frame. Inactive on coarse pointers.
 */
export function usePointer(enabled = true): PointerState {
  const [pos, setPos] = useState<PointerState>({ x: 0, y: 0 });
  const raf = useRef(0);
  const target = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: PointerEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
      if (!raf.current) {
        raf.current = requestAnimationFrame(() => {
          raf.current = 0;
          setPos(target.current);
        });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [enabled]);

  return pos;
}
