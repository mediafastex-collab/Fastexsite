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

    const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

    const layout = () => {
      if (!mq.matches || still.matches) {
        section.classList.remove("is-pinned");
        section.style.height = "";
        track.style.transform = "";
        return;
      }
      section.classList.add("is-pinned");
      section.style.height = `${distance() + window.innerHeight}px`;
    };

    const update = () => {
      raf = 0;
      if (!section.classList.contains("is-pinned")) return;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      track.style.transform = `translate3d(${-p * distance()}px,0,0)`;
      section.style.setProperty("--p", p.toFixed(4));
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
      track.style.transform = "";
    };
  }, [sectionRef, trackRef, query]);
}
