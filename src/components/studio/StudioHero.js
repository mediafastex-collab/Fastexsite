"use client";

import { useEffect, useRef, useState } from "react";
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
/** The orange word in the headline: brand building on one side, the leads it brings on the other. */
const ROTATE = [
  "leads.",
  "attention.",
  "enquiries.",
  "trust.",
  "clients.",
  "loyalty.",
  "sales.",
  "demand.",
  "growth.",
];

/**
 * Cycles through the words. Each word arrives letter by letter while the
 * previous one lifts away, with a hand-drawn underline sweeping in beneath.
 * With reduced motion it simply stays on the first word.
 */
function RotatingWord({ words }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = setInterval(() => {
      setPrev(n);
      n = (n + 1) % words.length;
      setI(n);
    }, 2600);
    return () => clearInterval(id);
  }, [words]);

  const letters = (w, cls) =>
    [...w].map((ch, k) => (
      <span key={k} className={cls} style={{ "--i": k }}>
        {ch}
      </span>
    ));

  return (
    <span className="xh-rot">
      {prev !== null ? (
        <em className="ital xh-rot-word xh-rot-word--out" key={`o${prev}-${i}`}>
          {letters(words[prev], "xh-rot-ch")}
        </em>
      ) : null}
      <em className="ital xh-rot-word" key={`i${i}`}>
        {letters(words[i], "xh-rot-ch")}
        <svg className="xh-rot-line" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3 9 C 50 3, 120 2, 197 7" pathLength="1" />
        </svg>
      </em>
    </span>
  );
}

export default function StudioHero({ cards, stars = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    let lastSp = -1;
    let visible = true;
    // Phones have no hovering pointer: only the scroll spread applies there.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Runs only while something is still moving, and only while the hero is
    // on screen, so the page is idle the rest of the time.
    const tick = () => {
      raf = 0;
      // Ease toward the pointer so the fan floats rather than snaps.
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const sp = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.8)));
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      if (sp !== lastSp) {
        el.style.setProperty("--sp", sp.toFixed(4));
        lastSp = sp;
      }
      if (visible && (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001)) {
        raf = requestAnimationFrame(tick);
      }
    };
    const wake = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(el);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    wake();
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="xh" ref={ref}>
      <div className="xh-glow" aria-hidden="true" />
      <div className="container xh-top">
        <h1 className="xh-title">
          <span className="xh-sr">We build brands that bring leads, attention, enquiries, trust, clients, loyalty, sales, demand and growth.</span>
          <span className="xh-line" aria-hidden="true">
            <span>We build brands</span>
          </span>
          <span className="xh-line xh-line--rot" aria-hidden="true">
            <span>
              that bring <RotatingWord words={ROTATE} />
            </span>
          </span>
        </h1>
        <div className="xh-row">
          <p className="xh-sub">
            Content that makes people know you, and campaigns that make them call. Social, ads,
            video, lead generation, personal brands and websites under one roof.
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
          <div
            key={src}
            className={`xh-card${stars[src] ? " xh-card--star" : ""}`}
            style={{ "--k": i - (cards.length - 1) / 2 }}
          >
            <img src={src} alt="" decoding="async" fetchPriority={i === 2 ? "high" : "auto"} />
            {stars[src] ? (
              <span className="xh-star">
                <span aria-hidden="true">★</span> {stars[src]}
              </span>
            ) : null}
          </div>
        ))}
      </div>

    </section>
  );
}
