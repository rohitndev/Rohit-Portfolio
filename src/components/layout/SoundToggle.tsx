import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '@/hooks/useSound';
import { cn } from '@/lib/utils';

export function SoundToggle({ className }: { className?: string }) {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute interface sounds' : 'Enable interface sounds'}
      title={enabled ? 'Sound on' : 'Sound off'}
      className={cn(
        'grid h-10 w-10 place-items-center rounded-full border transition-colors',
        enabled
          ? 'border-accent/50 bg-accent/10 text-accent'
          : 'border-white/15 bg-white/[0.05] text-icon hover:border-accent/40 hover:text-accent',
        className,
      )}
    >
      {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      {enabled && (
        <span className="pointer-events-none absolute h-10 w-10 animate-ping rounded-full border border-accent/30" />
      )}
    </button>
  );
}
