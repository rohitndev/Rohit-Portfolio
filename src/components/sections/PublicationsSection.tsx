import { FileText, ExternalLink, BadgeCheck } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { publication } from '@/data/content';

// Full research-paper PDF (verified: title metadata "Explainable Artificial
// Intelligence Based Early Stage Detection of Liver Cancer"). Clicking the paper
// preview image opens this PDF in a new tab. Set to null if the file is removed —
// the preview then renders without a link instead of a broken one.
const RESEARCH_PAPER_PDF: string | null = '/assets/documents/Rohit_N_Explainable_AI_Liver_Cancer_Research_Paper.pdf';

export function PublicationsSection() {
  return (
    <SectionShell
      id="publications"
      index="09"
      eyebrow="Publications"
      title={
        <>
          Peer-reviewed <span className="text-accent">research.</span>
        </>
      }
      tone="tint"
    >
      <Reveal>
        <article className="card overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
                <FileText className="h-3.5 w-3.5" /> Research Paper
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                {publication.title}
              </h3>
              <p className="mt-3 text-sm font-medium text-ink-soft">{publication.authors}</p>

              <div className="mt-5">
                <div className="data-label mb-2">Abstract</div>
                <p className="body-justify max-w-2xl text-base leading-relaxed text-muted">{publication.abstract}</p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={publication.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-deep"
                >
                  <ExternalLink className="h-4 w-4" /> View DOI
                </a>
                <a
                  href={publication.certificateImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-control h-11 rounded-full px-5 text-sm font-medium"
                >
                  <BadgeCheck className="h-4 w-4" /> Publication Certificate
                </a>
              </div>
              <p className="mt-4 break-all font-mono text-xs text-muted">{publication.doi}</p>
            </div>

            <div className="border-t border-edge p-6 sm:p-8 lg:max-w-xs lg:border-l lg:border-t-0">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                {/* Research paper preview — the image itself opens the full PDF in a new tab. */}
                <figure className="group">
                  {RESEARCH_PAPER_PDF ? (
                    <a
                      href={RESEARCH_PAPER_PDF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive block w-full overflow-hidden rounded-xl border border-edge bg-white"
                      aria-label="Open the full research paper PDF in a new tab"
                    >
                      <span className="block aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={publication.paperImage.src}
                          alt={publication.paperImage.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </span>
                    </a>
                  ) : (
                    <span className="block w-full overflow-hidden rounded-xl border border-edge bg-white">
                      <span className="block aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={publication.paperImage.src}
                          alt={publication.paperImage.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </span>
                    </span>
                  )}
                  <figcaption className="mt-2 px-0.5 text-center text-xs leading-snug text-muted">
                    {publication.paperImage.caption}
                  </figcaption>
                </figure>
                {/* Publication certificate — full-screen lightbox preview (unchanged). */}
                <ImageGallery images={[publication.certificateImage]} cols="grid-cols-1" aspect="aspect-[3/4]" />
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </SectionShell>
  );
}
