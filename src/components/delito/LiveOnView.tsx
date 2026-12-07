"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Marks its box with data-live once the element matching `watch` (or the box itself) is mostly on screen.
 * The partner page's vendor-app demo plays its timed animation from that moment, on phones and in
 * browsers without CSS scroll timelines. Where scroll timelines run, the CSS ignores data-live and
 * ties the same animation to the scroll position instead.
 */
export default function LiveOnView({ className, watch, children }: { className?: string; watch?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const target = (watch && box.querySelector(watch)) || box;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [watch]);

  return (
    <div ref={ref} className={className} data-live={live ? "" : undefined}>
      {children}
    </div>
  );
}
