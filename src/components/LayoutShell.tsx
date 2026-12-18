'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import PageTransition from '@/components/PageTransition';
import ScrollProgress from '@/components/ScrollProgress';

const FULLSCREEN_ROUTES = new Set(['/', '/lookbook']);

export default function LayoutShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFullscreen = FULLSCREEN_ROUTES.has(pathname);

  if (isFullscreen) {
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgress />
      <SmoothScroll>
        <Navigation />
        <PageTransition>
          <main className="min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
      </SmoothScroll>
    </>
  );
}
