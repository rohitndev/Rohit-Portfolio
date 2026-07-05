import { GitPullRequest, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { openSource } from '@/data/content';
import { highlight } from '@/lib/highlight';

export function OpenSourceSection() {
  return (
    <SectionShell
      id="open-source"
      index="10"
      eyebrow="Open-Source Contributions"
      title={
        <>
          Contributing in the <span className="text-accent">open</span>.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        {/* Narrative + Pull Shark */}
        <div>
          <Reveal>
            <div className="space-y-4">
              {openSource.narrative.map((p, i) => (
                <p key={i} className="body-justify text-base leading-relaxed text-muted">{highlight(p)}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href={openSource.pullShark}
              target="_blank"
              rel="noopener noreferrer"
              className="card interactive mt-6 flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-tint text-accent">
                <GitPullRequest className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <div className="font-display font-semibold text-ink">GitHub Pull Shark Achievement</div>
                <div className="text-xs text-muted">Verified merged pull-request contributions</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
          </Reveal>
          {/* All earned GitHub achievement badges — artwork self-hosted, links to the
              live achievements tab for verification. */}
          <Reveal delay={0.08}>
            <a
              href={openSource.achievementsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card interactive mt-4 block rounded-2xl p-5"
            >
              <div className="data-label mb-4">GitHub Achievement Badges</div>
              <div className="flex items-start justify-around gap-4">
                {openSource.githubAchievements.map((b) => (
                  <div key={b.id} className="flex flex-col items-center gap-2">
                    <img
                      src={b.image}
                      alt={`GitHub ${b.name} achievement badge`}
                      className="h-16 w-16 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="text-center text-xs font-medium text-ink-soft">{b.name}</span>
                  </div>
                ))}
              </div>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 flex gap-2 rounded-xl border border-edge bg-panel-2 p-4 text-xs leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              {openSource.verificationNote}
            </p>
          </Reveal>
        </div>

        {/* Repos */}
        <div className="space-y-4">
          {openSource.repos.map((repo, i) => (
            <Reveal key={repo.id} delay={(i % 2) * 0.04}>
              <article className="card rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 font-display text-base font-semibold text-ink">
                    <GithubIcon className="text-icon" />
                    {repo.name}
                  </h3>
                  <span className="rounded-full bg-panel-2 px-2.5 py-1 font-mono text-[0.6rem] text-muted">{repo.domain}</span>
                </div>
                <p className="body-justify mt-3 text-base leading-relaxed text-ink-soft">{highlight(repo.purpose)}</p>
                <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-edge pt-4 sm:grid-cols-2">
                  <div>
                    <dt className="data-label">Contribution</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">{repo.contribution}</dd>
                  </div>
                  <div>
                    <dt className="data-label">Why it matters</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">{repo.value}</dd>
                  </div>
                </dl>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-control mt-4 inline-flex h-9 rounded-full px-3.5 text-xs font-medium"
                >
                  <GithubIcon className="text-sm" /> Original Repository
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
