import type { SocialLink } from '@/types';

export const site = {
  brand: 'ROHIT.N',
  brandLine: 'AI · DATA · ML ENGINEER',
  title: 'ROHIT.N — AI Engineer · Data Scientist · Data Engineer',
  name: 'ROHIT N',
  professionalTitle: 'AI Engineer · Data Scientist · Data Engineer · Cloud & MLOps Practitioner',
  // Hero professional roles — complete role names (no abbreviations).
  roles: [
    'Data Scientist',
    'Data Engineer',
    'Machine Learning Engineer',
    'Business and Data Analyst',
    'Artificial Intelligence Engineer',
    'Cloud Computing and Machine Learning Operations',
  ],
  tagline:
    'Designing scalable AI, analytics, and data platforms for real-world business transformation.',
  email: 'dev.rohitn@gmail.com',
  portraitSrc: '/assets/rohit-profile.png',
} as const;

export interface HeroStat {
  value: string;
  label: string;
  emphasis?: boolean;
}

export const heroStats: HeroStat[] = [
  { value: '15', label: 'Flagship Projects' },
  { value: '₹4.5L', label: 'PRISM Innovation Grant', emphasis: true },
  { value: 'A+', label: 'National Carbon Distinction' },
  { value: '1', label: 'Research Publication' },
];

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/rohitndev', handle: 'rohitndev', icon: 'github' },
  { label: 'Kaggle', url: 'https://www.kaggle.com/rohitndev', handle: 'rohitndev', icon: 'kaggle' },
  { label: 'LeetCode', url: 'https://leetcode.com/u/devnrohit/', handle: 'devnrohit', icon: 'leetcode' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rohit-n-148624418/', handle: 'rohit-n', icon: 'linkedin' },
];

export interface NavItem {
  id: string;
  label: string;
  target: string;
  primary?: boolean;
}

// Primary navbar order (exact): About · Education · Skills · Experience · Projects ·
// Certifications · Achievements · Publications · Extracurricular. Contact is rendered
// separately as the right-side pill, not in this primary list. Beehives is intentionally
// not a navbar item. The non-primary entries below stay for scroll-spy tracking and the
// footer links but are never shown in the navbar.
export const navItems: NavItem[] = [
  { id: 'about', label: 'About', target: 'about', primary: true },
  { id: 'education', label: 'Education', target: 'education', primary: true },
  { id: 'skills', label: 'Skills', target: 'skills', primary: true },
  { id: 'experience', label: 'Experience', target: 'experience', primary: true },
  // Unified Projects section: the flagship final-year project leads, then the 15 projects.
  { id: 'projects', label: 'Projects', target: 'projects', primary: true },
  { id: 'certifications', label: 'Certifications', target: 'certifications', primary: true },
  { id: 'achievements', label: 'Achievements', target: 'achievements', primary: true },
  { id: 'publications', label: 'Publications', target: 'publications', primary: true },
  // Extracurricular cluster begins at the LeetCode section (LeetCode → Open Source → AI Summit).
  { id: 'extracurricular', label: 'Extracurricular', target: 'leetcode', primary: true },
  // Non-primary (not in navbar) — retained for active-section tracking and footer links.
  { id: 'open-source', label: 'Open Source', target: 'open-source' },
  { id: 'summit', label: 'AI Summit', target: 'summit' },
  { id: 'media', label: 'Media', target: 'media' },
  { id: 'contact', label: 'Contact', target: 'contact' },
];
