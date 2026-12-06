"use client";

import { useRef, useState } from "react";
import usePinnedRail from "@/components/studio/usePinnedRail";
import Link from "next/link";

/**
 * The five services as a row of tall image panels. One panel is open at a
 * time: it widens to show real work for that service, the summary and what
 * it includes. The others stay as narrow strips with their number and a
 * vertical title. Hover or focus opens a panel.
 *
 * A service with a `video` plays a short silent loop instead of a still.
 *
 * Below 900px the panels become light cards in a row that slides sideways
 * as the page scrolls (pinned, like the work rail), each showing its work
 * whole over a blurred copy of itself.
 */
export default function ServiceList({ items, head }) {
  const [active, setActive] = useState(0);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  // Phones: the row is pinned and slides sideways as the page scrolls.
  usePinnedRail(pinRef, trackRef, "(max-width: 900px)");

  return (
    <div className="sp-pin" ref={pinRef}>
      <div className="sp-sticky">
        <div className="container">{head}</div>
        <div className="sp-viewport">
          <ul className="sp" ref={trackRef}>
            {items.map((p, i) => (
              <li
                key={p.key}
                className={`sp-panel${i === active ? " is-open" : ""}`}
                onPointerEnter={() => setActive(i)}
              >
                <Link
                  href={p.href}
                  className="sp-link"
                  onFocus={() => setActive(i)}
                >
                  {/* Phones only: a soft blurred copy behind the whole, uncropped image. */}
                  <span
                    className="sp-blur"
                    aria-hidden="true"
                    style={{ backgroundImage: `url(${p.image})` }}
                  />
                  {p.video ? (
                    <video
                      className="sp-img"
                      src={p.video}
                      poster={p.image}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    />
                  ) : (
                    <img
                      className="sp-img"
                      src={p.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span className="sp-shade" aria-hidden="true" />

                  <span className="sp-num">{p.num}</span>
                  <span className="sp-spine" aria-hidden="true">
                    {p.title}
                  </span>

                  <span className="sp-body">
                    <span className="sp-title">{p.title}</span>
                    <span className="sp-summary">{p.summary}</span>
                    <span className="sp-chips">
                      {p.includes.map((x) => (
                        <span key={x.label}>{x.label}</span>
                      ))}
                    </span>
                    <span className="sp-go">
                      Explore <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="sp-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
