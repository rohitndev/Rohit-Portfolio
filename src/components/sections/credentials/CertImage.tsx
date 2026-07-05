import { useState } from 'react';
import { Award } from 'lucide-react';
import type { Credential } from '@/types';
import { ACCENT_HEX } from '@/lib/accents';
import { cn } from '@/lib/utils';

/** Renders the certificate image, gracefully falling back to a branded panel. */
export function CertImage({ credential, className }: { credential: Credential; className?: string }) {
  const [error, setError] = useState(false);
  if (error) {
    return <CertPlaceholder credential={credential} className={className} />;
  }
  return (
    <img
      src={credential.image}
      alt={`${credential.title} certificate`}
      loading="lazy"
      onError={() => setError(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}

export function CertPlaceholder({ credential, className }: { credential: Credential; className?: string }) {
  const hex = ACCENT_HEX[credential.accent];
  return (
    <div
      className={cn('relative grid h-full w-full place-items-center overflow-hidden', className)}
      style={{ background: `radial-gradient(80% 70% at 50% 30%, ${hex}22, #07090d 75%)` }}
    >
      <div className="bg-grid-fine absolute inset-0 opacity-20" />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <span
          className="grid h-14 w-14 place-items-center rounded-2xl border"
          style={{ borderColor: `${hex}66`, background: `${hex}1a` }}
        >
          <Award className="h-6 w-6" style={{ color: hex }} />
        </span>
        <div className="font-mono text-[0.62rem] uppercase tracking-[0.25em]" style={{ color: hex }}>
          {credential.provider}
        </div>
        <div className="max-w-[16rem] text-sm font-semibold text-ink-soft">{credential.title}</div>
        <div className="font-mono text-[0.6rem] tracking-wider text-dim">CERTIFICATE IMAGE PENDING</div>
      </div>
    </div>
  );
}
