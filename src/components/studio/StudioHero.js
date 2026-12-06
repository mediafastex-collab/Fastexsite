"use client";

import { useEffect, useRef } from "react";
import BookCall from "@/components/BookCall";
import { site } from "@/data/site";

/**
 * Light, editorial opening. Huge type, one line of copy, and a fan of five
 * real creatives rising from the bottom edge. The fan leans toward the
 * pointer (each card at its own depth) and opens up as the page scrolls.
 *
 * Motion is written to CSS variables (--mx, --my, --sp) on the section, so
 * the work happens in CSS transforms; nothing re-renders.
 */
export default function StudioHero({ cards }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tick = () => {
      // Ease toward the pointer so the fan floats rather than snaps.
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const sp = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.8)));
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      el.style.setProperty("--sp", sp.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="xh" ref={ref}>
      <div className="xh-glow" aria-hidden="true" />
      <div className="container xh-top">
        <div className="xh-eyebrow">
          <span className="xh-dot" aria-hidden="true" />
          Your complete marketing partner · Content to customers
        </div>
        <h1 className="xh-title">
          <span className="xh-line">
            <span>Your complete</span>
          </span>
          <span className="xh-line">
            <span>
              <em className="ital">marketing</em> team.
            </span>
          </span>
        </h1>
        <div className="xh-row">
          <p className="xh-sub">
            Social, ads, video, lead generation and personal brands. One team, measured on leads,
            not likes.
          </p>
          <div className="xh-actions">
            <BookCall>Book a strategy call</BookCall>
            <a href={site.brochure} download="Fastex-Media-Brochure.pdf" className="xh-link">
              Download brochure <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div className="xh-fan" aria-hidden="true">
        {cards.map((src, i) => (
          <div key={src} className="xh-card" style={{ "--k": i - (cards.length - 1) / 2 }}>
            <img src={src} alt="" decoding="async" fetchPriority={i === 2 ? "high" : "auto"} />
          </div>
        ))}
      </div>

    </section>
  );
}
