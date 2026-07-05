import { Newspaper, ArrowUpRight } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { media } from '@/data/content';
import { highlight } from '@/lib/highlight';

// Targeted media visuals (object-contain so the article title / portrait is never cropped).
const COVERAGE_MAIN = {
  src: '/assets/targeted-changes/new-indian-express-coverage.png',
  alt: 'The New Indian Express coverage — “Smart hives, sweet success: 23-year-old engineer transforms the future of beekeeping in Vellore”',
  caption: 'The New Indian Express — “Smart hives, sweet success”',
};

// The Better India Instagram coverage — sits to the right of the New Indian Express
// screenshot as a balanced two-column row.
const COVERAGE_BETTER_INDIA = {
  src: '/assets/media/thebetterindia-instagram-post.png',
  alt: 'The Better India — Instagram coverage: “23-YO Engineer Solar-Powered IOT Beehives Are Transforming Beekeeping For Farmers”',
  caption: 'The Better India — Instagram coverage',
};

const coverageImages = [COVERAGE_MAIN, COVERAGE_BETTER_INDIA];
export function MediaSection() {
  return (
    <SectionShell
      id="media"
      index="12"
      eyebrow="Media Recognition & Public Impact"
      title={
        <>
          National media &amp; <span className="text-accent">public impact</span>.
        </>
      }
      tone="tint"
    >
      <div className="space-y-10">
        {/* New Indian Express (left) + The Better India (right) — balanced two-column row,
            stacked on mobile. Both framed identically with object-contain in equal-height
            boxes so neither is cropped, stretched or distorted. */}
        <Reveal>
          <ImageGallery
            images={coverageImages}
            cols="grid-cols-1 lg:grid-cols-2"
            aspect="aspect-[16/10]"
            fit="contain"
            className="mx-auto w-full max-w-5xl"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <div className="space-y-4">
              {media.body.map((p, i) => (
                <p key={i} className="body-justify text-base leading-relaxed text-ink-soft">{highlight(p)}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-7">
              <ImageGallery images={[media.pmoImage]} cols="grid-cols-1" aspect="aspect-[1134/241]" />
            </div>
          </Reveal>
        </div>

        <div>
          <div className="data-label mb-4">Coverage &amp; Recognition</div>
          <ul className="space-y-3">
            {media.items.map((item, i) => (
              <Reveal key={item.url} delay={(i % 3) * 0.04}>
                <li>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card interactive flex items-start gap-4 rounded-xl p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-tint text-accent">
                      <Newspaper className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold uppercase tracking-wide text-accent">{item.source}</div>
                      <div className="mt-0.5 text-sm leading-snug text-ink-soft">{item.title}</div>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted" />
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </SectionShell>
  );
}
