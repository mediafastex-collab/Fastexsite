import Link from "next/link";
import BookCall from "@/components/BookCall";
import { serviceBySlug } from "@/data/services";
import { industryBySlug, engagement } from "@/data/industries";
import { locations } from "@/data/locations";

/**
 * Shared sections for the city pages: services, sectors, how we work, FAQ,
 * other cities and the closing call to action. The hero and the local
 * market section are written per city in the page itself.
 */

const VIDEO = {
  slug: "video",
  href: "/ai-videos",
  title: "Video Production",
  summary: "Client films we script, shoot and edit, plus 2D and 3D AI animation and short-form reels.",
};

export function LocationServices({ city, focus }) {
  const cards = [
    ...focus.map((slug) => {
      const s = serviceBySlug(slug);
      return { slug, href: `/services/${slug}`, title: s.title, summary: s.summary };
    }),
    VIDEO,
  ];
  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">What we run</div>
          <h2>Digital marketing services for {city}.</h2>
          <p>Take one service, or run them together as one system with one team.</p>
        </div>
        <div className="services-grid grid-2">
          {cards.map((c, i) => (
            <Link
              key={c.slug}
              href={c.href}
              className="service-card reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="service-index">{String(i + 1).padStart(2, "0")}</div>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
              <div className="service-arrow" aria-hidden="true">
                →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationSectors({ city, sectors }) {
  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="container">
        <div className="section-label">Industries we know</div>
        <h2 className="loc-h2">Sector playbooks we bring to {city}.</h2>
        <div className="pill-row">
          {sectors.map((slug) => {
            const ind = industryBySlug(slug);
            return (
              <Link key={slug} href={`/industries/${slug}`} className="pill">
                <span aria-hidden="true">{ind.icon}</span> {ind.name}
              </Link>
            );
          })}
          <Link href="/services/personal-branding" className="pill">
            <span aria-hidden="true">👤</span> Founders & personal brands
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LocationProcess() {
  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">How we work</div>
          <h2>Three moves. One machine.</h2>
        </div>
        <div className="process-list">
          {engagement.map((step, i) => (
            <div key={step.num} className="process-row reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="process-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationFaq({ faqs }) {
  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Questions</div>
          <h2>Before you book the call.</h2>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.q}>
              <summary>
                {faq.q}
                <span className="sign" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="faq-answer">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationOthers({ current }) {
  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="container">
        <div className="section-label">Cities we work with</div>
        <div className="pill-row">
          {current ? (
            <Link href="/digital-marketing-agency" className="pill">
              <span aria-hidden="true">🇮🇳</span> All of India
            </Link>
          ) : null}
          {locations
            .filter((l) => l.slug !== current)
            .map((l) => (
              <Link key={l.slug} href={`/digital-marketing-agency/${l.slug}`} className="pill">
                <span aria-hidden="true">📍</span> {l.city}
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}

export function LocationCta({ city }) {
  return (
    <section
      className="section-padding cta"
      style={{ borderTop: "1px solid var(--border-color)", paddingBottom: "10rem" }}
    >
      <div className="container">
        <div className="cta-inner reveal">
          <h2>Let&apos;s grow your {city} business.</h2>
          <p className="cta-sub">
            Tell us where you want your enquiries to be in ninety days. We&apos;ll build the system that
            gets you there.
          </p>
          <BookCall>Book a Free Strategy Call</BookCall>
          <div className="cta-contacts">
            <Link href="/pricing">Get custom pricing</Link>
            <a href="mailto:hello@fastexmedia.com">hello@fastexmedia.com</a>
            <a href="tel:+919328680929">+91 9328680929</a>
          </div>
        </div>
      </div>
    </section>
  );
}
