import type { AccentKey } from '@/types';

/** Raw hex values mirroring the CSS theme — used by Three.js materials. */
export const ACCENT_HEX: Record<AccentKey, string> = {
  cyan: '#22d3ee',
  amber: '#f59e0b',
  violet: '#a78bfa',
  emerald: '#34d399',
  rose: '#fb7185',
};

export const ACCENT_SOFT_HEX: Record<AccentKey, string> = {
  cyan: '#67e8f9',
  amber: '#fbbf24',
  violet: '#c4b5fd',
  emerald: '#6ee7b7',
  rose: '#fda4af',
};

/** Tailwind text colour class per accent (for UI). */
export const ACCENT_TEXT: Record<AccentKey, string> = {
  cyan: 'text-accent',
  amber: 'text-amber',
  violet: 'text-violet',
  emerald: 'text-emerald',
  rose: 'text-rose',
};

export const ACCENT_RGB: Record<AccentKey, string> = {
  cyan: '34, 211, 238',
  amber: '245, 158, 11',
  violet: '167, 139, 250',
  emerald: '52, 211, 153',
  rose: '251, 113, 133',
};
