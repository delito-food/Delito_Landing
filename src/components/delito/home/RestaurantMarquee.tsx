"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURED_RESTAURANTS } from "@/lib/site";

function Bolt() {
  return (
    <svg className="mq-bolt" width="16" height="22" viewBox="0 0 12 16" aria-hidden="true">
      <path d="M7.4 0L.8 9h4.3l-1.4 7L11.2 6.4H6.8z" fill="#FFCC00" stroke="#0E3F18" strokeWidth=".8" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * A strip of restaurant names that drifts sideways. Pauses on hover and stands still for reduced-motion users.
 * The animation only starts once the strip is on screen and pauses when it leaves: Chrome keeps an animation
 * that starts off screen on the main thread, which makes the whole page scroll heavier.
 */
export default function RestaurantMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "running" | "paused">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setState(entry.isIntersecting ? "running" : (s) => (s === "idle" ? "idle" : "paused")), {
      rootMargin: "0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const names = FEATURED_RESTAURANTS;
  return (
    <div className="mq-block">
      <p className="note mq-note" id="mq-note">
        40+ restaurants in Hathras. Aapke favourites, ab Delito pe.
      </p>
      <div className="mq" ref={ref} data-state={state} aria-labelledby="mq-note">
        <div className="mq-track">
          <ul className="mq-list">
            {names.map((name) => (
              <li key={name}>
                {name}
                <Bolt />
              </li>
            ))}
          </ul>
          <ul className="mq-list" aria-hidden="true">
            {names.map((name) => (
              <li key={name}>
                {name}
                <Bolt />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
