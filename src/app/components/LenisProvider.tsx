"use client";

import { useEffect } from 'react';
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId: number | null = null;
let lastScrollTime = 0;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize Lenis
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });


    // Simple RAF loop for Lenis
    function raf(time: number) {
      if (lenis) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
    }

    requestAnimationFrame(raf);

    return () => {
      // Cleanup
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return <>{children}</>;
}

// Export function to scroll to element with centering
export function scrollToElement(elementId: string) {
  if (!lenis) return;

  const element = document.getElementById(elementId);
  if (!element) return;

  const elementRect = element.getBoundingClientRect();
  const elementTop = elementRect.top + window.scrollY;
  const viewportHeight = window.innerHeight;
  const elementHeight = elementRect.height;

  // Calculate position to center the element in viewport
  const offsetToCenter = elementHeight > viewportHeight
    ? 0
    : (viewportHeight - elementHeight) / 2;

  const targetScrollPosition = elementTop - offsetToCenter;

  lenis.scrollTo(Math.max(0, targetScrollPosition), {
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
}