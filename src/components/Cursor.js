"use client";

import { useEffect, useRef } from "react";

/**
 * A targeting reticle for mouse users, borrowed from the language of ads:
 * we find the right audience and lock on.
 *
 * - A small orange dot follows the pointer exactly.
 * - Four corner brackets ease behind it as a small reticle.
 * - Over a link or button the brackets lock on: they slide out and frame
 *   the element itself, the way an ad platform frames its target.
 * - Every click sends out a pulse and floats up a small "+1 lead".
 *
 * Touch devices and reduced-motion users get the normal cursor. Text fields
 * keep the system I-beam so typing feels normal.
 */

const POPS = ["+1 lead", "+1 lead", "+1 enquiry", "+1 call booked"];
const SIZE = 30; // idle reticle, px
const PAD = 8; // space between a locked element and the brackets
const MAX_LOCK = 720; // bigger than this and we frame the pointer instead

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100,
      y = -100,
      shown = false,
      hot = null,
      raf = 0;
    // Reticle box: left, top, width, height.
    const box = { l: -100, t: -100, w: SIZE, h: SIZE };

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      // The dot sits on the pointer straight away, not a frame later.
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!shown) {
        box.l = x - SIZE / 2;
        box.t = y - SIZE / 2;
        shown = true;
        root.classList.add("cursor-on");
      }
      wake();
    };

    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const typing = t.closest("input:not([type='range']), textarea, select, [contenteditable='true']");
      const hit = typing ? null : t.closest("a, button, summary, label, [role='button'], input[type='range']");
      root.classList.toggle("cursor-text", !!typing);
      hot = hit;
      root.classList.toggle("cursor-hot", !!hit);
      wake();
    };

    const leave = () => {
      shown = false;
      root.classList.remove("cursor-on");
    };

    const down = () => root.classList.add("cursor-down");
    const up = () => root.classList.remove("cursor-down");

    const pop = (e) => {
      const pulse = document.createElement("span");
      pulse.className = "cursor-pulse";
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      document.body.appendChild(pulse);
      pulse.addEventListener("animationend", () => pulse.remove());

      const el = document.createElement("span");
      el.className = "cursor-pop";
      el.textContent = POPS[Math.floor(Math.random() * POPS.length)];
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    };

    // Draw only while the reticle is still catching up, then go idle.
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      raf = 0;
      let tl = x - SIZE / 2,
        tt = y - SIZE / 2,
        tw = SIZE,
        th = SIZE;
      if (hot && hot.isConnected) {
        const r = hot.getBoundingClientRect();
        if (r.width <= MAX_LOCK && r.height <= MAX_LOCK && r.width > 0) {
          tl = r.left - PAD;
          tt = r.top - PAD;
          tw = r.width + PAD * 2;
          th = r.height + PAD * 2;
        } else {
          tl = x - SIZE;
          tt = y - SIZE;
          tw = th = SIZE * 2;
        }
      }
      const k = 0.4;
      const settled =
        Math.abs(tl - box.l) < 0.3 &&
        Math.abs(tt - box.t) < 0.3 &&
        Math.abs(tw - box.w) < 0.3 &&
        Math.abs(th - box.h) < 0.3;
      box.l += (tl - box.l) * k;
      box.t += (tt - box.t) * k;
      box.w += (tw - box.w) * k;
      box.h += (th - box.h) * k;

      // Brackets move by transform only: right and bottom ones shift back by
      // their own size, so the box never has to be laid out again.
      const c = ring.current?.children;
      if (c && c.length === 4) {
        const r = box.l + box.w,
          b = box.t + box.h;
        c[0].style.transform = `translate3d(${box.l}px, ${box.t}px, 0)`;
        c[1].style.transform = `translate3d(${r}px, ${box.t}px, 0) translateX(-100%)`;
        c[2].style.transform = `translate3d(${box.l}px, ${b}px, 0) translateY(-100%)`;
        c[3].style.transform = `translate3d(${r}px, ${b}px, 0) translate(-100%, -100%)`;
      }
      if (!settled) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("click", pop, { passive: true });
    // A locked element moves under a still pointer when the page scrolls.
    window.addEventListener("scroll", wake, { passive: true });
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("click", pop);
      window.removeEventListener("scroll", wake);
      root.classList.remove("has-cursor", "cursor-on", "cursor-hot", "cursor-text", "cursor-down");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-ring" ref={ring}>
        <i className="cursor-c cursor-c--tl" />
        <i className="cursor-c cursor-c--tr" />
        <i className="cursor-c cursor-c--bl" />
        <i className="cursor-c cursor-c--br" />
      </div>
      <div className="cursor-dot" ref={dot} />
    </div>
  );
}
