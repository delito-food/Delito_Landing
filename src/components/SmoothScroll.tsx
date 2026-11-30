"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Eases mouse-wheel and trackpad scrolling so the scroll-linked animations glide instead of stepping.
 * Touch scrolling stays native, and Lenis turns itself off for people who ask for reduced motion.
 * Add data-lenis-prevent to any inner scroll area (modals, long lists) that should scroll on its own.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      wheelMultiplier: 1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
