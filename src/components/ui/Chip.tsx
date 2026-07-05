import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Chip({
  children,
  className,
  active = false,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.68rem] tracking-wide transition-colors',
        active
          ? 'border-accent/50 bg-accent/10 text-accent'
          : 'border-edge/80 bg-white/[0.02] text-muted hover:border-accent/30 hover:text-ink-soft',
        className,
      )}
    >
      {children}
    </span>
  );
}
