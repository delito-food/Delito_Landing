"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

/*
 * Writes a line in word by word: each word comes out of a blur as the heading scrolls into view.
 * The text is fully readable without JavaScript and for reduced-motion users.
 */
export default function BlurText({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"static" | "idle" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          io.disconnect();
        } else {
          setState((s) => (s === "static" ? "idle" : s));
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`${className ?? ""} bt`} data-state={state} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="bw" style={{ animationDelay: `${i * 90}ms` }}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
