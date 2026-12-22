import Link from "next/link";
import { industries } from "@/data/industries";
import { locations } from "@/data/locations";
import { pillars } from "@/data/services";
import { site, socials } from "@/data/site";
import SocialIcon from "@/components/SocialIcon";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container footer-content">
        <div className="footer-brand">
          <Link href="/" className="logo footer-logo">
            Fastex Media.
          </Link>
          <p className="footer-blurb">
            A full-service marketing agency. Social media, ads, video, lead
            generation, personal brands and websites, run as one system and measured on
            leads.
          </p>

          <div className="social-row">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>

          <a href={site.brochure} download="Fastex-Media-Brochure.pdf" className="footer-brochure">
            Download our brochure <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h4>Services</h4>
            {pillars.map((pillar) => (
              <Link key={pillar.key} href={pillar.href}>
                {pillar.title}
              </Link>
            ))}
          </div>

          <div className="link-group">
            <h4>Industries</h4>
            {industries.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                {industry.name}
              </Link>
            ))}
          </div>

          <div className="link-group">
            <h4>Company</h4>
            <Link href="/work">Case Studies</Link>
            <Link href="/founders">Founder Brands</Link>
            <Link href="/ai-videos">AI Videos</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="link-group">
            <h4>Contact</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: "1rem" }}
            >
              Surat, Gujarat, India
            </a>
          </div>
        </div>
      </div>

      <nav className="footer-cities" aria-label="Cities we serve">
        <Link href="/digital-marketing-agency">Digital marketing agency in India</Link>
        {locations.map((l) => (
          <Link key={l.slug} href={`/digital-marketing-agency/${l.slug}`}>
            {l.city}
          </Link>
        ))}
      </nav>

      <div className="footer-bottom">
        <p>
          Copyright &copy; {currentYear} Fastex Media. All rights reserved.
          Built for growth.
        </p>
        <nav className="footer-legal" aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
