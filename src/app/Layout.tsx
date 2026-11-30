import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { Blobs } from '../components/ui';
import { useScrollReveal } from '../components/motion/useScrollReveal';
import { useSpotlight } from '../components/motion/useSpotlight';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  // Microinteractions (after hydration only; prerendered HTML is unchanged). Declared after the scroll reset
  // so reveals measure the page from its top.
  useScrollReveal(pathname);
  useSpotlight();
  return (
    <div className="page">
      <Blobs />
      <Nav />
      <main id="main" tabIndex={-1} className="main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
