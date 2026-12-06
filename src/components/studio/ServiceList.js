"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * The five services as a row of tall image panels. One panel is open at a
 * time: it widens to show real work for that service, the summary and what
 * it includes. The others stay as narrow strips with their number and a
 * vertical title. Hover or focus opens a panel.
 *
 * A service with a `video` plays a short silent loop instead of a still.
 *
 * Below 900px the panels stack as full cards, all open.
 */
export default function ServiceList({ items }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="sp">
      {items.map((p, i) => (
        <li
          key={p.key}
          className={`sp-panel${i === active ? " is-open" : ""}`}
          onPointerEnter={() => setActive(i)}
        >
          <Link href={p.href} className="sp-link" onFocus={() => setActive(i)}>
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
              <img className="sp-img" src={p.image} alt="" loading="lazy" decoding="async" />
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
  );
}
