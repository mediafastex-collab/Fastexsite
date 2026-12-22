import Link from "next/link";
import { notFound } from "next/navigation";
import { services, serviceBySlug, childServices, pillars } from "@/data/services";
import { industries, engagement } from "@/data/industries";
import BookCall from "@/components/BookCall";
import Hl from "@/components/Hl";
import ClientShowcase from "@/components/ClientShowcase";
import { clientsForService, founders } from "@/data/clients";
import FounderShowcase from "@/components/FounderShowcase";
import AdResults from "@/components/studio/AdResults";

const SITE = "https://www.fastexmedia.com";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) return {};

  const url = `/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      type: "website",
      images: ["/og/fastex-media-2026.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: ["/og/fastex-media-2026.jpg"],    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) notFound();

  // Lead Generation is a hub over its channels; a channel page sits under it.
  const parent = service.parent ? serviceBySlug(service.parent) : null;
  const channels = childServices(service.slug);
  const trail = [
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    ...(parent ? [{ name: parent.title, path: `/services/${parent.slug}` }] : []),
    { name: service.title, path: `/services/${service.slug}` },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.name,
          item: `${SITE}${crumb.path}`,
        })),
      },
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.metaDescription,
        provider: {
          "@type": "Organization",
          name: "Fastex Media",
          url: SITE,
        },
        areaServed: { "@type": "Place", name: "Worldwide" },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ---------- HERO ---------- */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/services">Services</Link>
            <span className="sep">/</span>
            {parent ? (
              <>
                <Link href={`/services/${parent.slug}`}>{parent.title}</Link>
                <span className="sep">/</span>
              </>
            ) : null}
            <span className="current">{service.title}</span>
          </div>
          <div className="eyebrow">
            {parent
              ? `Service ${parent.num} · ${parent.title}`
              : service.eyebrow
                ? `Service ${service.num} · ${service.eyebrow}`
                : `Service ${service.num}`}
          </div>
          <h1>{service.h1}</h1>
          <p className="page-lede">
            <Hl terms={service.highlights}>{service.summary}</Hl>
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: "1rem" }}>
            <BookCall>Book a Free Strategy Call</BookCall>
            <Link href="/work" className="btn btn-outline">
              See Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- PROBLEM ---------- */}
      <section className="section-padding">
        <div className="container">
          <div className="split reveal">
            <div className="split-aside">
              <div className="section-label">The problem</div>
            </div>
            <div className="split-body">
              <h2>{service.problem.heading}</h2>
              <p>
                <Hl terms={service.highlights}>{service.problem.body}</Hl>
              </p>
              <ul className="problem-list">
                {service.problem.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- APPROACH ---------- */}
      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="split reveal">
            <div className="split-aside">
              <div className="section-label">Our approach</div>
            </div>
            <div className="split-body">
              <h2>How we run {service.title}.</h2>
              <p>
                <Hl terms={service.highlights}>{service.detail}</Hl>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHAT WE BUILD (services with offerings) ---------- */}
      {service.offerings?.length ? (
        <section
          className="section-padding"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          <div className="container">
            <div className="section-header reveal">
              <div className="section-label">What we build</div>
              <h2>Four ways we build for growth.</h2>
            </div>
            <div className="industry-grid industry-grid--two">
              {service.offerings.map((o, i) => (
                <div
                  key={o.title}
                  className="industry-card reveal"
                  style={{ transitionDelay: `${i * 0.06}s` }}
                >
                  <div className="card-index">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{o.title}</h3>
                  <p className="card-copy">{o.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- DELIVERABLES ---------- */}
      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="split reveal">
            <div className="split-aside">
              <div className="section-label">What&apos;s included</div>
            </div>
            <div className="split-body">
              <h2>
                {service.deliverablesHeading ||
                  "Everything below is in scope from month one."}
              </h2>
              <ul className="check-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CHANNELS (hub pages only) ---------- */}
      {channels.length ? (
        <section
          className="section-padding"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          <div className="container">
            <div className="section-header reveal">
              <div className="section-label">The channels</div>
              <h2>Three channels. One system.</h2>
            </div>
            <div className="industry-grid industry-grid--even">
              {channels.map((c, i) => (
                <Link
                  key={c.slug}
                  href={`/services/${c.slug}`}
                  className="industry-card reveal"
                  style={{ transitionDelay: `${i * 0.06}s` }}
                >
                  <div className="card-index">{`${service.num}.${i + 1}`}</div>
                  <h3>{c.title}</h3>
                  <p className="card-copy">
                    <Hl terms={c.highlights}>{c.summary}</Hl>
                  </p>
                  <span className="card-link">
                    View channel <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- META AD RESULTS (Performance Ads only) ---------- */}
      {service.slug === "performance-marketing" ? (
        <AdResults
          label="Results · Meta ads"
          heading={
            <>
              Real campaigns, real <em className="ital">cost per lead</em>.
            </>
          }
        />
      ) : null}

      {/* ---------- CLIENTS ----------
          Only clients our published copy ties to this service. */}
      {service.slug === "personal-branding" ? (
        <FounderShowcase
          founders={founders}
          label="Founders we've worked with"
          heading="Founders we've built brands for."
        />
      ) : (
        <ClientShowcase
          clients={clientsForService(service.slug, ...channels.map((c) => c.slug))}
          label="Brands we've worked with"
          heading={`Brands we've run ${service.title} for.`}
        />
      )}

      {/* ---------- PROCESS ---------- */}
      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">How we work</div>
            <h2>
              {service.process ? "From first call to live site." : "Three moves. One machine."}
            </h2>
          </div>
          <div className="process-list">
            {(service.process || engagement).map((step, i) => (
              <div
                key={step.num}
                className="process-row reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="process-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">Questions</div>
            <h2>Before you book the call.</h2>
          </div>
          <div className="faq-list reveal">
            {service.faqs.map((faq) => (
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

      {/* ---------- CROSS LINKS ---------- */}
      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="section-label">Other services</div>
          <div className="pill-row">
            {pillars
              .filter((p) => p.key !== service.slug && p.key !== service.parent)
              .map((p) => (
                <Link key={p.key} href={p.href} className="pill">
                  {p.title}
                </Link>
              ))}
          </div>

          <div className="section-label" style={{ marginTop: "3.5rem" }}>
            Sectors we run this for
          </div>
          <div className="pill-row">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="pill"
              >
                {industry.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section
        className="section-padding cta"
        style={{
          borderTop: "1px solid var(--border-color)",
          paddingBottom: "10rem",
        }}
      >
        <div className="container">
          <div className="cta-inner reveal">
            <h2>{service.cta?.heading || "Design. Scale. Dominate."}</h2>
            <p className="cta-sub">
              {service.cta?.sub ||
                "Tell us where you want the business to be in ninety days. We'll build the system that gets you there."}
            </p>
            <BookCall>Book a Free Strategy Call</BookCall>
            <div className="cta-contacts">
              <a href="mailto:hello@fastexmedia.com">hello@fastexmedia.com</a>
              <a href="tel:+919328680929">+91 9328680929</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
