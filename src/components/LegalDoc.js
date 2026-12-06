import Link from "next/link";
import { LEGAL_UPDATED } from "@/data/legal";
import { breadcrumb, webPage, graph } from "@/lib/schema";

const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Metadata for a legal page, from its document in data/legal.js. */
export function legalMetadata(doc, description) {
  const title = `${doc.title} | Fastex Media`;
  return {
    title,
    description,
    alternates: { canonical: doc.path },
    openGraph: { title, description, url: doc.path, type: "website", images: ["/og/fastex-media-2026.jpg"] },
  };
}

/**
 * A Privacy Policy or Terms page: a numbered contents list beside the text,
 * so a long document stays easy to move around in.
 */
export default function LegalDoc({ doc, other }) {
  const schema = graph(
    webPage({ path: doc.path, name: `${doc.title} | Fastex Media`, description: doc.lede }),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: doc.title, path: doc.path },
    ])
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />

      <section className="page-hero legal-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">{doc.title}</span>
          </div>
          <div className="section-label">Legal</div>
          <h1>{doc.title}</h1>
          <p className="page-lede">{doc.lede}</p>
          <p className="legal-updated">Last updated: {LEGAL_UPDATED}</p>
        </div>
      </section>

      <section className="legal">
        <div className="container legal-grid">
          <nav className="legal-toc" aria-label="On this page">
            <div className="legal-toc-label">On this page</div>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${slug(s.heading)}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
            <Link href={other.path} className="legal-other">
              Read our {other.title} <span aria-hidden="true">→</span>
            </Link>
          </nav>

          <article className="legal-body">
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={slug(s.heading)} className="legal-section">
                <h2>
                  <span className="legal-num">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                {s.body.map((p, j) =>
                  Array.isArray(p) ? (
                    <ul key={j}>
                      {p.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>{p}</p>
                  )
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
