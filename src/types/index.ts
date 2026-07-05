/* Shared domain types for the portfolio. Content lives in src/data. */

export type AccentKey = 'cyan' | 'amber' | 'violet' | 'emerald' | 'rose';

/** Reusable procedural scene engines. Each is configurable per project. */
export type SceneEngine = 'network' | 'flow' | 'lattice' | 'twin' | 'wave';

export interface SceneConfig {
  engine: SceneEngine;
  /** Behaviour preset within the engine (e.g. 'churn', 'lakehouse', 'globe'). */
  variant: string;
  accent: AccentKey;
}

export interface Metric {
  label: string;
  value: string;
  /** Optional unit/context shown smaller. */
  note?: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  /** Compact title for nav / cards. */
  shortTitle: string;
  domain: string;
  /** One-line technical summary used on the card. */
  tagline: string;
  /** Professional overview used on the detail route. */
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  capabilities: string[];
  metrics: Metric[];
  github: string;
  kaggle: string;
  scene: SceneConfig;
  /** Whether the content was refined from a retrieved README or generalised. */
  readmeStatus: 'retrieved' | 'summarized';
}

export interface ExperienceImpact {
  value: string;
  label: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  current: boolean;
  dominant: boolean;
  summary: string;
  impacts: ExperienceImpact[];
  tools: string[];
}

export interface SkillCluster {
  id: string;
  name: string;
  accent: AccentKey;
  skills: string[];
  /** Optional labelled sub-groups (e.g. Relational / NoSQL / Vector databases);
      when present, `skills` is empty and the groups render with their labels. */
  groups?: { label: string; skills: string[] }[];
  /** Exact document sentences for this category, rendered above the chips.
      Key terms are wrapped in **double asterisks** for accent emphasis. */
  sentences?: string[];
}

export interface Credential {
  id: string;
  title: string;
  provider: 'AWS' | 'Google Cloud' | 'Microsoft Azure';
  track: string;
  image: string;
  accent: AccentKey;
  /** Official verification URL (Credly badge / Microsoft Learn credential). */
  verifyUrl: string;
}

export interface OpenSourceRepo {
  id: string;
  name: string;
  owner: string;
  url: string;
  focus: string;
}

export interface Recognition {
  id: string;
  title: string;
  badge: string;
  authority: string;
  description: string;
  accent: AccentKey;
}

export interface NavItem {
  id: string;
  label: string;
  /** Section element id on the home page. */
  target: string;
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
  icon: 'github' | 'kaggle' | 'leetcode' | 'linkedin';
}

export interface HeroStat {
  value: string;
  label: string;
  emphasis?: boolean;
}

export interface QualityTier {
  tier: 'low' | 'medium' | 'high' | 'ultra';
  dpr: [number, number];
  particleScale: number;
  antialias: boolean;
  postprocessing: boolean;
  shadows: boolean;
}
