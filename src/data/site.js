export const site = {
  name: "Fastex Media",
  url: "https://www.fastexmedia.com",
  email: "hello@fastexmedia.com",
  phone: "+91 9328680929",
  phoneHref: "tel:+919328680929",

  /**
   * The booking calendar every "Book a Call" button opens.
   *
   * Single source of truth: change it here and every CTA on the site
   * follows. The IT/AI landing page deliberately keeps its own campaign
   * calendar in landing.js, so it is not driven by this value.
   */
  booking: "https://cal.id/fastexmedia/discovery-call-with-aagam",
  founded: "June 2025",
  /** The company brochure (our portfolio deck) offered for download. */
  brochure: "/fastex-media-brochure.pdf",
  address: "Kalp Business Center, Citylight, Surat, Gujarat 395007",
  mapsUrl: "https://maps.google.com/?q=Kalp%20Business%20Center%2C%20Citylight%2C%20Surat%2C%20Gujarat",
};

export const founder = {
  name: "Aagam Shah",
  role: "Founder",
  photo: "/assets/aagam-shah.jpg",
  linkedin: "https://www.linkedin.com/in/shahaagam/",
  x: "https://x.com/shahaagamn",
};

/** `icon` keys map to the inline marks in <SocialIcon>. */
export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fastex-media-agency/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fastexmedia_/",
    icon: "instagram",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/shahaagamn",
    icon: "x",
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=919328680929&text&type=phone_number&app_absent=0",
    icon: "whatsapp",
  },
];
