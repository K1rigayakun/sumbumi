'use client';

import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../lib/hooks';

export default function SmoothScroll({ children }) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    // Only enable Lenis on desktop for performance
    if (isMobile) return;

    let lenis;
    let rafId = null;

    async function initLenis() {
      const Lenis = (await import('lenis')).default;
      
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      function raf(time) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    }

    initLenis();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, [isMobile]);

  return <>{children}</>;
}
