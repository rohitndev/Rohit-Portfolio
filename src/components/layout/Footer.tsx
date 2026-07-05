import { ArrowUp } from 'lucide-react';
import { site } from '@/data/site';
import { scrollToTarget } from '@/hooks/useSmoothScroll';

// Connect links — original brand icons (self-hosted SVGs) with the platform name
// shown below each icon. Replaces the former Navigate link list.
const CONNECT = [
  { name: 'LinkedIn', icon: '/assets/social/linkedin.svg', href: 'https://www.linkedin.com/in/rohit-n-148624418/', external: true },
  { name: 'GitHub', icon: '/assets/social/github.svg', href: 'https://github.com/rohitndev', external: true },
  { name: 'Kaggle', icon: '/assets/social/kaggle.svg', href: 'https://www.kaggle.com/rohitndev', external: true },
  { name: 'LeetCode', icon: '/assets/social/leetcode.svg', href: 'https://leetcode.com/u/devnrohit/', external: true },
  { name: 'Credly', icon: '/assets/social/credly.svg', href: 'https://www.credly.com/users/rohit-n.17/badges/credly', external: true },
  { name: 'Gmail', icon: '/assets/social/gmail.svg', href: `mailto:${site.email}`, external: false },
];

export function Footer() {
  return (
    <footer className="relative border-t border-edge bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-display text-3xl font-bold text-ink sm:text-4xl">
              ROHIT<span className="text-accent">.N</span>
            </div>
          </div>
          <button
            onClick={() => scrollToTarget('hero')}
            className="pill-control rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="my-10 h-px w-full bg-edge" />

        <div>
          <div className="data-label mb-6">Connect</div>
          <ul className="flex flex-wrap items-start gap-x-10 gap-y-7">
            {CONNECT.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={c.name}
                  className="group flex flex-col items-center gap-2.5"
                >
                  <img
                    src={c.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 object-contain transition-transform duration-200 group-hover:-translate-y-0.5"
                  />
                  <span className="text-xs font-medium text-muted transition-colors group-hover:text-accent">
                    {c.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-edge pt-6 text-xs text-muted sm:flex-row">
          <span>© 2026 Rohit N. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
