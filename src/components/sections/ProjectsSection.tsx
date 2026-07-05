import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from './projects/ProjectCards';
import { CapstoneFeature } from './CapstoneSection';
import { projects } from '@/data/projects';

export function ProjectsSection() {
  return (
    <section id="projects" aria-label="Projects" className="relative scroll-mt-28 py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* The Projects section opens with the flagship final-year project. */}
        <CapstoneFeature />

        {/* The engineering projects follow, under the "End-to-End Intelligent Systems" heading. */}
        <div className="mt-16 border-t border-edge pt-12">
          <Reveal className="mb-12 lg:mb-14">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent/50" />
              <span className="eyebrow">Projects</span>
            </div>
            <h2 className="max-w-4xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-ink">
              End-to-End <span className="text-accent">Intelligent Systems</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.05}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
