import Link from "next/link";
import { pillars } from "@/data/services";
import Hl from "@/components/Hl";
import { engagement } from "@/data/industries";
import { breadcrumb, webPage, graph } from "@/lib/schema";
import BookCall from "@/components/BookCall";

const TITLE = "Marketing Services: Social, Ads, Video & Lead Generation | Fastex Media";
const DESCRIPTION =
  "Social media marketing, Facebook, Instagram and Google ads, AI video production, B2B lead generation, personal branding and website development: six services run as one system and measured on leads.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services",
    type: "website",
      images: ["/og/fastex-media-2026.jpg"],
  },
};

const SITE = "https://www.fastexmedia.com";

// No @context here: this is nested as a node inside the page @graph, which
// carries the context once at the top.
const listSchema = {
  "@type": "ItemList",
  name: "Fastex Media marketing services",
  description: DESCRIPTION,
  numberOfItems: pillars.length,
  itemListElement: pillars.map((pillar, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: pillar.title,
    description: pillar.summary,
    url: `${SITE}${pillar.href}/`,
  })),
};

const pageSchema = graph(
  webPage({
    path: "/services",
    type: "CollectionPage",
    name: TITLE,
    description: DESCRIPTION,
  }),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  listSchema
);

export default function Services() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageSchema }}
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Services</span>
          </div>
          <div className="section-label">Capabilities</div>
          <h1>Six services. Run as one system.</h1>
          <p className="page-lede">
            <Hl terms={["one machine", "leads and customers"]}>
              {"Channels fail in isolation. A reel that goes viral with no ad behind it fades in a day; an ad that brings a lead nobody follows up on WhatsApp is a lost sale. We run social, ads, video, lead generation, personal brands and the websites they all point to as one machine, and report on the numbers that matter: leads and customers."}
            </Hl>
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: "1rem" }}>
            <BookCall>Book a Free Strategy Call</BookCall>
            <Link href="/pricing" className="btn btn-outline">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <div className="industry-grid industry-grid--even pillar-grid">
            {pillars.map((pillar, i) => (
              <Link
                key={pillar.key}
                href={pillar.href}
                className="industry-card reveal"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <div className="card-index">{pillar.num}</div>
                <h3>{pillar.title}</h3>
                <p className="card-copy">
                  <Hl terms={pillar.highlights}>{pillar.summary}</Hl>
                </p>
                <span className="svc-includes">
                  {pillar.includes.map((inc) => (
                    <span key={inc.label} className="svc-tag">
                      {inc.label}
                    </span>
                  ))}
                </span>
                <span className="card-link">
                  View service <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-padding"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">How we work</div>
            <h2>Three moves. One machine.</h2>
          </div>
          <div className="process-list">
            {engagement.map((step, i) => (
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

      <section
        className="section-padding cta"
        style={{
          borderTop: "1px solid var(--border-color)",
          paddingBottom: "10rem",
        }}
      >
        <div className="container">
          <div className="cta-inner reveal">
            <h2>Design. Scale. Dominate.</h2>
            <p className="cta-sub">
              Tell us where you want the business to be in ninety days.
              We&apos;ll build the system that gets you there.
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
