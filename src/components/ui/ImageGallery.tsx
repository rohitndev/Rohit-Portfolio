import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand, ArrowUpRight } from 'lucide-react';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/lib/utils';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  /** Optional badge image centred above the thumbnail (e.g. certification badges). */
  badge?: string;
  /** Optional title shown under the thumbnail in place of the muted caption
      (e.g. certificate name). The `caption` is still used in the lightbox. */
  infoTitle?: string;
  /** Optional subtitle shown under `infoTitle` (e.g. certificate track). */
  infoSubtitle?: string;
  /** Optional action button rendered under the caption (e.g. "Verify Credential"). */
  action?: { label: string; href: string };
}

interface ImageGalleryProps {
  images: readonly GalleryImage[];
  className?: string;
  /** Tailwind grid columns classes. */
  cols?: string;
  /** Aspect treatment for thumbnails. */
  aspect?: string;
  /** Thumbnail object-fit — 'contain' avoids cropping (e.g. document screenshots). */
  fit?: 'cover' | 'contain';
  /** Masonry layout: each thumbnail keeps its true aspect ratio (no fixed frame,
      no crop) and flows into balanced columns. Use for mixed-size photo galleries. */
  masonry?: boolean;
  /** Tailwind column-count classes used in masonry mode. */
  masonryCols?: string;
  /** Hide the caption text under each thumbnail (the lightbox caption still shows). */
  hideCaptions?: boolean;
}

/** Accessible image gallery with a full-screen lightbox (Escape, arrows, focus return). */
export function ImageGallery({
  images,
  className,
  cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  aspect = 'aspect-[4/3]',
  fit = 'cover',
  masonry = false,
  masonryCols = 'columns-2 sm:columns-3 lg:columns-4',
  hideCaptions = false,
}: ImageGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const openAt = (i: number) => {
    lastFocused.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocused.current?.focus?.();
  }, []);

  return (
    <>
      {masonry ? (
        <MasonryGallery images={images} masonryCols={masonryCols} className={className} onOpen={openAt} hideCaptions={hideCaptions} />
      ) : (
        <ul className={cn('grid gap-4', cols, className)}>
          {images.map((img, i) => (
            <li key={img.src}>
              <Thumb img={img} onOpen={() => openAt(i)} aspect={aspect} fit={fit} hideCaption={hideCaptions} />
            </li>
          ))}
        </ul>
      )}

      <Lightbox images={images} index={open} onClose={close} onNavigate={(i) => setOpen(i)} />
    </>
  );
}

/** Tailwind default breakpoints (px) used to resolve `columns-N` responsive prefixes. */
const BREAKPOINTS: Record<string, number> = { base: 0, sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };

/** Parse a Tailwind masonry-columns class (e.g. "columns-2 sm:columns-3 lg:columns-4")
 *  into sorted [minWidth, columnCount] pairs. */
function parseMasonryCols(masonryCols: string): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (const tok of masonryCols.split(/\s+/)) {
    const m = tok.match(/^(?:(sm|md|lg|xl|2xl):)?columns-(\d+)$/);
    if (m) out.push([BREAKPOINTS[m[1] ?? 'base'], parseInt(m[2], 10)]);
  }
  if (!out.length) out.push([0, 1]);
  return out.sort((a, b) => a[0] - b[0]);
}

function columnsForWidth(masonryCols: string, width: number): number {
  let n = 1;
  for (const [minW, c] of parseMasonryCols(masonryCols)) if (width >= minW) n = c;
  return Math.max(1, n);
}

function maxMasonryCols(masonryCols: string): number {
  return Math.max(1, ...parseMasonryCols(masonryCols).map(([, c]) => c));
}

/** Masonry: every image renders at its natural aspect ratio (never cropped) and flows
 *  into flex columns by shortest-column packing using each image's intrinsic aspect.
 *  Unlike CSS multi-column it leaves no vertical voids; unlike round-robin it evens out
 *  column heights; and because unknown images default to a square it can never pile one
 *  column full while lazy images are still loading. */
function MasonryGallery({
  images,
  masonryCols,
  className,
  onOpen,
  hideCaptions = false,
}: {
  images: readonly GalleryImage[];
  masonryCols: string;
  className?: string;
  onOpen: (i: number) => void;
  hideCaptions?: boolean;
}) {
  const [columns, setColumns] = useState(() =>
    typeof window === 'undefined' ? maxMasonryCols(masonryCols) : columnsForWidth(masonryCols, window.innerWidth),
  );
  // Intrinsic aspect ratios (width / height) keyed by src, captured as each image loads.
  const [ratios, setRatios] = useState<Record<string, number>>({});

  // Responsive column count, tracking the viewport like Tailwind's `columns-*` prefixes.
  useEffect(() => {
    const compute = () => setColumns(columnsForWidth(masonryCols, window.innerWidth));
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [masonryCols]);

  const recordRatio = useCallback((src: string, ratio: number) => {
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    setRatios((m) => (m[src] === ratio ? m : { ...m, [src]: ratio }));
  }, []);

  // Estimated height for a unit column width (1 / aspect); unknown images count as a
  // square. Assign tallest-first to the currently shortest column (LPT scheduling) so a
  // tall outlier can't leave a void beneath the other columns; then restore natural
  // reading order within each column. Balances column heights without cropping anything.
  const estHeight = images.map((img) => 1 / (ratios[img.src] ?? 1));
  const order = images.map((_, i) => i).sort((a, b) => estHeight[b] - estHeight[a]);
  const buckets: number[][] = Array.from({ length: columns }, () => []);
  const colHeights = new Array(columns).fill(0);
  for (const i of order) {
    let target = 0;
    for (let c = 1; c < columns; c++) if (colHeights[c] < colHeights[target]) target = c;
    buckets[target].push(i);
    colHeights[target] += estHeight[i];
  }
  buckets.forEach((bucket) => bucket.sort((a, b) => a - b));

  return (
    <div className={cn('flex items-start gap-4', className)}>
      {buckets.map((idxs, c) => (
        <div key={c} className="flex min-w-0 flex-1 flex-col gap-4">
          {idxs.map((i) => (
            <div key={images[i].src}>
              <Thumb img={images[i]} onOpen={() => onOpen(i)} masonry onRatio={(r) => recordRatio(images[i].src, r)} hideCaption={hideCaptions} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** A single gallery thumbnail. In `masonry` mode the image renders at its natural
 *  aspect ratio (no fixed frame); otherwise it fills a fixed aspect box. */
function Thumb({
  img,
  onOpen,
  aspect,
  fit = 'cover',
  masonry = false,
  onRatio,
  hideCaption = false,
}: {
  img: GalleryImage;
  onOpen: () => void;
  aspect?: string;
  fit?: 'cover' | 'contain';
  masonry?: boolean;
  /** Masonry only — reports the image's intrinsic width/height once known. */
  onRatio?: (ratio: number) => void;
  hideCaption?: boolean;
}) {
  return (
    <figure className="group">
      {img.badge && (
        <img
          src={img.badge}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="mx-auto mb-3 h-20 w-auto max-w-[62%] object-contain transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      )}
      <button
        type="button"
        onClick={onOpen}
        className="interactive relative block w-full overflow-hidden rounded-xl border border-edge bg-white"
        aria-label={`Expand image: ${img.caption}`}
      >
        {masonry ? (
          // Natural aspect ratio — the thumbnail is exactly the image's shape.
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            decoding="async"
            ref={(node) => {
              if (node?.complete && node.naturalWidth) onRatio?.(node.naturalWidth / node.naturalHeight);
            }}
            onLoad={(e) => onRatio?.(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <span className={cn('block w-full overflow-hidden', aspect)}>
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className={cn(
                'h-full w-full transition-transform duration-500 group-hover:scale-[1.04]',
                fit === 'contain' ? 'object-contain' : 'object-cover',
              )}
            />
          </span>
        )}
        <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-lg border border-edge bg-white/90 text-icon opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>
      {!hideCaption &&
        (img.infoTitle ? (
          <figcaption className="mt-3 text-center">
            <span className="block text-sm font-semibold text-ink">{img.infoTitle}</span>
            {img.infoSubtitle && <span className="mt-0.5 block text-sm text-muted">{img.infoSubtitle}</span>}
          </figcaption>
        ) : (
          <figcaption className="mt-2 px-0.5 text-center text-xs leading-snug text-muted">{img.caption}</figcaption>
        ))}
      {img.action && (
        <div className="mt-3 text-center">
          <a
            href={img.action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-control inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
          >
            {img.action.label}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </figure>
  );
}

function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: readonly GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const isOpen = index !== null;
  const touchX = useRef<number | null>(null);
  useScrollLock(isOpen);

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);
  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, next, prev]);

  if (typeof document === 'undefined') return null;
  const current = index !== null ? images[index] : null;

  return createPortal(
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-[#0b1220]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={onClose}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (dx < -50) next();
            else if (dx > 50) prev();
            touchX.current = null;
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="absolute right-4 top-4 z-[2] grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous image"
                className="absolute left-3 top-1/2 z-[2] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 sm:left-6">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next image"
                className="absolute right-3 top-1/2 z-[2] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 sm:right-6">
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.figure
            key={current.src}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Clean white frame that hugs the image (ID-card style): the image fits
                inside with object-contain, never stretched, cropped or oversized,
                and portrait phone photos sit neatly inside controlled max bounds. */}
            <div className="w-fit max-w-full overflow-hidden rounded-xl border border-white/20 bg-white p-2 shadow-2xl">
              <img
                src={current.src}
                alt={current.alt}
                className="mx-auto block max-h-[74vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
            <figcaption className="mt-4 max-w-2xl text-center text-sm text-white/80">
              {current.caption}
              {images.length > 1 && <span className="ml-2 text-white/40">{(index ?? 0) + 1} / {images.length}</span>}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
