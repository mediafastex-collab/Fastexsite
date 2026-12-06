/**
 * Featured client work, shown as big visual panels on the homepage and as
 * case studies on /work.
 *
 * Creatives are the ones published in the Fastex Media Portfolio 2026 PDF,
 * saved as WebP in public/work/<slug>/01.webp, 02.webp ... Clients and
 * numbers here are approved for the website (RecurPost is not, and stays
 * off the site).
 *
 * `cover` picks three posts (by index into `feed`) for the homepage card.
 * `title` is written as [before, italic word, after] so the orange italic
 * accent from the portfolio can be set on one word.
 */
const imgs = (slug, n) =>
  Array.from({ length: n }, (_, i) => `/work/${slug}/${String(i + 1).padStart(2, "0")}.webp`);

export const featuredWork = [
  {
    slug: "reformiqo",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [5, 0, 4],
    client: "Reformiqo",
    sector: "ERP partner",
    channel: "Instagram",
    title: ["One visual language for an ", "ERP", " brand."],
    points: [
      "A four-week calendar of carousels and statics",
      "Hooks written for factory owners, like “Please Don’t Book a Demo”",
      "The same system reused for WhatsApp and email creatives",
    ],
    tags: ["Social media", "WhatsApp", "Email"],
    theme: "dark",
    feed: imgs("reformiqo", 9),
    // Client-story films we shot and edited for them (see shootFilms).
    films: true,
  },
  {
    slug: "11za",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [5, 8, 4],
    client: "11za",
    sector: "WhatsApp API platform",
    channel: "Instagram",
    title: ["Festive posts that still ", "sell", " the product."],
    points: [
      "New Year and Christmas series built around real 11za features",
      "Hinglish hooks like “Santa busy hai, 11za ready hai”",
      "Every post shows the product in action and ends in “Book a demo”",
    ],
    tags: ["Social media", "Festive series", "WhatsApp headers"],
    theme: "mint",
    feed: imgs("11za", 9),
  },
  {
    slug: "spacepartner",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [1, 2, 4],
    client: "SpacePartner",
    sector: "Coworking SaaS",
    channel: "Instagram",
    title: ["Launch feed for a ", "coworking", " operations app."],
    points: [
      "Feature-led posts written for coworking operators",
      "Phone mockups that show the real product on every post",
      "Matching sets for Instagram, WhatsApp and LinkedIn",
    ],
    tags: ["Social media", "LinkedIn", "Launch content"],
    theme: "forest",
    feed: imgs("spacepartner", 9),
  },
  {
    slug: "dream-immigration",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [5, 0, 2],
    client: "Dream Immigration",
    sector: "Study abroad",
    channel: "Instagram & Meta ads",
    title: ["Lead-gen creatives that talk like ", "parents", " do."],
    points: [
      "Hinglish hooks built around real questions families ask",
      "Each post ends in one action: check eligibility or book a call",
      "Creatives reused as Meta and click-to-WhatsApp ads",
    ],
    tags: ["Meta ads", "WhatsApp", "Social media"],
    theme: "navy",
    feed: imgs("dream-immigration", 9),
  },
  {
    slug: "qbits",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [4, 0, 8],
    client: "Qbits Energy",
    sector: "Solar inverters",
    channel: "Instagram & WhatsApp",
    title: ["A feed that sells ", "inverters", " to dealers."],
    points: [
      "A brand ambassador shoot turned into a full content library",
      "Bilingual festive posts for Diwali in Hindi and English",
      "Weekly WhatsApp broadcasts to dealer lists on 11za",
    ],
    tags: ["Social media", "Shoot", "WhatsApp"],
    stats: [
      { value: "2,758", label: "B2B contacts on 11za" },
      { value: "167", label: "campaign sends tagged by date" },
    ],
    theme: "green",
    feed: imgs("qbits", 9),
    galleries: [
      {
        kind: "strip",
        label: "WhatsApp campaigns on 11za",
        title: ["Broadcasts to the ", "right", " dealers, every week."],
        images: imgs("qbits-whatsapp", 8),
      },
    ],
  },
  {
    slug: "erpblueprint",
    // Three posts fanned on the homepage card, middle one in front.
    cover: [1, 0, 2],
    client: "ERPBlueprint",
    sector: "ERP SaaS · Launch",
    channel: "Social, ads & WhatsApp",
    title: ["A launch campaign in ", "every", " format."],
    points: [
      "A four-week social kit: carousels and statics for Instagram, Facebook and LinkedIn",
      "Meta, Google display and LinkedIn ad creatives in every size",
      "WhatsApp partner campaigns, festive posts and brochures",
    ],
    tags: ["Social media", "Meta & Google ads", "WhatsApp", "Brochures"],
    theme: "blue",
    feed: imgs("erpblueprint", 9),
    galleries: [
      {
        kind: "strip",
        label: "Carousels",
        title: ["Six carousels that ", "explain", " the product."],
        images: imgs("erpblueprint/carousels", 6),
      },
      {
        kind: "ads",
        label: "Google display ads",
        title: ["One campaign, ", "every", " size."],
        // Shown at their real pixel size, so a banner looks like a banner.
        images: [
          ["01", 300, 250],
          ["02", 300, 600],
          ["03", 160, 600],
          ["04", 336, 280],
          ["05", 970, 250],
          ["06", 728, 90],
          ["07", 320, 100],
          ["08", 320, 50],
        ].map(([n, w, h]) => ({ src: `/work/erpblueprint/ads/${n}.webp`, w, h })),
      },
      {
        kind: "strip",
        label: "Festive, WhatsApp & brochures",
        title: ["Everything a launch ", "needs", "."],
        images: imgs("erpblueprint/more", 7),
      },
    ],
  },
];

/** The LinkedIn founder case, shown with its numbers rather than a feed. */
export const founderCase = {
  slug: "heaven-green-energy",
  client: "Heaven Green Energy",
  sector: "LinkedIn · Personal brand",
  tags: ["LinkedIn", "Founder brand", "Content calendar"],
  points: [
    "Profile, banner and personal positioning refined",
    "A content calendar and a value-led posting framework",
    "More reach, better engagement and the right industry connections",
  ],
  person: "Keyur Rakholiya",
  title: ["A solar ", "founder", ", posting every week."],
  copy: "Profile, banner, content calendar and posting for the founder of Heaven Green Energy.",
  stats: [
    { value: "63.5K", label: "impressions in 30 days" },
    { value: "14.9K", label: "members reached" },
    { value: "+400", label: "new followers in 28 days" },
    { value: "8.8K", label: "total followers" },
  ],
  images: imgs("heaven-green-linkedin", 3),
};

/**
 * Every creative for the moving wall in the homepage hero, dealt round-robin
 * so neighbouring tiles come from different clients.
 */
export const creativeWall = Array.from({ length: 9 }, (_, i) =>
  featuredWork.map((w) => ({ src: w.feed[i], client: w.client }))
).flat();

/** Every case page, in the order /work shows them. */
export const allCases = [...featuredWork, { ...founderCase, theme: "founder" }];
export const caseBySlug = (slug) => allCases.find((c) => c.slug === slug);

/**
 * Films we shot and edited. These are client-story films made FOR Reformiqo
 * (a Fastex Media client) with two of Reformiqo's customers. They show our
 * video production work; they are not reviews of Fastex Media, so never
 * present them as testimonials about us.
 */
export const shootFilms = [
  {
    slug: "cowberry",
    brand: "Cowberry Organics",
    madeFor: "Reformiqo",
    title: ["A team you can ", "fully trust", " and rely on."],
    speaker: "Nain Rampuria, Senior Brand Executive",
    duration: "1:46",
    src: "/videos/films/cowberry.mp4",
    poster: "/videos/films/cowberry.webp",
  },
  {
    slug: "panchhi",
    brand: "Panchhi Fashion",
    madeFor: "Reformiqo",
    title: ["Every report we need, ", "one click", " away."],
    speaker: "Rohit Goyani, Co-founder",
    duration: "2:27",
    src: "/videos/films/panchhi.mp4",
    poster: "/videos/films/panchhi.webp",
  },
];

/**
 * Meta ad results, straight from the clients' Ads Manager. The images are
 * crops of the campaign table only (no account IDs or profile photos), with
 * the Results and Cost per result columns highlighted. Every number here is
 * read off those screenshots; do not round them up or combine reach across
 * campaigns (reach can overlap).
 */
export const adResults = [
  {
    client: "Reformiqo",
    sector: "ERP partner · Lead forms",
    campaign: "Two Meta lead-form campaigns",
    period: "Last 30 days · 6 Nov to 5 Dec 2026",
    // Screenshot to come: add `image`, `w` and `h` once the edited crop is in public/work/ads.
    stats: [
      { value: "15", label: "form leads in 30 days" },
      { value: "₹194.23", label: "per lead, best campaign" },
      { value: "₹100", label: "daily budget per campaign" },
    ],
  },
  {
    client: "The Bio Cutlery",
    sector: "Sustainable packaging · B2B",
    campaign: "One B2B lead campaign",
    period: "Last 30 days · 7 Jul to 5 Aug 2025",
    image: "/work/ads/bio-cutlery.webp",
    w: 2557,
    h: 189,
    stats: [
      { value: "433", label: "conversations started" },
      { value: "₹12.68", label: "per conversation" },
      { value: "18,522", label: "people reached" },
    ],
  },
  {
    client: "Macj",
    display: "MAC J",
    sector: "Surat · B2B and B2C",
    campaign: "Two campaigns, launched 8 Jul 2025",
    period: "8 Jul to 20 Jul 2025",
    image: "/work/ads/macj.webp",
    w: 2506,
    h: 276,
    stats: [
      { value: "105", label: "conversations in 12 days" },
      { value: "₹42.61", label: "per conversation (B2C)" },
      { value: "28,772", label: "people reached (B2C)" },
    ],
  },
];

/**
 * The homepage "Selected work" rail: founders and brands together, in the
 * order the team chose. Kriya opens, Keyur sits in the middle, Krupa closes.
 * MAC J and The Bio Cutlery are Meta ads clients, shown as sponsored posts.
 * Founder cards use only what the client sheet says, plus Keyur's real
 * LinkedIn numbers from the Heaven Green Energy case.
 */
const founderPhoto = (file) => `/assets/clients/founders/${file}`;
const founderTags = ["LinkedIn personal brand", "Founder positioning"];
const bySlug = (slug) => featuredWork.find((w) => w.slug === slug);

/** A Meta ads card for the rail: the brand in a sponsored-post frame, no numbers. */
const adCard = (client, line, theme, tags) => {
  const r = adResults.find((x) => x.client === client);
  return {
    ads: true,
    slug: `ads-${client}`,
    client: r.display || client,
    logo: client,
    line,
    tags,
    theme,
    href: "/work#ad-results",
  };
};

export const railWork = [
  {
    person: true,
    name: "Kriya Doshi",
    role: "Founder, Thinkyoung",
    photo: founderPhoto("kriya-doshi.webp"),
    line: "A LinkedIn presence that reaches the people Thinkyoung is for.",
    tags: founderTags,
    href: "/work#founders",
  },
  bySlug("qbits"),
  bySlug("11za"),
  bySlug("reformiqo"),
  bySlug("spacepartner"),
  {
    person: true,
    name: "Keyur Rakholiya",
    role: "Founder, Heaven Green Energy",
    photo: founderPhoto("keyur-rakholiya.webp"),
    line: "A solar founder, posting every week.",
    stats: founderCase.stats.slice(0, 2),
    href: `/work/${founderCase.slug}`,
  },
  bySlug("dream-immigration"),
  bySlug("erpblueprint"),
  adCard("Macj", "Meta ads that start real conversations with buyers.", "macj", ["Meta ads", "B2B & B2C", "Lead campaigns"]),
  adCard("The Bio Cutlery", "Meta ads that bring in B2B enquiries.", "bio", ["Meta ads", "B2B leads", "Conversations"]),
  {
    person: true,
    name: "Krupa Dalal",
    role: "Founder",
    photo: founderPhoto("krupa-dalal.webp"),
    line: "A personal brand that shows clearly what Krupa stands for.",
    tags: founderTags,
    href: "/work#founders",
  },
];
