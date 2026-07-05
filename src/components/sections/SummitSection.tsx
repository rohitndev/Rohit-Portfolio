import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { summit } from '@/data/content';
import { highlight } from '@/lib/highlight';

export function SummitSection() {
  return (
    <SectionShell
      id="summit"
      index="11"
      eyebrow="AI Impact Summit 2026"
      title={
        <>
          Student Innovator at a <span className="text-accent">national AI platform</span>.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <Reveal>
          <ul className="space-y-4 text-left">
            {summit.body.map((p, i) => (
              <li key={i} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent/70" />
                <span className="body-justify">{highlight(p)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.05}>
          <ImageGallery images={summit.gallery} masonry masonryCols="columns-2 sm:columns-3" />
        </Reveal>
      </div>
    </SectionShell>
  );
}
