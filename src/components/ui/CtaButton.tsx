import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSound } from '@/hooks/useSound';

type Variant = 'primary' | 'ghost' | 'amber' | 'subtle';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-white border-transparent hover:bg-accent-deep shadow-sm',
  amber: 'bg-amber text-white border-transparent hover:bg-amber-deep shadow-sm',
  ghost: 'bg-white text-ink-soft border-edge hover:border-accent/60 hover:text-accent shadow-sm',
  subtle: 'bg-transparent text-muted border-transparent hover:text-accent',
};

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-sm gap-2.5',
};

const baseClass =
  'group relative inline-flex items-center justify-center rounded-full border font-medium tracking-wide transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type LinkBtn = CommonProps & Omit<LinkProps, keyof CommonProps | 'to'> & { to: string; href?: undefined };
type AnchorBtn = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    external?: boolean;
    to?: undefined;
  };
type NativeBtn = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
    to?: undefined;
  };

export function CtaButton(props: LinkBtn | AnchorBtn | NativeBtn) {
  const { play } = useSound();
  const { variant = 'primary', size = 'md', className } = props;
  const classes = cn(baseClass, VARIANTS[variant], SIZES[size], className);

  // Internal router link
  if ('to' in props && props.to !== undefined) {
    const { to, variant: _v, size: _s, className: _c, children, onMouseEnter, onClick, ...rest } =
      props as LinkBtn;
    return (
      <Link
        to={to}
        className={classes}
        onMouseEnter={(e) => {
          play('hover');
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          play('tap');
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  // External / mailto anchor
  if ('href' in props && props.href !== undefined) {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      className: _c,
      children,
      onMouseEnter,
      onClick,
      ...rest
    } = props as AnchorBtn;
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onMouseEnter={(e) => {
          play('hover');
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          play('tap');
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children, onMouseEnter, onClick, ...rest } =
    props as NativeBtn;
  return (
    <button
      className={classes}
      onMouseEnter={(e) => {
        play('hover');
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        play('tap');
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
