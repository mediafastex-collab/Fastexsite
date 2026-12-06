import BookCall from "@/components/BookCall";
import { site } from "@/data/site";

/**
 * The dark closing band shared by the studio-style pages: a moving outline
 * banner, one big question, the booking button, the brochure and contacts.
 */
export default function StudioClose({
  title = (
    <>
      Want your brand on the <em className="ital">next page</em>?
    </>
  ),
  copy = "A 30 minute call. We look at your social, ads and lead generation and tell you what we would fix first.",
}) {
  return (
    <section className="xc">
      <div className="xc-marquee" aria-hidden="true">
        <div className="xc-track">
          {[0, 1].map((k) => (
            <span key={k}>
              Let&apos;s build your next chapter <em>✦</em> Let&apos;s build your next chapter{" "}
              <em>✦</em>{" "}
            </span>
          ))}
        </div>
      </div>
      <div className="container xc-inner">
        <h2 className="xc-title">{title}</h2>
        <div className="xc-row">
          <p>{copy}</p>
          <div className="xc-actions">
            <a href={site.brochure} download="Fastex-Media-Brochure.pdf" className="xc-brochure">
              Download brochure <span aria-hidden="true">↓</span>
            </a>
            <BookCall>Book a strategy call</BookCall>
          </div>
        </div>
        <div className="xc-contacts">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
            Kalp Business Center, Surat
          </a>
        </div>
      </div>
    </section>
  );
}
