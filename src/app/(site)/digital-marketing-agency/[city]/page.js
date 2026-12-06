import Link from "next/link";
import { notFound } from "next/navigation";
import BookCall from "@/components/BookCall";
import {
  LocationServices,
  LocationSectors,
  LocationProcess,
  LocationFaq,
  LocationOthers,
  LocationCta,
} from "@/components/LocationBody";
import { locations, locationBySlug, HQ } from "@/data/locations";
import { breadcrumb, faqPage, webPage, graph, abs, SITE } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const loc = locationBySlug(city);
  if (!loc) return {};
  const url = `/digital-marketing-agency/${loc.slug}`;
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: loc.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url,
      type: "website",
      images: ["/og/fastex-media-2026.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: loc.metaTitle,
      description: loc.metaDescription,
      images: ["/og/fastex-media-2026.jpg"],
    },
  };
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const loc = locationBySlug(city);
  if (!loc) notFound();

  const path = `/digital-marketing-agency/${loc.slug}`;
  const isHq = loc.city === HQ;

  const schema = graph(
    webPage({ path, name: loc.metaTitle, description: loc.metaDescription }),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Digital Marketing Agency in India", path: "/digital-marketing-agency" },
      { name: loc.city, path },
    ]),
    {
      "@type": "Service",
      "@id": `${abs(path)}#service`,
      name: `Digital marketing in ${loc.city}`,
      serviceType: "Digital marketing",
      description: loc.metaDescription,
      provider: { "@id": `${SITE}/#organization` },
      // The only office is in Surat; every other city is an area we serve.
      areaServed: {
        "@type": "City",
        name: loc.city,
        containedInPlace: { "@type": "State", name: loc.state, containedInPlace: { "@type": "Country", name: "India" } },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing services",
        itemListElement: [
          "Social media marketing",
          "Performance marketing on Meta and Google",
          "Video production",
          "B2B lead generation",
          "Personal branding for founders",
        ].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
      },
    },
    faqPage(loc.faqs)
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />

      {/* ---------- HERO ---------- */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/digital-marketing-agency">India</Link>
            <span className="sep">/</span>
            <span className="current">{loc.city}</span>
          </div>
          <div className="sector-badge">
            <span>
              Digital marketing agency · {loc.city}
              {isHq ? " · Our home city" : ""}
            </span>
          </div>
          <h1>{loc.h1}</h1>
          <p className="page-lede">{loc.intro}</p>
          <div className="hero-btns" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <BookCall>Book a Free Strategy Call</BookCall>
            <Link href="/work" className="btn btn-outline">
              See our work
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- LOCAL MARKET ---------- */}
      <section className="section-padding">
        <div className="container">
          <div className="split reveal">
            <div className="split-aside">
              <div className="section-label">{loc.city} market</div>
            </div>
            <div className="split-body">
              <h2>{loc.market.heading}</h2>
              <p>{loc.market.body}</p>
              <ul className="problem-list">
                {loc.market.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="loc-local">
                <strong>Working with us from {loc.city}:</strong> {loc.local}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LocationServices city={loc.city} focus={loc.focus} />
      <LocationSectors city={loc.city} sectors={loc.sectors} />
      <LocationProcess />
      <LocationFaq faqs={loc.faqs} />
      <LocationOthers current={loc.slug} />
      <LocationCta city={loc.city} />
    </>
  );
}
