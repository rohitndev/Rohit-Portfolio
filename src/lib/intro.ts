/**
 * Tiny coordination store between the preloader and the hero.
 * The hero's entrance choreography waits until the preloader reports ready
 * (curtain lifted), so the two never overlap.
 */
let ready = false;
const subs = new Set<() => void>();

export const intro = {
  isReady: () => ready,
  markReady: () => {
    if (ready) return;
    ready = true;
    subs.forEach((fn) => fn());
  },
  subscribe: (fn: () => void) => {
    subs.add(fn);
    return () => subs.delete(fn);
  },
};
