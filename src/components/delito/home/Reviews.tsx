"use client";

import { useRef } from "react";

export type Review = {
  quote: string;
  name: string;
  area: string;
  source: "Play Store" | "Instagram" | "Google";
  stars?: 1 | 2 | 3 | 4 | 5;
};

/*
 * Add real customer reviews here, with their permission. The section stays hidden while this list is empty,
 * so placeholder text never reaches the live site.
 * Example: { quote: "...", name: "Riya S.", area: "Sasni Gate", source: "Play Store", stars: 5 }
 */
export const REVIEWS: Review[] = [];

export default function Reviews({ reviews = REVIEWS }: { reviews?: Review[] }) {
  const row = useRef<HTMLDivElement>(null);
  if (reviews.length === 0) return null;

  const scroll = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".rcard");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 600) + 24), behavior: "smooth" });
  };

  return (
    <section id="reviews" className="wrap sec" style={{ paddingTop: "24px" }}>
      <div className="rev-head">
        <h2 className="h2">What customers say</h2>
        {reviews.length > 2 && (
          <div className="arrows">
            <button type="button" className="arrow" aria-label="Previous review" onClick={() => scroll(-1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" className="arrow on" aria-label="Next review" onClick={() => scroll(1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div className="rev-row scrollbar-hide" ref={row} style={{ overflowX: "auto", scrollSnapType: "x mandatory" }}>
        {reviews.map((r) => (
          <article className="rcard" key={r.name + r.quote.slice(0, 12)} style={{ scrollSnapAlign: "start" }}>
            <p className="quote">{r.quote}</p>
            <div className="who">
              <span className="avatar" aria-hidden="true" style={{ borderStyle: "solid" }}>
                {r.name.charAt(0)}
              </span>
              <div>
                <div style={{ fontWeight: 600, fontSize: "17px" }}>{r.name}</div>
                <div style={{ fontSize: "14px", color: "#4E5F50" }}>
                  {r.area}, on {r.source}
                </div>
              </div>
              {r.stars && (
                <div style={{ marginLeft: "auto", color: "#E0A800", fontSize: "18px", letterSpacing: "2px" }} role="img" aria-label={`${r.stars} out of 5 stars`}>
                  {"★".repeat(r.stars)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
