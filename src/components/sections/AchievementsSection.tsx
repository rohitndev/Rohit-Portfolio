import { Award, Leaf } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { achievements } from '@/data/content';
import { highlight } from '@/lib/highlight';

const ICON = { 'prism-grant': Award, 'carbon-distinction': Leaf } as const;

export function AchievementsSection() {
  return (
    <SectionShell
      id="achievements"
      index="08"
      eyebrow="Achievements & Recognition"
      title={
        <>
          National recognition for <span className="text-accent">innovation &amp; impact</span>.
        </>
      }
    >
      <div className="space-y-14">
        {achievements.map((a) => {
          const Icon = ICON[a.id as keyof typeof ICON] ?? Award;
          const amber = a.accent === 'amber';
          return (
            <Reveal key={a.id}>
              <article>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                  {a.id === 'prism-grant' ? (
                    // State Emblem of India replaces the generic award icon — the grant
                    // is issued by the Government of India (DSIR, Ministry of S&T).
                    <span
                      className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl p-2.5"
                      style={{ background: 'var(--color-amber-tint)' }}
                    >
                      <img
                        src="/assets/achievements/india-state-emblem.png"
                        alt="State Emblem of India — Satyameva Jayate"
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  ) : (
                    <span
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl"
                      style={{ background: amber ? 'var(--color-amber-tint)' : 'var(--color-emerald-tint)', color: amber ? 'var(--color-amber)' : 'var(--color-emerald)' }}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                  )}
                  <div className="flex-1">
                    {a.id === 'prism-grant' ? (
                      // One prominent heading = the grant title; no standalone ₹4.5 Lakh, no duplicate.
                      <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl" style={{ color: 'var(--color-amber)' }}>
                        {a.title}
                      </h3>
                    ) : (
                      <>
                        <div
                          className="font-display text-3xl font-bold sm:text-4xl"
                          style={{ color: amber ? 'var(--color-amber)' : 'var(--color-emerald)' }}
                        >
                          {a.badge}
                        </div>
                        <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">{a.title}</h3>
                      </>
                    )}
                    <p className="body-justify mt-3 max-w-3xl text-base leading-relaxed text-ink-soft">{highlight(a.body)}</p>
                  </div>
                </div>
                <div className="mt-7">
                  <ImageGallery images={a.gallery} masonry />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
