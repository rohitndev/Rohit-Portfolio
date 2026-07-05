import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import { BackgroundCanvas } from '@/components/layout/BackgroundCanvas';
import { CommandNav } from '@/components/layout/CommandNav';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Footer } from '@/components/layout/Footer';
import { useSmoothScroll, scrollToTarget, scrollToHashWhenStable, getLenis } from '@/hooks/useSmoothScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';

const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
        <span className="font-mono text-xs tracking-[0.3em] text-muted">LOADING MODULE…</span>
      </div>
    </div>
  );
}

/** Handles hash scrolling after route/content changes. */
function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      // Keep correcting the scroll as late-loading images reflow the page, so
      // deep targets (e.g. #projects) don't land short on an earlier section.
      return scrollToHashWhenStable(location.hash.slice(1));
    }
    if (location.pathname === '/') {
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true });
    }
  }, [location]);
  return null;
}

function Shell() {
  const location = useLocation();
  const navigate = useNavigate();
  useSmoothScroll();
  useReducedMotion();

  const onNavigate = (target: string) => {
    if (location.pathname === '/') scrollToTarget(target);
    else navigate(`/#${target}`);
  };

  return (
    <>
      <BackgroundCanvas />
      <ScrollProgress />
      <CommandNav onNavigate={onNavigate} />
      <ScrollManager />
      <ErrorBoundary>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
