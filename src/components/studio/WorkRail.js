"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import ClientMark from "@/components/ClientMark";
import { clients } from "@/data/clients";

/**
 * Selected work as a pinned horizontal rail. While the section is on screen
 * it stays put and vertical scrolling slides the cards sideways, one big
 * case card at a time. Each card is the client's own colour with three of
 * their real creatives fanned inside it. Founder cards (`person: true`)
 * show the founder's photo instead.
 *
 * Phones get the same pinned rail, with the heading above the cards.
 * With reduced motion it is a plain swipeable row.
 */
const Title = ({ parts }) => (
  <>
    {parts[0]}
    <em className="ital">{parts[1]}</em>
    {parts[2]}
  </>
);

export default function WorkRail({ items }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const sticky = section.querySelector(".wr-sticky");
    const layout = () => {
      if (still.matches) {
        section.style.height = "";
        sticky.style.height = "";
        track.style.transform = "";
        section.classList.remove("is-pinned");
        return;
      }
      section.classList.add("is-pinned");
      // Real visible height: phones' address bars change it as they scroll.
      sticky.style.height = `${window.innerHeight}px`;
      const distance = track.scrollWidth - window.innerWidth;
      section.style.height = `${distance + window.innerHeight}px`;
    };

    const update = () => {
      raf = 0;
      if (!section.classList.contains("is-pinned")) return;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const distance = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${-p * distance}px,0,0)`;
      // Only the progress bar reads this; setting a variable on the whole
      // section would restyle every card on every scroll frame.
      const bar = section.querySelector(".wr-progress span, .sp-progress span");
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    layout();
    update();
    const ro = new ResizeObserver(() => {
      layout();
      update();
    });
    ro.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      layout();
      update();
    };
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="work" className="wr" ref={sectionRef}>
      <div className="wr-sticky">
        {/* Phones get the heading above a swipeable row; the in-track intro is hidden there. */}
        <div className="wr-mhead container">
          <div className="x-label">Selected work · 2026</div>
          <div className="x-h2" role="heading" aria-level={2}>
            Work that <em className="ital">went live</em>.
          </div>
          <div className="wr-mhint" aria-hidden="true">
            Scroll <span>→</span>
          </div>
        </div>
        <div className="wr-track" ref={trackRef}>
          <div className="wr-intro">
            <div className="x-label">Selected work · 2026</div>
            <h2 className="x-h2">
              Work that <em className="ital">went live</em>.
            </h2>
            <p className="wr-intro-copy">
              Feeds, ads and campaigns we run every week for brands in solar, SaaS, education and
              manufacturing.
            </p>
            <div className="wr-hint" aria-hidden="true">
              Scroll <span>→</span>
            </div>
          </div>

          {items.map((w, i) =>
            w.ads ? (
              <Link key={w.slug} href={w.href} className={`wr-card wr-card--ads wr-card--${w.theme}`}>
                <div className="wr-card-top">
                  <span className="wr-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>Performance · Meta ads</span>
                </div>
                <div className="wr-adart" aria-hidden="true">
                  <div className="wr-adart-post">
                    <div className="wr-adart-head">
                      <span className="wr-adart-avatar">
                        <ClientMark client={clients.find((c) => c.name === w.logo)} />
                      </span>
                      <span className="wr-adart-who">
                        <b>{w.client}</b>
                        <i>Sponsored</i>
                      </span>
                      <span className="wr-adart-dots">•••</span>
                    </div>
                    <div className="wr-adart-media">
                      <ClientMark client={clients.find((c) => c.name === w.logo)} />
                    </div>
                    <div className="wr-adart-cta">
                      <span>Message us today</span>
                      <span className="wr-adart-btn">Send message</span>
                    </div>
                  </div>
                  <span className="wr-adart-badge wr-adart-badge--meta">∞ Meta ads</span>
                  <span className="wr-adart-badge wr-adart-badge--lead">New lead</span>
                </div>
                <div className="wr-card-foot">
                  <h3 className="wr-client">{w.client}</h3>
                  <p className="wr-line">{w.line}</p>
                  <div className="wr-tags">
                    {w.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ) : w.feature ? (
              /* One full post, laid out like the founder cards (Qbits with Dilip Joshi). */
              <Link key={w.slug} href={`/work/${w.slug}`} className="wr-card wr-card--person wr-card--feature">
                <img
                  className="wr-person-photo"
                  src={w.featureImage || w.feed[w.cover[0]]}
                  alt={`${w.client} post ${w.feature}, by Fastex Media`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="wr-person-shade" aria-hidden="true" />
                <div className="wr-card-top">
                  <span className="wr-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>{w.sector}</span>
                </div>
                <div className="wr-card-foot">
                  <div className="wr-person-role">
                    <span aria-hidden="true">★</span> {w.feature}
                  </div>
                  <h3 className="wr-client">{w.client}</h3>
                  <p className="wr-line">
                    <Title parts={w.title} />
                  </p>
                  <div className="wr-tags">
                    {w.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ) : w.person ? (
              <Link key={w.name} href={w.href} className="wr-card wr-card--person">
                <img
                  className="wr-person-photo"
                  src={w.photo}
                  alt={`${w.name}, personal brand client of Fastex Media`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="wr-person-shade" aria-hidden="true" />
                <div className="wr-card-top">
                  <span className="wr-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>LinkedIn · Personal brand</span>
                </div>
                <div className="wr-card-foot">
                  <div className="wr-person-role">{w.role}</div>
                  <h3 className="wr-client">{w.name}</h3>
                  <p className="wr-line">{w.line}</p>
                  {w.stats ? (
                    <dl className="wr-person-stats">
                      {w.stats.map((s) => (
                        <div key={s.label}>
                          <dt>{s.value}</dt>
                          <dd>{s.label}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <div className="wr-tags">
                      {w.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ) : (
              <Link key={w.slug} href={`/work/${w.slug}`} className={`wr-card wr-card--${w.theme}`}>
                <div className="wr-card-top">
                  <span className="wr-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span>{w.sector}</span>
                </div>
                <div className="wr-fan">
                  {(() => {
                    const srcs = w.coverImages || w.cover.map((n) => w.feed[n]);
                    const mid = (srcs.length - 1) / 2;
                    return srcs.map((src, k) => (
                      <img
                        key={src}
                        src={src}
                        alt={k === Math.floor(mid) ? `${w.client} creative by Fastex Media` : ""}
                        loading="lazy"
                        decoding="async"
                        style={{ "--k": k - mid }}
                      />
                    ));
                  })()}
                </div>
                <div className="wr-card-foot">
                  <h3 className="wr-client">{w.client}</h3>
                  <p className="wr-line">
                    <Title parts={w.title} />
                  </p>
                  <div className="wr-tags">
                    {(w.stats ? [`${w.stats[0].value} ${w.stats[0].label}`] : w.tags).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            )
          )}

          <Link href="/work" className="wr-end">
            <span className="wr-end-circle">
              All work <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
        <div className="wr-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
