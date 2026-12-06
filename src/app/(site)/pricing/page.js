import QuoteBuilder from "@/components/QuoteBuilder";
import StudioClose from "@/components/studio/StudioClose";
import { breadcrumb, faqPage, webPage, graph } from "@/lib/schema";

export const metadata = {
  title: "Pricing | Custom Quotes for Every Service | Fastex Media",
  description:
    "No fixed packages. Pick a service, answer five quick questions and get custom pricing for social media, ads, video, lead generation or personal branding.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Fastex Media",
    description:
      "Pick a service, answer five quick questions, get custom pricing built around your goals.",
    url: "/pricing",
    type: "website",
    images: ["/og/fastex-media-2026.jpg"],
  },
};

/**
 * Rendered on the page and marked up as FAQPage. "How much does it cost" is
 * the query people search, and the honest answer is: it depends on scope,
 * here is how to get yours.
 */
const faqs = [
  {
    q: "How much does Fastex Media cost?",
    a: "It depends on the service, the volume of work and your goals, so we quote every client on their own scope. Pick a service above, answer five quick questions, and our team sends you custom pricing. Engagements are a monthly retainer, billed in advance.",
  },
  {
    q: "Can I start with just one service?",
    a: "Yes. Each service can be taken on its own, or several can be connected into one system. Most clients start with one service and add more once it is working.",
  },
  {
    q: "What is not included in the fee?",
    a: "Costs paid directly to platforms sit outside our fee: ad spend, WhatsApp conversation charges, email and messaging tools, Sales Navigator seats, domains, hosting and CRM licences.",
  },
  {
    q: "Do I keep ownership of my accounts and content?",
    a: "Yes. Ad accounts, contact data, content and platform access stay yours, during the engagement and after it ends.",
  },
  {
    q: "What happens after I send my answers?",
    a: "Our team reviews them and reaches out to you by email with custom pricing. If it helps, we set up a short call to agree the scope. Work begins once the scope is confirmed in writing.",
  },
];

const pricingSchema = graph(
  webPage({
    path: "/pricing",
    name: "Pricing | Fastex Media",
    description: "Custom pricing for every service. Pick a service and answer five quick questions.",
  }),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]),
  faqPage(faqs)
);

const notes = [
  { t: "No fixed packages", c: "You pay for what your goals need, not a bundle." },
  { t: "Ad spend stays yours", c: "Paid straight to Meta, Google or LinkedIn." },
  { t: "You own everything", c: "Accounts, data and content, always." },
];

export default function Pricing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pricingSchema }} />

      {/* ---------- HERO + BUILDER ---------- */}
      <section className="pq-hero">
        <div className="container">
          <div className="x-label">Pricing</div>
          <h1 className="pq-title">
            Custom pricing, <em className="ital">built</em> around you.
          </h1>
          <p className="pq-sub">
            Pick a service and answer five quick questions. Our team sends you a price that fits your
            goals. Want the whole team? Book a call.
          </p>

          <QuoteBuilder />

          <ul className="pq-notes">
            {notes.map((n) => (
              <li key={n.t}>
                <strong>{n.t}</strong>
                <span>{n.c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pq-faq">
        <div className="container pq-faq-inner">
          <div>
            <div className="x-label">Questions</div>
            <h2 className="x-h2">
              Before you <em className="ital">ask</em>.
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>
                  {item.q}
                  <span className="sign" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <StudioClose
        title={
          <>
            Rather just <em className="ital">talk</em>?
          </>
        }
      />
    </>
  );
}
