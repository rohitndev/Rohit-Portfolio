import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

/** Catches unexpected render errors so the page degrades gracefully. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Surfaced for diagnostics; the UI below keeps the page usable.
    console.error('Unexpected UI error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid min-h-[100svh] place-items-center px-5 text-center">
          <div>
            <div className="font-mono text-xs tracking-[0.4em] text-accent/70">SYSTEM RECOVERED</div>
            <h1 className="mt-4 font-display text-4xl font-bold text-ink">Something glitched.</h1>
            <p className="mx-auto mt-3 max-w-md text-muted">
              An unexpected error interrupted the interface. Reload to re-initialise the systems.
            </p>
            <button
              onClick={() => window.location.assign('/')}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-6 text-sm font-medium text-accent hover:bg-accent/25 hover:text-white"
            >
              Reload Portfolio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
