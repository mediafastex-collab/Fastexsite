import Link from "next/link";
import { portfolioStats, testimonials } from "@/data/caseStudies";
import { allCases } from "@/data/work";
import { founders, BRANDS_SERVED } from "@/data/clients";
import FounderShowcase from "@/components/FounderShowcase";
import ClientGrid from "@/components/ClientGrid";
import BookCall from "@/components/BookCall";
import StudioClose from "@/components/studio/StudioClose";
import AdResults from "@/components/studio/AdResults";
import { site } from "@/data/site";
import { breadcrumb, webPage, graph } from "@/lib/schema";

export const metadata = {
  title: "Case Studies & Client Work | Fastex Media",
  description:
    "Social media, ads, WhatsApp and LinkedIn work for brands in solar, SaaS, education and manufacturing. See the creatives and the numbers.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Case Studies & Client Work | Fastex Media",
    description:
      "Social media, ads, WhatsApp and LinkedIn work for brands in solar, SaaS, education and manufacturing.",
    url: "/work",
    type: "website",
    images: ["/og/fastex-media-2026.jpg"],
  },
};

const pageSchema = graph(
  webPage({
    path: "/work",
    type: "CollectionPage",
    name: "Case Studies & Client Work | Fastex Media",
    description:
      "Social media, ads, WhatsApp and LinkedIn work for brands in solar, SaaS, education and manufacturing.",
  }),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/work" },
  ]),
  {
    "@type": "ItemList",
    name: "Client Case Studies",
    numberOfItems: allCases.length,
    itemListElement: allCases.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.client,
      url: `${site.url}/work/${c.slug}/`,
    })),
  }
);

const Title = ({ parts }) => (
  <>
    {parts[0]}
    <em className="ital">{parts[1]}</em>
    {parts[2]}
  </>
);

/** Three images for a case card: the feed cover, or the founder's screenshots. */
const coverOf = (c) => (c.cover ? c.cover.map((n) => c.feed[n]) : c.images);

export default function Work() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSchema }} />

      {/* ---------- HERO ---------- */}
      <section className="wk-hero">
        <div className="container">
          <div className="x-label">Case studies · 2026</div>
          <h1 className="wk-title">
            Work that <em className="ital">went live</em>.
          </h1>
          <div className="wk-row">
            <p className="wk-sub">
              Feeds, ads, WhatsApp campaigns and founder brands we run every week. Pick a brand
              to see the full case.
            </p>
            <div className="wk-actions">
              <BookCall>Book a strategy call</BookCall>
              <a href={site.brochure} download="Fastex-Media-Brochure.pdf" className="wk-link">
                Download brochure <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <dl className="wk-stats">
            {portfolioStats.map((s) => (
              <div key={s.label}>
                <dt className={s.word ? "is-word" : undefined}>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- CASES ---------- */}
      <section className="wk-cases">
        <div className="container">
          <div className="wk-grid">
            {allCases.map((c, i) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className={`wk-card theme--${c.theme}${c.slug === "11za" ? " is-square" : ""}`}
              >
                <div className="wk-card-top">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{c.sector}</span>
                </div>
                <div className="wk-card-art">
                  {coverOf(c).map((src, k) => (
                    <img
                      key={src}
                      src={src}
                      alt={k === 1 ? `${c.client} work by Fastex Media` : ""}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      style={{ "--k": k - 1 }}
                    />
                  ))}
                </div>
                <div className="wk-card-foot">
                  <div>
                    <h2 className="wk-client">{c.client}</h2>
                    <p className="wk-line">
                      <Title parts={c.title} />
                    </p>
                  </div>
                  <span className="wk-go" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- META AD RESULTS ---------- */}
      <AdResults />

      {/* ---------- ALL CLIENTS ---------- */}
      <section className="wk-clients">
        <div className="container">
          <div className="wk-head">
            <div className="x-label">Portfolio</div>
            <h2 className="x-h2">
              {BRANDS_SERVED} brands, <em className="ital">one</em> team.
            </h2>
          </div>
          <ClientGrid />
        </div>
      </section>

      <FounderShowcase
        id="founders"
        founders={founders}
        label="Founder personal branding"
        heading="Founders we've built brands for."
        intro="Personal brands on LinkedIn that connect each founder with the right audience."
      />

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="wk-quotes">
        <div className="container">
          <div className="wk-head">
            <div className="x-label">Client love</div>
            <h2 className="x-h2">
              In their <em className="ital">own</em> words.
            </h2>
          </div>
          <div className="wk-quote-grid">
            {testimonials.map((t) => (
              <figure key={t.name} className="wk-quote">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="wk-quote-avatar" aria-hidden="true">
                    {t.initials}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <StudioClose
        title={
          <>
            Ready to be our <em className="ital">next case</em>?
          </>
        }
      />
    </>
  );
}
