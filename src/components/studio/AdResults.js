import ClientMark from "@/components/ClientMark";
import { clients } from "@/data/clients";
import { adResults } from "@/data/work";

/**
 * Meta ad results as cards: the client, three numbers in big type, and the
 * edited Ads Manager table they came from, in a light browser frame.
 */
export default function AdResults({
  label = "Meta ads · Real dashboards",
  heading,
  intro,
}) {
  return (
    <section id="ad-results" className="ar">
      <div className="container">
        <div className="ar-head">
          <div className="x-label">{label}</div>
          <h2 className="x-h2">
            {heading || (
              <>
                Ads, by the <em className="ital">numbers</em>.
              </>
            )}
          </h2>
          <p>
            {intro ||
              "Straight from Meta Ads Manager. We cropped out account details and highlighted the columns that matter; the numbers are untouched."}
          </p>
        </div>

        <div className="ar-list">
          {adResults.map((r) => {
            const client = clients.find((c) => c.name === r.client);
            const name = r.display || r.client;
            return (
              <article key={r.client} className="ar-card">
                <div className="ar-top">
                  <div className="ar-who">
                    {client ? <ClientMark client={client} /> : null}
                    <div>
                      <h3>{name}</h3>
                      <span>{r.sector}</span>
                    </div>
                  </div>
                  <span className="ar-pill">{r.campaign}</span>
                </div>

                <dl className="ar-stats">
                  {r.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.value}</dt>
                      <dd>{s.label}</dd>
                    </div>
                  ))}
                </dl>

                {r.image ? (
                  <figure className="ar-shot">
                    <div className="ar-chrome" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>Meta Ads Manager · Campaigns</span>
                      <span className="ar-period">{r.period}</span>
                    </div>
                    <div className="ar-scroll">
                      <img
                        src={r.image}
                        width={r.w}
                        height={r.h}
                        alt={`${name} Meta Ads Manager campaign results: ${r.stats
                          .map((s) => `${s.value} ${s.label}`)
                          .join(", ")}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>{r.period}</figcaption>
                  </figure>
                ) : (
                  <p className="ar-period-line">
                    Meta Ads Manager · {r.period}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
