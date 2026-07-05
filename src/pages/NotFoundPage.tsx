import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main id="main" className="route-fade grid min-h-[100svh] place-items-center px-5">
      <div className="relative text-center">
        <div className="radial-spotlight pointer-events-none absolute inset-0 -z-10" />
        <div className="font-mono text-xs tracking-[0.4em] text-accent/70">SIGNAL LOST</div>
        <h1 className="mt-4 font-display text-[clamp(5rem,20vw,12rem)] font-bold leading-none text-ink">
          4<span className="text-accent text-glow">0</span>4
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-muted">
          This route drifted outside the known system. The node you're looking for isn't on the grid.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-6 text-sm font-medium text-accent transition-colors hover:bg-accent/25 hover:text-white"
          >
            <Home className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            to="/#projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-edge bg-white/[0.02] px-6 text-sm text-ink-soft transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Compass className="h-4 w-4" />
            Project Universe
          </Link>
        </div>
      </div>
    </main>
  );
}
