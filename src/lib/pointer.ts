/**
 * Global pointer store in NDC-style coordinates (x right +1, y up +1),
 * matching R3F's convention. Scenes read this in useFrame for mouse parallax
 * without triggering React re-renders. Works even though scene canvases use
 * `pointer-events: none` (R3F's own state.pointer would not update in that case).
 */
export const pointer = { x: 0, y: 0 };

if (typeof window !== 'undefined') {
  const update = (clientX: number, clientY: number) => {
    pointer.x = (clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener(
    'pointermove',
    (e) => update(e.clientX, e.clientY),
    { passive: true },
  );
  window.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) update(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true },
  );
}
