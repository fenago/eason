import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { Blobs } from '../components/ui';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
