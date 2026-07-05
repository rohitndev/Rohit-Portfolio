import { Fragment } from 'react';
import { Database, BrainCircuit, Target, TrendingUp } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { about } from '@/data/content';
import { highlight } from '@/lib/highlight';

/** The transformation journey — data → intelligence → strategy → impact — rendered
 *  in the site's own palette (ink / accent / emerald / amber). */
const FLOW = [
  { label: 'Data', icon: Database, color: 'var(--color-ink)' },
  { label: 'Intelligence', icon: BrainCircuit, color: 'var(--color-accent)' },
  { label: 'Strategy', icon: Target, color: 'var(--color-emerald)' },
  { label: 'Impact', icon: TrendingUp, color: 'var(--color-amber)' },
];

/** Step connector — line, small open dot (tinted with the NEXT step's colour) and
 *  an arrowhead, mirroring the reference flow diagram. */
function FlowConnector({ dotColor }: { dotColor: string }) {
  return (
    <svg width="64" height="14" viewBox="0 0 64 14" className="mt-[1.7rem] hidden shrink-0 sm:block" aria-hidden="true">
      <line x1="2" y1="7" x2="24" y2="7" stroke="var(--color-ink-soft)" strokeWidth="1.5" />
      <circle cx="31" cy="7" r="3.5" fill="none" stroke={dotColor} strokeWidth="1.8" />
      <line x1="38" y1="7" x2="55" y2="7" stroke="var(--color-ink-soft)" strokeWidth="1.5" />
      <path
        d="M55 2.5 L61.5 7 L55 11.5"
        fill="none"
        stroke="var(--color-ink-soft)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      index="01"
      padTop="pt-0"
      title={
        <>
          Transforming data into <span className="text-accent">measurable impact</span>.
        </>
      }
    >
      {/* Transformation flow — replaces the former long text heading. */}
      <Reveal className="mb-12">
        <div className="card rounded-2xl px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-8 sm:gap-x-5">
            {FLOW.map((step, i) => (
              <Fragment key={step.label}>
                <div className="flex w-28 flex-col items-center gap-3 sm:w-32">
                  <span
                    className="grid h-16 w-16 place-items-center rounded-full border-2 bg-white shadow-sm sm:h-[4.5rem] sm:w-[4.5rem]"
                    style={{ borderColor: step.color, color: step.color }}
                  >
                    <step.icon className="h-7 w-7" />
                  </span>
                  <div className="text-center">
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">{step.label}</div>
                    <div className="mx-auto mt-1.5 h-[3px] w-7 rounded-full" style={{ background: step.color }} />
                  </div>
                </div>
                {i < FLOW.length - 1 && <FlowConnector dotColor={FLOW[i + 1].color} />}
              </Fragment>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Uniform body paragraphs — full-width single column, constrained to a
          readable measure aligned with the section title's left edge. */}
      <div className="max-w-4xl space-y-5">
        {about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p className="body-justify text-base leading-relaxed text-ink-soft">{highlight(p)}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
