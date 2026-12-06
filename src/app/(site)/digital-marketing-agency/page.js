import Link from "next/link";
import BookCall from "@/components/BookCall";
import {
  LocationServices,
  LocationSectors,
  LocationProcess,
  LocationFaq,
  LocationCta,
} from "@/components/LocationBody";
import { locations, india } from "@/data/locations";
import { breadcrumb, faqPage, webPage, graph, SITE } from "@/lib/schema";

const PATH = "/digital-marketing-agency";

export const metadata = {
  title: india.metaTitle,
  description: india.metaDescription,
  keywords: india.keywords,
  alternates: { canonical: PATH },
  openGraph: {
    title: india.metaTitle,
    description: india.metaDescription,
    url: PATH,
    type: "website",
    images: ["/og/fastex-media-2026.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: india.metaTitle,
    description: india.metaDescription,
    images: ["/og/fastex-media-2026.jpg"],
  },
};

const schema = graph(
  webPage({ path: PATH, name: india.metaTitle, description: india.metaDescription }),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Digital Marketing Agency in India", path: PATH },
  ]),
  {
    "@type": "Service",
    name: "Digital marketing in India",
    serviceType: "Digital marketing",
    description: india.metaDescription,
    provider: { "@id": `${SITE}/#organization` },
    areaServed: [
      { "@type": "Country", name: "India" },
      ...locations.map((l) => ({ "@type": "City", name: l.city })),
    ],
  },
  faqPage(india.faqs)
);

export default function IndiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />

      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">India</span>
          </div>
          <div className="sector-badge">
            <span>Digital marketing agency · India · Based in Surat</span>
          </div>
          <h1>{india.h1}</h1>
          <p className="page-lede">{india.intro}</p>
          <div className="hero-btns" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <BookCall>Book a Free Strategy Call</BookCall>
            <Link href="/pricing" className="btn btn-outline">
              Get custom pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">Cities</div>
            <h2>Find us in your city.</h2>
            <p>One team in Surat, working with brands across India and abroad.</p>
          </div>
          <ul className="loc-grid">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/digital-marketing-agency/${l.slug}`} className="loc-card">
                  <span className="loc-card-state">{l.state}</span>
                  <span className="loc-card-city">{l.city}</span>
                  <span className="loc-card-line">{l.market.heading}</span>
                  <span className="loc-card-go" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationServices
        city="India"
        focus={["social-media-marketing", "performance-marketing", "lead-generation", "personal-branding"]}
      />
      <LocationSectors
        city="India"
        sectors={["it-software", "solar-renewable", "manufacturing", "education", "real-estate"]}
      />
      <LocationProcess />
      <LocationFaq faqs={india.faqs} />
      <LocationCta city="Indian" />
    </>
  );
}
