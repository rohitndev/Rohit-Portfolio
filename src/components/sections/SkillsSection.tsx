import { useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { skillClusters } from '@/data/skills';
import { ACCENT_HEX } from '@/lib/accents';
import { cn } from '@/lib/utils';

/** Renders **marked** key terms in the document sentences as accent-blue emphasis. */
function emphasize(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-accent">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function SkillsSection() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(skillClusters.slice(0, 4).map((c) => c.id)));

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allOpen = open.size === skillClusters.length;

  return (
    <SectionShell
      id="skills"
      index="03"
      eyebrow="Skills & Capabilities"
      title={
        <>
          A broad, applied <span className="text-accent">technical toolkit</span>.
        </>
      }
    >
      <Reveal className="mb-6">
        <button
          onClick={() => setOpen(allOpen ? new Set() : new Set(skillClusters.map((c) => c.id)))}
          className="pill-control rounded-full px-4 py-2 text-sm font-medium"
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        {skillClusters.map((cl, i) => {
          const isOpen = open.has(cl.id);
          const hex = ACCENT_HEX[cl.accent];
          const count = cl.groups ? cl.groups.reduce((n, g) => n + g.skills.length, 0) : cl.skills.length;
          return (
            <Reveal key={cl.id} delay={(i % 2) * 0.04}>
              <div className="card overflow-hidden rounded-2xl">
                <h3>
                  <button
                    onClick={() => toggle(cl.id)}
                    aria-expanded={isOpen}
                    aria-controls={`skills-${cl.id}`}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: hex }} />
                    <span className="flex-1 font-display text-[0.95rem] font-semibold text-ink">{cl.name}</span>
                    <span className="font-mono text-[0.62rem] text-muted">{count}</span>
                    <ChevronDown className={cn('h-4 w-4 text-muted transition-transform duration-300', isOpen && 'rotate-180')} />
                  </button>
                </h3>
                <div
                  id={`skills-${cl.id}`}
                  className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-edge px-5 py-4">
                      {/* Exact document sentences — key terms emphasised in accent blue. */}
                      {cl.sentences && (
                        <div className="space-y-2.5">
                          {cl.sentences.map((t, j) => (
                            <p key={j} className="body-justify text-sm leading-relaxed text-ink-soft">
                              {emphasize(t)}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Chip taxonomy — same visual style as before, below the sentences. */}
                      {cl.groups ? (
                        <div className="mt-4 space-y-4 border-t border-edge pt-4">
                          {cl.groups.map((g) => (
                            <div key={g.label}>
                              <div className="data-label mb-2">{g.label}</div>
                              <ul className="flex flex-wrap gap-1.5">
                                {g.skills.map((s) => (
                                  <li key={s} className="rounded-md border border-edge bg-panel-2 px-2.5 py-1 text-xs text-ink-soft">
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-edge pt-4">
                          {cl.skills.map((s) => (
                            <li key={s} className="rounded-md border border-edge bg-panel-2 px-2.5 py-1 text-xs text-ink-soft">
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
