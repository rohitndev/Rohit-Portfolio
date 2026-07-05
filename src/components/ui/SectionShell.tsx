import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

interface SectionShellProps {
  id: string;
  index?: string;
  /** Optional section eyebrow label. Omit to render the heading without one. */
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Subtle surface treatment for section separation. */
  tone?: 'plain' | 'grid' | 'spotlight' | 'tint';
  align?: 'left' | 'center';
  /** Optional Tailwind top-padding classes to override the default (e.g. to tighten
      the gap under the hero). Defaults to the standard symmetric padding. */
  padTop?: string;
}

/** Consistent professional section wrapper with strong, readable hierarchy. */
export function SectionShell({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  tone = 'plain',
  align = 'left',
  padTop,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        'relative scroll-mt-28 pb-20 sm:pb-24 lg:pb-28',
        padTop ?? 'pt-20 sm:pt-24 lg:pt-28',
        (tone === 'tint' || tone === 'spotlight') && 'border-y border-edge/70 bg-white/60',
        className,
      )}
    >
      {tone === 'grid' && (
        <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-50 mask-fade-y" />
      )}

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className={cn('mb-12 lg:mb-14', align === 'center' && 'mx-auto max-w-3xl text-center')}>
          {eyebrow && (
            <div className={cn('mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
              {/* Section sequence number intentionally removed (global revision). */}
              <span className="h-px w-8 bg-accent/50" />
              <span className="eyebrow">{eyebrow}</span>
            </div>
          )}
          <h2
            id={`${id}-heading`}
            className="max-w-4xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-ink"
          >
            {title}
          </h2>
          {intro && (
            <p
              className={cn(
                'mt-5 max-w-2xl text-[clamp(1rem,0.9rem+0.4vw,1.2rem)] leading-relaxed text-muted',
                align === 'center' ? 'mx-auto' : 'body-justify',
              )}
            >
              {intro}
            </p>
          )}
        </Reveal>

        {children}
      </div>
    </section>
  );
}
