"use client";

import { useCallback, useRef } from "react";

export interface RippleConfig {
  color?: string;
  duration?: number;
}

export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

export function useRippleEffect<T extends HTMLElement = HTMLButtonElement>(config: RippleConfig = {}) {
  const { color = "rgba(0, 0, 0, 0.3)", duration = 600 } = config;
  const rippleRef = useRef<T>(null);

  const createRipple = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const element = rippleRef.current;
    if (!element) return;

    // Get button dimensions and position
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const radius = size / 2;

    // Calculate center position relative to button
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Create ripple element
    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = color;
    ripple.style.transform = "scale(0)";
    ripple.style.animation = `ripple-${Date.now()} ${duration}ms ease-out`;
    ripple.style.left = `${centerX - radius}px`;
    ripple.style.top = `${centerY - radius}px`;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.pointerEvents = "none";
    ripple.style.zIndex = "0";

    // Create keyframes for this specific ripple
    const animationName = `ripple-${Date.now()}`;
    const keyframes = `
      @keyframes ${animationName} {
        0% {
          transform: scale(0);
          opacity: 0.8;
        }
        70% {
          transform: scale(1);
          opacity: 0.3;
        }
        100% {
          transform: scale(1.2);
          opacity: 0;
        }
      }
    `;

    // Inject keyframes
    const style = document.createElement("style");
    style.textContent = keyframes;
    document.head.appendChild(style);

    // Ensure the button has relative positioning for absolute ripple
    const computedStyle = window.getComputedStyle(element);
    if (computedStyle.position === "static") {
      element.style.position = "relative";
    }

    // Ensure overflow is hidden
    element.style.overflow = "hidden";

    // Add ripple to button
    element.appendChild(ripple);

    // Clean up after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    }, duration);
  }, [color, duration]);

  return {
    rippleRef,
    createRipple,
  };
}