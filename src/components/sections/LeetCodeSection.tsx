import { ArrowUpRight, Code2 } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { BrandIcon } from '@/components/icons/BrandIcons';
import { leetcode } from '@/data/leetcode';

// Difficulty accents use existing palette tokens only (emerald / amber / rose).
const ACCENT: Record<string, string> = {
  emerald: 'var(--color-emerald)',
  amber: 'var(--color-amber)',
  rose: 'var(--color-rose)',
};

export function LeetCodeSection() {
  return (
    <SectionShell
      id="leetcode"
      index="07"
      eyebrow="Coding Practice"
      title={
        <>
          LeetCode Progress &amp; <span className="text-accent">Impact</span>.
        </>
      }
      intro="Consistent algorithmic problem-solving and data-structures practice — counts verified directly from the LeetCode profile."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Stats */}
        <Reveal>
          <div className="card flex h-full flex-col rounded-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-5xl font-bold text-accent sm:text-6xl">{leetcode.totalSolved}</div>
                <div className="data-label mt-1.5">Total problems solved</div>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-tint text-accent">
                <Code2 className="h-6 w-6" />
              </span>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {leetcode.difficulties.map((d) => (
                <div key={d.label} className="rounded-xl border border-edge bg-panel-2/50 p-4 text-center">
                  <div className="text-[0.66rem] font-semibold uppercase tracking-wide" style={{ color: ACCENT[d.accent] }}>
                    {d.label}
                  </div>
                  <div className="mt-1.5 font-display text-3xl font-bold" style={{ color: ACCENT[d.accent] }}>
                    {d.solved}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={leetcode.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-deep"
            >
              <BrandIcon name="leetcode" className="text-base" /> View LeetCode Profile
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        {/* Problem-solving impact */}
        <Reveal delay={0.05}>
          <div className="card h-full rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-ink">Problem-Solving Impact</h3>
            <ul className="mt-4 space-y-3">
              {leetcode.impact.map((it) => (
                <li key={it} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
