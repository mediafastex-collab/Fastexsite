import Link from "next/link";
import { pillars } from "@/data/services";
import { BRANDS_SERVED } from "@/data/clients";
import { railWork, shootFilms } from "@/data/work";
import { aiVideos } from "@/data/aiVideos";
import ClientMarquee from "@/components/ClientMarquee";
import ReelStage from "@/components/ReelStage";
import StudioHero from "@/components/studio/StudioHero";
import WorkRail from "@/components/studio/WorkRail";
import ScrollText from "@/components/studio/ScrollText";
import ServiceList from "@/components/studio/ServiceList";
import StudioClose from "@/components/studio/StudioClose";
import FilmCards from "@/components/studio/FilmCards";
import QuietCost from "@/components/studio/QuietCost";

/**
 * The homepage, designed like a studio site: few things on screen at once,
 * large type, real work at large size, and motion that responds to the
 * visitor. Styles live under "STUDIO HOME" at the end of globals.css.
 */

/** Creatives for the hero fan, with Kriya (personal branding) beside Qbits in the middle. */
const heroCards = [
  "/work/reformiqo/01.webp",
  "/work/qbits/dilip-joshi-hybrid.webp",
  "/assets/clients/founders/kriya-doshi.webp",
  "/work/11za/09.webp",
  "/work/spacepartner/03.webp",
];

/** The homepage strip under "Why Fastex": one real number, then what we do. */
const whyStats = [
  { value: BRANDS_SERVED, label: "Brands served" },
  { value: "Trust", label: "Brand building", word: true },
  { value: "Leads", label: "Consistent lead generation", word: true },
  { value: "Content", label: "Content creation", word: true },
];

/** A real piece of work behind each service. */
const pillarVideo = {
  "video-production": "/videos/films/cowberry-loop.mp4",
};
const pillarImage = {
  "social-media-marketing": "/work/11za/06.webp",
  "performance-marketing": "/work/dream-immigration/05.webp",
  "video-production": "/videos/films/cowberry-loop.webp",
  "lead-generation": "/work/qbits-whatsapp/02.webp",
  "personal-branding": "/assets/clients/founders/kriya-doshi.webp",
};

export default function Home() {
  return (
    <>
      <StudioHero
        cards={heroCards}
        stars={{
          "/work/qbits/dilip-joshi-hybrid.webp": "ft. Dilip Joshi",
          "/assets/clients/founders/kriya-doshi.webp": "UGC Creator · Surat",
        }}
      />

      <ClientMarquee />

      <WorkRail items={railWork} />

      {/* ---------- STATEMENT ---------- */}
      <section className="xs">
        <div className="container">
          <div className="x-label">Why Fastex</div>
          <ScrollText
            text="Most brands hire one agency for content, another for ads and a freelancer for outreach. We run all of it as one team, and measure every part on the leads it brings."
            accent={["one", "team", "leads"]}
          />
          <dl className="xs-stats">
            {whyStats.map((s) => (
              <div key={s.label}>
                <dt className={s.word ? "is-word" : undefined}>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="xv">
        <ServiceList
          head={
            <div className="xv-head">
              <div className="x-label">What we do</div>
              <h2 className="x-h2">
                Five services. <em className="ital">One</em> system.
              </h2>
            </div>
          }
          items={pillars.map((p) => ({ ...p, image: pillarImage[p.key], video: pillarVideo[p.key] }))}
        />
      </section>

      {/* ---------- COST OF STAYING QUIET ---------- */}
      <QuietCost />

      {/* ---------- SHOOT & EDIT ---------- */}
      <section className="fs">
        <div className="container fs-inner">
          <div className="fs-copy">
            <div className="x-label">Video production · Shoot &amp; edit</div>
            <h2 className="x-h2">
              Films we <em className="ital">shot</em> and edited.
            </h2>
            <p>
              Client story films for Reformiqo, with two of their customers. Script, shoot, edit,
              subtitles and motion graphics, all by our team.
            </p>
          </div>
          <FilmCards films={shootFilms} />
        </div>
      </section>

      {/* ---------- AI VIDEOS ---------- */}
      <ReelStage
        videos={aiVideos}
        label="Video production · New"
        heading="Stories, set in motion."
        intro="2D and 3D AI animation for brands, made with AI and finished by people."
      >
        <Link href="/ai-videos" className="rs-more">
          Explore AI videos <span aria-hidden="true">→</span>
        </Link>
      </ReelStage>

      {/* ---------- CLOSING ---------- */}
      <StudioClose />
    </>
  );
}
