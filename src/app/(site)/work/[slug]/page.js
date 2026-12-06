import Link from "next/link";
import { notFound } from "next/navigation";
import { allCases, caseBySlug, shootFilms } from "@/data/work";
import FilmCards from "@/components/studio/FilmCards";
import StudioClose from "@/components/studio/StudioClose";
import { breadcrumb, webPage, graph } from "@/lib/schema";

/**
 * One case study, built to be looked at: the client's colour, their name in
 * big type, the full feed we made for them, three lines on what we did, and
 * the next case. Data lives in src/data/work.js.
 */

export function generateStaticParams() {
  return allCases.map((c) => ({ slug: c.slug }));
}

const plainTitle = (c) => c.title.join("");

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return {};
  const title = `${c.client} Case Study: ${plainTitle(c)} | Fastex Media`;
  const description = `${c.client} (${c.sector}): ${c.points.join(". ")}.`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: {
      title,
      description,
      url: `/work/${c.slug}`,
      type: "article",
      images: [c.feed ? c.feed[c.cover[1]] : c.images[0]],
    },
  };
}

const Title = ({ parts }) => (
  <>
    {parts[0]}
    <em className="ital">{parts[1]}</em>
    {parts[2]}
  </>
);

export default async function CasePage({ params }) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) notFound();

  const i = allCases.indexOf(c);
  const next = allCases[(i + 1) % allCases.length];
  const nextCover = next.feed ? next.feed[next.cover[1]] : next.images[0];
  const square = c.slug === "11za";

  const schema = graph(
    webPage({
      path: `/work/${c.slug}`,
      name: `${c.client} Case Study | Fastex Media`,
      description: plainTitle(c),
    }),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/work" },
      { name: c.client, path: `/work/${c.slug}` },
    ])
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />

      {/* ---------- HERO, in the client's colour ---------- */}
      <section className="cp-hero">
        <div className="container">
          <div className={`cp-hero-card theme--${c.theme}`}>
          <div className="cp-crumbs">
            <Link href="/work">← All work</Link>
            <span>
              {String(i + 1).padStart(2, "0")} / {String(allCases.length).padStart(2, "0")}
            </span>
          </div>
          <div className="cp-meta">
            {c.sector}
            {c.channel ? ` · ${c.channel}` : ""}
          </div>
          <h1 className="cp-title">{c.client}</h1>
          <p className="cp-line">
            <Title parts={c.title} />
          </p>
          <div className="cp-tags">
            {c.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {c.stats ? (
            <dl className="cp-stats">
              {c.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          </div>
        </div>
      </section>

      {/* ---------- THE WORK ---------- */}
      <section className="cp-work">
        <div className="container cp-split">
          <aside className="cp-aside">
            <div className="x-label">What we did</div>
            <ol className="cp-points">
              {c.points.map((p, k) => (
                <li key={p}>
                  <span>{String(k + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ol>
          </aside>

          {c.feed ? (
            <div className="cp-profile">
              <div className="cp-profile-head">
                <span className={`cp-avatar theme--${c.theme}`} aria-hidden="true">
                  {c.client.charAt(0)}
                </span>
                <span>
                  <strong>{c.client}</strong>
                  <span>Feed designed and managed by Fastex Media</span>
                </span>
              </div>
              <ul className={`cp-feed${square ? " is-square" : ""}`}>
                {c.feed.map((src, k) => (
                  <li key={src}>
                    <img
                      src={src}
                      alt={`${c.client} post ${k + 1} by Fastex Media`}
                      loading={k < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="cp-founder">
              {c.images.map((src, k) => (
                <img
                  key={src}
                  src={src}
                  alt={k === 0 ? `${c.person}'s LinkedIn profile, managed by Fastex Media` : `${c.client} LinkedIn analytics`}
                  loading="eager"
                  decoding="async"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- CLIENT STORY FILMS (Reformiqo) ---------- */}
      {c.films ? (
        <section className="fs fs--case">
          <div className="container fs-inner">
            <div className="fs-copy">
              <div className="x-label">Client story films</div>
              <h2 className="x-h2">
                Their customers, on <em className="ital">camera</em>.
              </h2>
              <p>
                Two films with Reformiqo customers, shot and edited by Fastex Media for their
                website and social.
              </p>
            </div>
            <FilmCards films={shootFilms} />
          </div>
        </section>
      ) : null}

      {/* ---------- MORE OF THE WORK ----------
          `ads` show at their real pixel size, `strip` is a swipeable row. */}
      {(c.galleries || []).map((g) => (
        <section key={g.label} className={`cp-extra cp-extra--${g.kind}`}>
          <div className="container">
            <div className="x-label">{g.label}</div>
            <h2 className="x-h2">
              <Title parts={g.title} />
            </h2>
          </div>
          {g.kind === "strip" ? (
            <ul className="cp-strip">
              {g.images.map((src, k) => (
                <li key={src}>
                  <img src={src} alt={`${c.client}: ${g.label.toLowerCase()} ${k + 1}`} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          ) : g.kind === "ads" ? (
            <div className="container">
              <ul className={`cp-ads theme--${c.theme}`}>
                {g.images.map((im) => (
                  <li key={im.src}>
                    <img
                      src={im.src}
                      width={im.w}
                      height={im.h}
                      alt={`${c.client} display ad, ${im.w} by ${im.h}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>
                      {im.w}×{im.h}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ))}

      {/* ---------- NEXT CASE ---------- */}
      <Link href={`/work/${next.slug}`} className={`cp-next theme--${next.theme}`}>
        <div className="container cp-next-inner">
          <div>
            <div className="cp-next-label">Next case</div>
            <div className="cp-next-name">
              {next.client} <span aria-hidden="true">→</span>
            </div>
          </div>
          <img src={nextCover} alt="" loading="lazy" decoding="async" />
        </div>
      </Link>

      <StudioClose
        title={
          <>
            Want work like this for <em className="ital">your</em> brand?
          </>
        }
      />
    </>
  );
}
