import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Layers, Workflow, Image as ImageIcon } from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '@/data/projects';
import { ProjectGlyph } from '@/components/sections/projects/ProjectGlyph';
import { GithubIcon, KaggleIcon } from '@/components/icons/BrandIcons';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import projectImagesData from '@/data/project-images.json';
import { projectStar } from '@/data/project-star';
import { highlight } from '@/lib/highlight';
import type { Project } from '@/types';
import NotFoundPage from './NotFoundPage';

interface RepoImage { src: string; alt: string; kind: string }
const projectImages = projectImagesData as Record<string, RepoImage[]>;

function caption(img: RepoImage): string {
  if (img.alt && img.alt.trim().length > 2) return img.alt.trim();
  const base = (img.src.split('/').pop() || '').replace(/\.[^.]+$/, '').replace(/^\d+-/, '').replace(/[-_]+/g, ' ');
  return base.replace(/\b\w/g, (c) => c.toUpperCase());
}
const toGallery = (arr: RepoImage[]) => arr.map((i) => ({ src: i.src, alt: i.alt || caption(i), caption: caption(i) }));

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <NotFoundPage />;
  const { prev, next } = getAdjacentProjects(project.slug);

  const imgs = projectImages[project.slug] ?? [];
  const archImg = imgs.find((i) => i.kind === 'architecture') ?? imgs[0];
  const galleryImgs = imgs.filter((i) => i !== archImg);
  const star = projectStar[project.slug];

  return (
    <main id="main" className="route-fade pt-28">
      <article className="mx-auto w-full max-w-5xl px-5 pb-24 sm:px-8 lg:px-12">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>

        {/* Header — plain-language first */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="font-mono font-semibold text-accent">{String(project.id).padStart(2, '0')} / 15</span>
            <span className="h-3 w-px bg-edge" />
            <span className="rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent">{project.domain}</span>
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">{project.title}</h1>
          <p className="body-justify mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{project.summary}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-deep">
              <GithubIcon className="text-base" /> Source Code <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={project.kaggle} target="_blank" rel="noopener noreferrer"
              className="pill-control h-11 rounded-full px-5 text-sm font-medium">
              <KaggleIcon className="text-base" /> Kaggle Notebook
            </a>
          </div>
        </header>

        {/* Architecture */}
        <Reveal className="mt-12">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Layers className="h-5 w-5 text-accent" /> Architecture {archImg ? '' : 'Overview'}
          </h2>
          {archImg ? (
            <ImageGallery images={[{ src: archImg.src, alt: archImg.alt || 'Architecture diagram', caption: `Architecture — ${caption(archImg)} (from project README)` }]} masonry masonryCols="columns-1" />
          ) : (
            <div className="card relative h-56 overflow-hidden rounded-2xl bg-[#f4f7fb] sm:h-72">
              <ProjectGlyph scene={project.scene} />
              <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-wide text-muted shadow-sm">
                Architecture Overview — generated from documented system design
              </span>
            </div>
          )}
        </Reveal>

        {/* Metrics */}
        {project.metrics.length > 0 && (
          <Reveal className="mt-12">
            <h2 className="mb-4 font-display text-lg font-semibold text-ink">Verified Metrics &amp; Results</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="card rounded-xl p-5 text-center">
                  <div className="font-display text-2xl font-bold text-accent sm:text-3xl">{m.value}</div>
                  <div className="mt-1.5 text-xs leading-tight text-muted">{m.label}</div>
                  {m.note && <div className="mt-1 text-[0.62rem] text-dim">{m.note}</div>}
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {/* Case study — STAR (Situation / Task / Action / Results), mirroring the flagship project. */}
        {star && (
          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
            <StarBlock label="Situation / Business Problem" items={star.situation} />
            <StarBlock label="Task / Objective" items={star.task} />
            <StarBlock label="Action / Implementation" items={star.action} />
            <StarBlock label="Results & Impact" items={star.results} />
          </div>
        )}

        {/* Output & Visual Results */}
        {galleryImgs.length > 0 && (
          <Reveal className="mt-12">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
              <ImageIcon className="h-5 w-5 text-accent" /> Output &amp; Visual Results
            </h2>
            <p className="mb-5 max-w-3xl text-sm text-muted">
              Architecture, workflow and result visuals sourced directly from the project README.
            </p>
            <ImageGallery images={toGallery(galleryImgs)} masonry masonryCols="columns-2 sm:columns-3" />
          </Reveal>
        )}

        {/* Features + Tech */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full rounded-2xl p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <Workflow className="h-5 w-5 text-accent" /> Key Features
              </h2>
              <ul className="mt-5 space-y-3">
                {project.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card h-full rounded-2xl p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold text-ink">Technology Stack</h2>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <li key={t} className="rounded-md border border-edge bg-panel-2 px-2.5 py-1 text-xs text-ink-soft">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Prev / Next */}
        <nav className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Project navigation">
          {prev && <Adjacent project={prev} dir="prev" />}
          {next && <Adjacent project={next} dir="next" />}
        </nav>
      </article>
    </main>
  );
}

function StarBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <Reveal>
      <section>
        <div className="eyebrow mb-3 text-[0.95rem] font-bold">{label}</div>
        <ul className="space-y-2.5">
          {items.map((it, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-ink-soft">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent/70" />
              <span className="body-justify">{highlight(it)}</span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}

function Adjacent({ project, dir }: { project: Project; dir: 'prev' | 'next' }) {
  const isNext = dir === 'next';
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`card interactive flex items-center gap-4 rounded-2xl p-4 ${isNext ? 'sm:col-start-2 sm:flex-row-reverse sm:text-right' : ''}`}
    >
      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-edge bg-[#f4f7fb]">
        <ProjectGlyph scene={project.scene} />
      </div>
      <div>
        <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
          {!isNext && <ArrowLeft className="h-3 w-3" />} {isNext ? 'Next' : 'Previous'} {isNext && <ArrowRight className="h-3 w-3" />}
        </div>
        <div className="mt-1 font-display font-semibold text-ink">{project.shortTitle}</div>
      </div>
    </Link>
  );
}
