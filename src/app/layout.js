import Script from "next/script";
import { Inter } from "next/font/google";
import { founder } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/*
 * The headline face (Newsreader) loads in src/app/(site)/layout.js, not here,
 * so the campaign landing pages, which keep Outfit, never download it.
 */

const DESCRIPTION =
  "Digital marketing agency in India, based in Surat: brand building with content, social media, Meta and Google ads, video, B2B lead generation and founder personal branding, measured on leads.";

const TITLE = "Digital Marketing & Lead Generation Agency in India | Fastex Media";

const OG_IMAGE = {
  url: "/og/fastex-media-2026.jpg",
  width: 1200,
  height: 630,
  alt: "Fastex Media: full-service marketing and lead generation agency",
  type: "image/jpeg",
};

export const metadata = {
  title: {
    default: TITLE,
    template: "%s",
  },
  description: DESCRIPTION,
  metadataBase: new URL("https://www.fastexmedia.com/"),
  applicationName: "Fastex Media",
  authors: [{ name: "Fastex Media", url: "https://www.fastexmedia.com" }],
  creator: "Fastex Media",
  publisher: "Fastex Media",
  category: "Business",
  alternates: {
    canonical: "/",
    // Single-language site serving a worldwide audience.
    languages: { "x-default": "/", en: "/" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.fastexmedia.com/",
    siteName: "Fastex Media",
    type: "website",
    locale: "en",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    site: "@shahaagamn",
    creator: "@shahaagamn",
    images: ["/og/fastex-media-2026.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport = {
  themeColor: "#fbfaf8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const SITE = "https://www.fastexmedia.com";

/**
 * Google Analytics 4.
 *
 * This property was only ever tagged on the previous static site, which now
 * lives on at fastex-media-june.pages.dev and gets almost no traffic. The
 * live site carried no tag at all, which is why GA4 reported a single user
 * against the old site's page title while Cloudflare counted real visits.
 *
 * `afterInteractive` is the documented default: loaded client-side once
 * hydration has started, so it never blocks first paint.
 */
const GA_ID = "G-94FNJYMMZD";

/**
 * Microsoft Clarity: heatmaps and session recordings. Same loading strategy
 * as GA4, so it never delays first paint.
 */
const CLARITY_ID = "z18gij6l0x";

/**
 * Site-wide graph. Organization and WebSite carry stable @id values so the
 * per-page schema on service, industry and about pages can reference the same
 * entities instead of redeclaring them.
 */
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE}/#organization`,
      name: "Fastex Media",
      alternateName: "Fastex Media Agency",
      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE}/og/fastex-media-2026.jpg`,
      description:
        "Full-service marketing agency for SMBs and growing brands. Social media marketing, performance ads on Meta and Google, AI video production, B2B lead generation on LinkedIn, cold email and WhatsApp, personal branding and website development.",
      slogan: "Design. Scale. Dominate.",
      foundingDate: "2025-06",
      founder: { "@id": `${SITE}/#aagam-shah` },
      email: "hello@fastexmedia.com",
      telephone: "+91-9328680929",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Kalp Business Center, Citylight",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "395007",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        ...["Surat", "Ahmedabad", "Vadodara", "Mumbai", "Pune", "Bengaluru", "Delhi NCR", "Hyderabad"].map(
          (name) => ({ "@type": "City", name })
        ),
        { "@type": "Place", name: "Worldwide" },
      ],
      knowsAbout: [
        "Social media marketing",
        "Performance marketing",
        "Facebook and Instagram advertising",
        "Google Ads",
        "AI video production",
        "B2B lead generation",
        "LinkedIn lead generation",
        "Cold email outreach",
        "WhatsApp Business API marketing",
        "Personal branding",
        "Website development",
        "Shopify store development",
        "Founder personal branding",
        "Brand building",
        "Content marketing",
        "SaaS marketing",
        "Solar marketing",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@fastexmedia.com",
        telephone: "+91-9328680929",
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
      sameAs: [
        "https://www.linkedin.com/company/fastex-media-agency/",
        "https://www.instagram.com/fastexmedia_/",
        "https://x.com/shahaagamn",
      ],
    },
    {
      /**
       * A named author the engines can resolve.
       *
       * Answer engines weight content that has an identifiable person behind
       * it, and the articles cite this @id rather than the company, so the
       * writing attaches to a human with a verifiable profile.
       *
       * No SearchAction on the WebSite node below: the site has no search
       * page, and declaring one would advertise a capability that does not
       * exist.
       */
      "@type": "Person",
      "@id": `${SITE}/#aagam-shah`,
      name: founder.name,
      givenName: "Aagam",
      familyName: "Shah",
      jobTitle: founder.role,
      description:
        "Founder of Fastex Media. Builds multi-channel B2B outbound systems across performance marketing, LinkedIn, WhatsApp and cold email.",
      image: `${SITE}${founder.photo}`,
      url: `${SITE}/about/`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: [
        "B2B lead generation",
        "Cold email deliverability",
        "LinkedIn outbound",
        "WhatsApp Business API marketing",
        "Performance marketing",
        "Appointment setting",
      ],
      sameAs: [founder.linkedin, founder.x],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Fastex Media",
      description:
        "Full-service marketing agency: social media, ads, video, lead generation and personal branding, measured on leads.",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema),
          }}
        />
      </head>
      <body>
        {/* Site chrome (nav, footer, scroll reveals) lives in (site)/layout.js
            so campaign landing pages in (landing) can render without it. */}
        {children}

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>

        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      </body>
    </html>
  );
}
