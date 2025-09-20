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


    // More efficient RAF that pauses when idle for longer periods
    function raf(time: number) {
      if (lenis) {
        lenis.raf(time);

        // Only pause RAF if no scroll activity for 5 seconds (instead of immediate)
        // This keeps scrolling smooth while still saving CPU during long idle periods
        if (time - lastScrollTime > 5000) {
          rafId = null;
          return;
        }

        rafId = requestAnimationFrame(raf);
      }
    }

    // Update last scroll time and ensure RAF is running
    function updateScrollActivity() {
      lastScrollTime = performance.now();
      if (!rafId) {
        rafId = requestAnimationFrame(raf);
      }
    }

    // Listen for any scroll-related activity
    window.addEventListener('wheel', updateScrollActivity, { passive: true });
    window.addEventListener('touchstart', updateScrollActivity, { passive: true });
    window.addEventListener('touchmove', updateScrollActivity, { passive: true });
    window.addEventListener('keydown', (e) => {
      // Arrow keys, page up/down, space, home, end
      if ([32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
        updateScrollActivity();
      }
    });

    // Start RAF immediately
    lastScrollTime = performance.now();
    rafId = requestAnimationFrame(raf);

    return () => {
      // Cleanup
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('wheel', updateScrollActivity);
      window.removeEventListener('touchstart', updateScrollActivity);
      window.removeEventListener('touchmove', updateScrollActivity);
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