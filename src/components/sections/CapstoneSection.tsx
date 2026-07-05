import { Trophy, Smartphone, ArrowUpRight, Cpu, Network, Layers } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { capstone } from '@/data/capstone';
import { highlight } from '@/lib/highlight';

function List({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div>
      <div className="eyebrow mb-3 text-[0.95rem] font-bold">{label}</div>
      <ul className="space-y-2.5">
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

/** The full final-year capstone project, rendered as the flagship lead inside the
 *  unified Projects section (no standalone section wrapper of its own). */
export function CapstoneFeature() {
  return (
    <div>
      {/* Flagship project header */}
      <Reveal className="mb-10">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-accent/50" />
          <span className="eyebrow">Flagship · Final-Year Capstone</span>
        </div>
        <h2 className="max-w-4xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-ink">
          {/* Mirrors capstone.title with a black/blue split (project name in blue). */}
          Final Year Capstone Project:{' '}
          <span className="text-accent">Autonomous Beehives (AI in Apiculture)</span>
          <span className="mt-2 block text-xl font-semibold text-ink-soft sm:text-2xl">{capstone.subtitle}</span>
        </h2>
        <p className="body-justify mt-4 max-w-2xl text-[clamp(1rem,0.9rem+0.4vw,1.15rem)] leading-relaxed text-muted">
          {capstone.intro}
        </p>
      </Reveal>

      {/* Grant badge */}
      <Reveal className="mb-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-amber/30 bg-amber-tint px-4 py-2">
          <Trophy className="h-4 w-4 text-amber" />
          <span className="text-sm font-medium text-amber-deep">{capstone.grant}</span>
        </div>
      </Reveal>

      {/* Deployment showcase — the two hero field shots between the grant badge and the metrics.
          Fixed-aspect grid (not masonry) keeps the authored order: team left, apiary right. */}
      <Reveal className="mb-8">
        <ImageGallery images={capstone.showcase} cols="grid-cols-1 sm:grid-cols-2" aspect="aspect-[5/4]" hideCaptions />
      </Reveal>

      {/* Headline metrics */}
      <Reveal className="mb-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {capstone.headlineMetrics.map((m) => (
            <div key={m.label} className="card rounded-xl p-5">
              <div className="font-display text-2xl font-bold text-accent sm:text-3xl">{m.value}</div>
              <div className="mt-1.5 text-xs leading-snug text-muted">{m.label}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* STAR */}
      <div className="mb-12 grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
        <Reveal><List label="Situation / Business Problem" items={capstone.situation} /></Reveal>
        <Reveal delay={0.05}><List label="Task / Objective" items={capstone.task} /></Reveal>
        <Reveal><List label="Action / Implementation" items={capstone.action} /></Reveal>
        <Reveal delay={0.05}><List label="Results & Impact" items={capstone.results} /></Reveal>
      </div>

      {/* Tech stack */}
      <Reveal className="mb-12">
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
          <Cpu className="h-5 w-5 text-accent" /> Tech Stack &amp; Tools
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {capstone.techStack.map((g) => (
            <div key={g.group} className="card rounded-xl p-5">
              <div className="data-label mb-3">{g.group}</div>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <li key={t} className="rounded-md border border-edge bg-panel-2 px-2.5 py-1 text-xs text-ink-soft">{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Architecture — placed between the tech stack and the hardware gallery. */}
      <Reveal className="mb-12">
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
          <Network className="h-5 w-5 text-accent" /> Solution Architecture
        </h3>
        <ImageGallery images={[capstone.architecture]} masonry masonryCols="columns-1" />
      </Reveal>

      {/* Hardware gallery */}
      <Reveal className="mb-12">
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
          <Layers className="h-5 w-5 text-accent" /> Hardware &amp; Sensor Engineering
        </h3>
        <ImageGallery images={capstone.hardware} masonry />
      </Reveal>

      {/* Field deployment gallery */}
      <Reveal className="mb-12">
        <h3 className="mb-4 font-display text-lg font-semibold text-ink">Field Deployment</h3>
        <ImageGallery images={capstone.field} masonry />
      </Reveal>

      {/* Mobile application */}
      <Reveal>
        <div className="card grid grid-cols-1 items-center gap-6 rounded-2xl p-6 sm:grid-cols-[auto_1fr] sm:p-8">
          <ImageGallery images={[capstone.mobile]} cols="grid-cols-1" aspect="aspect-[9/16]" className="w-40" />
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">Mobile Application</h3>
            <p className="body-justify mt-2 max-w-md text-base leading-relaxed text-muted">
              A Flutter mobile application provides real-time telemetry streaming, cloud dashboards and remote
              monitoring for distributed beehive deployments.
            </p>
            <a
              href={capstone.mobileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-deep"
            >
              <Smartphone className="h-4 w-4" />
              Explore Mobile Platform
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
