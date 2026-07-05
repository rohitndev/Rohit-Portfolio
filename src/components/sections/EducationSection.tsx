import { MapPin, CalendarRange, Award } from 'lucide-react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Reveal } from '@/components/ui/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { education, schooling } from '@/data/content';

// Front side only of the VIT student ID card (the back holds private data).
const EDUCATION_ID_CARD = '/assets/education/vit-student-id-front.png';

export function EducationSection() {
  return (
    <SectionShell
      id="education"
      index="02"
      eyebrow="Education"
      title={
        <>
          Academic <span className="text-accent">background.</span>
        </>
      }
      tone="tint"
    >
      <Reveal>
        <article className="card overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
              {/* VIT institution logo replaces the generic graduation-cap icon. */}
              <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-edge bg-white p-2">
                <img
                  src="/assets/targeted-changes/vit-logo.png"
                  alt="Vellore Institute of Technology (VIT) logo"
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{education.programme}</h3>
                <p className="mt-2 flex items-center gap-2 text-ink-soft">
                  <MapPin className="h-4 w-4 text-muted" />
                  {education.college}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4 border-t border-edge pt-5">
                  <div className="flex items-center gap-2.5">
                    <CalendarRange className="h-4 w-4 text-accent" />
                    <div>
                      <div className="data-label">Duration</div>
                      <div className="mt-0.5 text-sm font-medium text-ink">{education.year}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-accent" />
                    <div>
                      <div className="data-label">CGPA</div>
                      <div className="mt-0.5 font-display text-lg font-bold text-accent">{education.cgpa}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* VIT student ID card (front) — object-contain so the photo, name,
                registration number and card edges are never cropped or stretched. */}
            <div className="mx-auto w-full max-w-xs lg:w-64">
              <figure>
                <img
                  src={EDUCATION_ID_CARD}
                  alt="Rohit N — VIT student identity card (front)"
                  className="w-full rounded-xl border border-edge bg-white object-contain p-1.5 shadow-[var(--shadow-card-lg)] transition-transform duration-300 hover:-translate-y-[3px]"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="mt-2 text-center text-xs text-muted">VIT — Student Identity Card (front)</figcaption>
              </figure>
            </div>
          </div>
        </article>
      </Reveal>

      {/* School education — Class XII and Class X, same card language as the VIT
          entry, each with its State Board marksheet (opens in the lightbox). */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
        {schooling.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05}>
            <article className="card h-full overflow-hidden rounded-2xl">
              <div className="grid h-full grid-cols-1 gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-7 sm:p-7">
                <div className="flex flex-col gap-5 sm:h-full">
                  {/* School logo replaces the generic school icon (same plaque as the VIT logo). */}
                  <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-edge bg-white p-1.5">
                    <img
                      src={s.logo}
                      alt={`${s.school} logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-ink">{s.qualification}</h3>
                    <p className="mt-2 flex items-start gap-2 text-ink-soft">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-muted" />
                      <span>
                        {s.school}, {s.location}
                      </span>
                    </p>
                    <p className="mt-1.5 text-sm text-muted">{s.board}</p>
                  </div>
                  <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-edge pt-5">
                    <div className="flex items-center gap-2.5">
                      <CalendarRange className="h-4 w-4 text-accent" />
                      <div>
                        <div className="data-label">Duration</div>
                        <div className="mt-0.5 text-sm font-medium text-ink">{s.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-accent" />
                      <div>
                        <div className="data-label">Percentage</div>
                        <div className="mt-0.5 font-display text-lg font-bold text-accent">{s.percentage}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Marksheet — natural A4 aspect, click to view full-screen. */}
                <div className="mx-auto w-full max-w-44 sm:w-44">
                  <ImageGallery
                    images={[s.marksheet]}
                    masonry
                    masonryCols="columns-1"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
