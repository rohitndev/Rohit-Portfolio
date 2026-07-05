import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Credential } from '@/types';
import { CertImage } from './CertImage';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useSound } from '@/hooks/useSound';

interface Props {
  credentials: Credential[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function CredentialModal({ credentials, index, onClose, onNavigate }: Props) {
  const open = index !== null;
  const [zoom, setZoom] = useState(1);
  const touchStart = useRef<number | null>(null);
  const { play } = useSound();
  useScrollLock(open);

  const current = open ? credentials[index] : null;

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % credentials.length);
    setZoom(1);
    play('tap');
  }, [index, credentials.length, onNavigate, play]);

  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + credentials.length) % credentials.length);
    setZoom(1);
    play('tap');
  }, [index, credentials.length, onNavigate, play]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.25));
      if (e.key === '-') setZoom((z) => Math.max(1, z - 0.25));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, next, prev]);

  useEffect(() => {
    if (open) setZoom(1);
  }, [open]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-void/90 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} certificate`}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 14 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStart.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStart.current;
              if (dx < -50) next();
              else if (dx > 50) prev();
              touchStart.current = null;
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-edge/60 px-5 py-3">
              <div className="min-w-0">
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-accent">
                  {current.provider}
                </div>
                <h3 className="truncate text-sm font-semibold text-ink">{current.title}</h3>
              </div>
              <div className="flex items-center gap-1">
                <ModalIcon label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.25))}>
                  <ZoomOut className="h-4 w-4" />
                </ModalIcon>
                <ModalIcon label="Reset zoom" onClick={() => setZoom(1)}>
                  <RotateCcw className="h-4 w-4" />
                </ModalIcon>
                <ModalIcon label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.25))}>
                  <ZoomIn className="h-4 w-4" />
                </ModalIcon>
                <ModalIcon label="Close" onClick={onClose}>
                  <X className="h-4 w-4" />
                </ModalIcon>
              </div>
            </div>

            {/* Image stage */}
            <div className="relative aspect-[16/10] overflow-auto bg-void">
              <div
                className="h-full w-full origin-center transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              >
                <CertImage credential={current} className="object-contain" />
              </div>

              {/* Nav arrows */}
              <button
                onClick={prev}
                aria-label="Previous credential"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-edge bg-page/70 text-ink-soft hover:border-accent/50 hover:text-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next credential"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-edge bg-page/70 text-ink-soft hover:border-accent/50 hover:text-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Footer dots */}
            <div className="flex items-center justify-center gap-2 py-3">
              {credentials.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onNavigate(i);
                    setZoom(1);
                  }}
                  aria-label={`View ${c.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-accent' : 'w-1.5 bg-edge'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ModalIcon({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="icon-control h-9 w-9 rounded-lg"
    >
      {children}
    </button>
  );
}
