/**
 * Adaptive visual-quality detection.
 *
 * Inspects device pixel ratio, CPU/GPU capability and viewport to pick a
 * rendering tier. The tier drives DPR caps, particle density, antialiasing,
 * post-processing and shadow quality so the experience is cinematic and crisp
 * on capable 4K desktops yet light and smooth on phones / integrated GPUs.
 */

export type Tier = 'low' | 'medium' | 'high' | 'ultra';

export interface QualityProfile {
  tier: Tier;
  /** [min, max] device-pixel-ratio passed to the R3F Canvas. */
  dpr: [number, number];
  maxDpr: number;
  /** Multiplier applied to base particle / instance counts. */
  particleScale: number;
  antialias: boolean;
  postprocessing: boolean;
  shadows: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  gpu: string;
}

const TIER_RANK: Record<Tier, number> = { low: 0, medium: 1, high: 2, ultra: 3 };

function detectGpu(): { renderer: string; software: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return { renderer: 'none', software: true };
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
    const r = renderer.toLowerCase();
    const software =
      r.includes('swiftshader') ||
      r.includes('llvmpipe') ||
      r.includes('software') ||
      r.includes('basic render');
    return { renderer, software };
  } catch {
    return { renderer: 'unknown', software: false };
  }
}

/** Run once at startup. Cheap; safe to memoize. */
export function detectQuality(): QualityProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'medium',
      dpr: [1, 1.4],
      maxDpr: 1.4,
      particleScale: 0.5,
      antialias: true,
      postprocessing: false,
      shadows: false,
      isMobile: false,
      reducedMotion: false,
      gpu: 'ssr',
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const width = window.innerWidth;
  const isMobile = coarse || width < 768;

  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const { renderer, software } = detectGpu();
  const r = renderer.toLowerCase();

  const strongGpu =
    /nvidia|geforce|rtx|radeon|\bamd\b|apple m\d|apple gpu|metal/.test(r);
  const weakGpu = /adreno [1-5]\d\d|mali-[gt]?[1-5]|powervr|intel.*(hd|uhd) graphics [45]/.test(r);

  let tier: Tier;
  if (software) {
    tier = 'low';
  } else if (isMobile) {
    tier = cores >= 6 && !weakGpu ? 'medium' : 'low';
  } else if (cores >= 8 && memory >= 8 && strongGpu) {
    tier = 'ultra';
  } else if (cores >= 4 && !weakGpu) {
    tier = 'high';
  } else {
    tier = 'medium';
  }

  if (reducedMotion && TIER_RANK[tier] > TIER_RANK.medium) tier = 'medium';

  const profileByTier: Record<Tier, Omit<QualityProfile, 'isMobile' | 'reducedMotion' | 'gpu' | 'tier'>> = {
    ultra: { dpr: [1, 2], maxDpr: 2, particleScale: 1, antialias: true, postprocessing: true, shadows: true },
    high: { dpr: [1, 1.75], maxDpr: 1.75, particleScale: 0.7, antialias: true, postprocessing: true, shadows: false },
    medium: { dpr: [1, 1.4], maxDpr: 1.4, particleScale: 0.45, antialias: true, postprocessing: false, shadows: false },
    low: { dpr: [0.7, 1], maxDpr: 1, particleScale: 0.25, antialias: false, postprocessing: false, shadows: false },
  };

  return {
    tier,
    ...profileByTier[tier],
    isMobile,
    reducedMotion,
    gpu: renderer,
  };
}

/** Scale a base count by the active quality profile, with a floor. */
export function scaleCount(base: number, profile: QualityProfile, floor = 6): number {
  return Math.max(floor, Math.round(base * profile.particleScale));
}

export function tierAtLeast(tier: Tier, min: Tier): boolean {
  return TIER_RANK[tier] >= TIER_RANK[min];
}
