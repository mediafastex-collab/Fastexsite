"use client";

import { useEffect, useRef } from "react";

/**
 * A marketing-flavoured cursor for mouse users.
 *
 * - An orange dot follows the pointer exactly; a ring eases behind it.
 * - Over links and buttons the ring opens up and shows a short label that
 *   fits the target: "Book" on booking buttons, "View" on work, "Read" on
 *   articles, "Go" anywhere else.
 * - Every click floats up a small "+1 lead", because that is the job.
 *
 * Touch devices, keyboards and reduced-motion users get the normal cursor.
 * Text fields keep the system I-beam so typing feels normal.
 */

const LABELS = [
  [".book-call, [data-booking], a[href*='cal.id']", "Book"],
  ["a[href^='/work'], .wr-card", "View"],
  ["a[href^='/blog']", "Read"],
  ["a[href$='.pdf']", "Get"],
];

const POPS = ["+1 lead", "+1 lead", "+1 enquiry", "+1 call booked"];

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        rx = x;
        ry = y;
        shown = true;
        root.classList.add("cursor-on");
      }
    };

    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const typing = t.closest("input, textarea, select, [contenteditable='true']");
      const hit = typing ? null : t.closest("a, button, summary, label, [role='button']");
      root.classList.toggle("cursor-text", !!typing);
      root.classList.toggle("cursor-hot", !!hit);
      let text = "";
      if (hit) {
        text = "Go";
        for (const [sel, word] of LABELS) {
          if (hit.matches(sel) || hit.closest(sel)) {
            text = word;
            break;
          }
        }
      }
      if (label.current) label.current.textContent = text;
    };

    const leave = () => {
      shown = false;
      root.classList.remove("cursor-on");
    };

    const down = () => root.classList.add("cursor-down");
    const up = () => root.classList.remove("cursor-down");

    const pop = (e) => {
      const el = document.createElement("span");
      el.className = "cursor-pop";
      el.textContent = POPS[Math.floor(Math.random() * POPS.length)];
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    };

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("click", pop, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("click", pop);
      root.classList.remove("has-cursor", "cursor-on", "cursor-hot", "cursor-text", "cursor-down");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-ring" ref={ring}>
        <span className="cursor-label" ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} />
    </div>
  );
}
