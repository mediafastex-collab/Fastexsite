"use client";

import { useEffect } from "react";

/**
 * Pins a section while vertical scrolling slides its track sideways, the
 * same motion as the work rail. Active only while `query` matches and
 * motion is allowed; otherwise the section is left alone.
 *
 * The section gets `is-pinned` and a height of (track overflow + one
 * screen); the track is translated by scroll progress.
 */
export default function usePinnedRail(sectionRef, trackRef, query) {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const mq = window.matchMedia(query);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    // Measured from the last card's own position (not scrollWidth, which
    // some mobile browsers over-report), so the row stops exactly at the
    // last card with the same margin it started with.
    const distance = () => {
      const last = track.lastElementChild;
      if (!last) return 0;
      // Both rects carry the same transform, so their difference doesn't.
      const pad = parseFloat(getComputedStyle(track).paddingRight) || 0;
      const end = last.getBoundingClientRect().right - track.getBoundingClientRect().left + pad;
      return Math.max(0, end - track.parentElement.clientWidth);
    };

    // The sticky frame is sized to the real visible height, so phones whose
    // address bar shows and hides never leave a gap under the cards.
    const sticky = section.firstElementChild;

    const layout = () => {
      if (!mq.matches || still.matches) {
        section.classList.remove("is-pinned");
        section.style.height = "";
        sticky.style.height = "";
        track.style.transform = "";
        return;
      }
      section.classList.add("is-pinned");
      sticky.style.height = `${window.innerHeight}px`;
      section.style.height = `${distance() + window.innerHeight}px`;
    };

    const update = () => {
      raf = 0;
      if (!section.classList.contains("is-pinned")) return;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      track.style.transform = `translate3d(${-p * distance()}px,0,0)`;
      // Only the progress bar reads this; setting a variable on the whole
      // section would restyle every card on every scroll frame.
      const bar = section.querySelector(".wr-progress span, .sp-progress span");
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onChange = () => {
      layout();
      update();
    };

    onChange();
    const ro = new ResizeObserver(onChange);
    ro.observe(track);
    mq.addEventListener("change", onChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onChange);
      cancelAnimationFrame(raf);
      section.classList.remove("is-pinned");
      section.style.height = "";
      sticky.style.height = "";
      track.style.transform = "";
    };
  }, [sectionRef, trackRef, query]);
}
