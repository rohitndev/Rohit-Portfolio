import { useEffect, useRef, useState } from 'react';
import { Briefcase, MapPin, ShieldCheck } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { experiences, leadershipExperiences } from '@/data/experience';
import type { ExperienceStar } from '@/data/experience';
import { highlight } from '@/lib/highlight';

const STAR_LABELS: Record<string, string> = {
  task: 'Task / Objective',
  action: 'Action / Implementation',
  results: 'Results',
};

function StarBlock({ label, items, accent }: { label: string; items: string[]; accent?: boolean }) {
  return (
    <div>
      <div className="data-label text-[0.95rem] font-bold" style={accent ? { color: 'var(--color-accent)' } : undefined}>{label}</div>
      <ul className="mt-3 space-y-2.5">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-base leading-relaxed text-ink-soft">
            <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent/70" />
            <span className="body-justify">{highlight(it)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Chapter({ exp }: { exp: ExperienceStar }) {
  // Sticky-rail offset: pins 6rem below the top when the whole rail fits the
  // viewport; on shorter viewports the top shrinks (can go negative) so the END
  // of the rail — documents and DIN badge — is always the part that stays pinned
  // instead of being pushed out of view while the STAR column scrolls.
  const railRef = useRef<HTMLDivElement | null>(null);
  const [railTop, setRailTop] = useState(96);
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const compute = () => setRailTop(Math.min(96, window.innerHeight - el.offsetHeight - 16));
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    window.addEventListener('resize', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, []);

  return (
    <Reveal>
      {/* overflow-clip (not hidden) keeps the rounded corners without turning the
          card into a scroll container, which would break the sticky left panel. */}
      <article className="card overflow-clip rounded-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr]">
          {/* Meta — full-height tinted rail; its content sticks and travels with
              scroll, stopping when this entry's box ends. The sticky offset is
              measured (see railTop) so the rail always pins with its bottom —
              documents and DIN badge — in view, on any viewport height. */}
          <div className="border-b border-edge bg-panel-2/60 lg:border-b-0 lg:border-r">
            <div ref={railRef} className="p-6 sm:p-7 lg:sticky" style={{ top: railTop }}>
              {exp.logo ? (
                exp.logoWide ? (
                  // Wide logo (e.g. LIVEWIRE, Colan Infotech): height-fixed plaque, auto width — wordmark never cropped.
                  <span className="inline-flex h-12 w-fit items-center justify-center overflow-hidden rounded-lg border border-edge bg-white px-2.5">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="h-7 w-auto max-w-[10rem] object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                ) : (
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-edge bg-white p-1.5">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                )
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-tint text-accent">
                  <Briefcase className="h-5 w-5" />
                </span>
              )}
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{exp.role}</h3>
              <p className="mt-1 font-medium text-accent">{exp.company}</p>
              {exp.companyNote && <p className="mt-1 text-xs leading-snug text-muted">{exp.companyNote}</p>}
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5" />
                {exp.location}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-edge bg-white px-3 py-1 text-xs font-medium text-ink-soft">
                {exp.current && <span className="h-1.5 w-1.5 rounded-full bg-emerald" />}
                {exp.period}
              </div>
              {(exp.image || exp.documents) && (
                // Clickable previews — open the full-screen lightbox (zoom, Esc,
                // arrows) shared with the rest of the site. Images keep their
                // natural aspect ratio so certificates/ID cards/records are never cropped.
                // Document rails hide the thumbnail captions (still shown in the
                // lightbox) and render slightly narrower so the whole rail fits the
                // viewport and can stay sticky.
                <div className={exp.documents ? 'mx-auto mt-4 w-full max-w-40' : 'mt-4'}>
                  <ImageGallery
                    images={[...(exp.image ? [exp.image] : []), ...(exp.documents ?? [])]}
                    masonry
                    masonryCols="columns-1"
                    hideCaptions={!!exp.documents}
                  />
                </div>
              )}
              {exp.din && (
                <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-edge bg-white px-3 py-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <div className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
                      Director Identification Number
                    </div>
                    <div className="text-sm font-bold text-ink">DIN : {exp.din}</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* STAR */}
          <div className="space-y-6 p-6 sm:p-8">
            {exp.executiveSummary && (
              <div>
                <div className="data-label text-[0.95rem] font-bold" style={{ color: 'var(--color-accent)' }}>Executive Summary</div>
                <div className="mt-3 space-y-3">
                  {exp.executiveSummary.map((para, i) => (
                    <p key={i} className="body-justify text-base leading-relaxed text-ink-soft">{highlight(para)}</p>
                  ))}
                </div>
              </div>
            )}
            <StarBlock label={exp.situationLabel} items={exp.situation} accent />
            <StarBlock label={STAR_LABELS.task} items={exp.task} accent />
            <StarBlock label={STAR_LABELS.action} items={exp.action} accent />
            <StarBlock label={STAR_LABELS.results} items={exp.results} accent />
            <div className="border-t border-edge pt-5">
              <div className="data-label mb-2.5">Tools & Technologies</div>
              <ul className="flex flex-wrap gap-1.5">
                {exp.tools.map((t) => (
                  <li key={t} className="rounded-md border border-edge bg-panel-2 px-2.5 py-1 text-xs text-ink-soft">{t}</li>
                ))}
              </ul>
            </div>
            {exp.gallery && (
              <div className="border-t border-edge pt-5">
                <div className="data-label mb-3">Facility & Operations Gallery</div>
                <ImageGallery images={exp.gallery} masonry masonryCols="columns-2 sm:columns-3" />
              </div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ExperienceSection() {
  return (
    <SectionShell
      id="experience"
      index="04"
      eyebrow="Experience"
      title={
        <>
          Leadership <span className="text-accent">experience</span>.
        </>
      }
      intro="Board-level leadership in electronics manufacturing — transforming operational and business data into strategic insights for executive decision-making."
    >
      <div className="space-y-8">
        {leadershipExperiences.map((exp) => (
          <Chapter key={exp.id} exp={exp} />
        ))}
      </div>

      {/* Professional experience — second group, headed in the same style as the section title. */}
      <Reveal className="mb-12 mt-20 sm:mt-24 lg:mb-14">
        <h3 className="max-w-4xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-ink">
          Professional <span className="text-accent">experience</span>.
        </h3>
        <p className="body-justify mt-5 max-w-2xl text-[clamp(1rem,0.9rem+0.4vw,1.2rem)] leading-relaxed text-muted">
          Industry experience building production analytics and machine-learning systems, supported by structured
          Python engineering training.
        </p>
      </Reveal>
      <div className="space-y-8">
        {experiences.map((exp) => (
          <Chapter key={exp.id} exp={exp} />
        ))}
      </div>
    </SectionShell>
  );
}
