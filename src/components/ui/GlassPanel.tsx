import { createElement } from 'react';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  bracketed?: boolean;
  soft?: boolean;
}

export function GlassPanel({
  children,
  className,
  as = 'div',
  bracketed = false,
  soft = false,
}: GlassPanelProps) {
  return createElement(
    as,
    {
      className: cn(
        soft ? 'glass-soft' : 'glass',
        'rounded-2xl',
        bracketed && 'bracketed',
        className,
      ),
    },
    children,
  );
}
