"use client";

import { useEffect, useRef } from "react";

/**
 * A statement that lights up word by word as it scrolls through the
 * viewport. Words start dim and reach full ink in reading order. Words in
 * `accent` turn brand orange instead.
 */
export default function ScrollText({ text, accent = [] }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    const spans = [...el.querySelectorAll("span")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => s.classList.add("is-lit"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the screen, 1 at 30%.
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.6)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("is-lit", i < lit));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p className="st" ref={ref}>
      {words.map((w, i) => (
        <span key={i} className={accent.includes(w.replace(/[.,]/g, "")) ? "is-accent" : undefined}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
