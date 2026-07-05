import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/types';
import { ProjectGlyph } from './ProjectGlyph';
import { GithubIcon, KaggleIcon } from '@/components/icons/BrandIcons';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card interactive flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Project-relevant SVG preview */}
      <div className="relative h-36 overflow-hidden border-b border-edge bg-[#f4f7fb]">
        <ProjectGlyph scene={project.scene} />
        <span className="absolute right-3 top-3 rounded-full border border-edge bg-white/90 px-2.5 py-0.5 text-[0.58rem] font-medium uppercase tracking-wide text-muted backdrop-blur-sm">
          {project.domain.split('·')[0].trim()}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold leading-snug text-ink">
          <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
            {project.shortTitle}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.83rem] leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="rounded-md border border-edge bg-panel-2 px-2 py-0.5 text-[0.66rem] text-ink-soft">{t}</li>
          ))}
        </ul>

        {project.metrics[0] && (
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="font-display text-lg font-bold text-accent">{project.metrics[0].value}</span>
            <span className="text-[0.66rem] text-muted">{project.metrics[0].label}</span>
          </div>
        )}

        {/* Clearly visible, labelled actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-edge pt-4">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            aria-label={`${project.shortTitle} source code on GitHub`}
            className="pill-control rounded-full px-3 py-1.5 text-xs font-medium">
            <GithubIcon className="text-sm" /> Source Code
          </a>
          <a href={project.kaggle} target="_blank" rel="noopener noreferrer"
            aria-label={`${project.shortTitle} Kaggle notebook`}
            className="pill-control rounded-full px-3 py-1.5 text-xs font-medium">
            <KaggleIcon className="text-sm" /> Kaggle
          </a>
          <Link to={`/projects/${project.slug}`}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-deep">
            View Case Study <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
