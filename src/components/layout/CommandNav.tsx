import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToTarget } from '@/hooks/useSmoothScroll';
import { cn } from '@/lib/utils';

const ids = navItems.map((n) => n.target);
const primary = navItems.filter((n) => n.primary);
// Mobile menu mirrors the exact navbar order: the primary items followed by Contact.
const mobileItems = navItems.filter((n) => n.primary || n.id === 'contact');

interface CommandNavProps {
  onNavigate?: (target: string) => void;
}

export function CommandNav({ onNavigate }: CommandNavProps) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (target: string) => {
    setOpen(false);
    if (onNavigate) onNavigate(target);
    else scrollToTarget(target);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'py-3' : 'py-5')}>
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex w-[min(100%-1.5rem,68rem)] items-center justify-between gap-4 rounded-full bg-navy py-2 pl-3 pr-2.5 text-white transition-shadow duration-300',
            scrolled ? 'shadow-[0_18px_45px_-22px_rgba(15,28,48,0.6)]' : 'shadow-[0_10px_30px_-18px_rgba(15,28,48,0.5)]',
          )}
        >
          <button onClick={() => go('hero')} className="flex shrink-0 items-center gap-2.5" aria-label="Back to top">
            <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full border border-white/30 bg-white">
              <img
                src="/assets/rohit-profile.png"
                alt="Rohit N"
                width={32}
                height={32}
                loading="eager"
                decoding="async"
                className="h-full w-full rounded-full object-cover object-[50%_18%]"
              />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-white">ROHIT.N</span>
          </button>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {primary.map((item) => {
              const isActive = active === item.target;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.target)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-3 py-2 text-[0.82rem] font-medium transition-colors',
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => go('contact')}
              className="hidden rounded-full border border-white/20 px-4 py-2 text-[0.82rem] font-medium text-white transition-colors hover:bg-white/10 xl:inline-flex"
            >
              Contact
            </button>
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy/97 backdrop-blur-md lg:hidden"
          >
            <motion.ul
              className="flex min-h-full flex-col items-center justify-center gap-1 py-24"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.04 } } }}
            >
              {mobileItems.map((item) => (
                <motion.li key={item.id} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
                  <button
                    onClick={() => go(item.target)}
                    className={cn(
                      'font-display text-2xl font-semibold transition-colors',
                      active === item.target ? 'text-accent-soft' : 'text-slate-200 hover:text-white',
                    )}
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
