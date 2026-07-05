import { motion } from 'framer-motion';
import { site } from '@/data/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HeroSection() {
  const reduced = useReducedMotion();
  const entrance = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="hero" aria-label="Introduction" className="relative overflow-hidden pb-0 pt-28 sm:pt-28 lg:pb-0 lg:pt-28">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12">
        {/* Identity — leads on mobile (ABOUT ME first) and sits left on desktop. */}
        <div>
          {/* "ABOUT ME" eyebrow leads the identity block so it stays with the content
              while the whole block centers vertically against the portrait. */}
          <motion.div {...entrance(0)} className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-accent/50" />
            <span className="eyebrow">About Me</span>
          </motion.div>
          <motion.div {...entrance(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-edge bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            <span className="font-mono text-[0.66rem] font-medium tracking-[0.12em] text-muted">
              OPEN TO HIGH-IMPACT AI &amp; DATA ROLES
            </span>
          </motion.div>

          <motion.h1 {...entrance(0.05)} className="display-hero text-[clamp(2.8rem,8vw,5.5rem)] text-ink">
            ROHIT<span className="text-accent">.N</span>
          </motion.h1>

          {/* Role pills removed. The grid's items-center keeps vertical spacing balanced. */}
        </div>

        {/* Portrait — clean, professional, no 3D decoration */}
        <motion.div
          {...(reduced ? {} : { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] } })}
        >
          <div className="relative mx-auto w-[min(70vw,20rem)] lg:w-[24rem]">
            {/* Decorative open-corner square / tilted frame removed — portrait shown cleanly. */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-edge bg-white p-2 shadow-[var(--shadow-card-lg)]">
              <img
                src={site.portraitSrc}
                alt={`${site.name} — ${site.professionalTitle}`}
                loading="eager"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
