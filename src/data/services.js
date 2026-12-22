/**
 * Single source of truth for the service line-up.
 *
 * `services` holds every service page (/services/[slug]). The site presents
 * them as six pillars (`pillars`, below): Lead Generation is a hub page with
 * LinkedIn, WhatsApp and cold email as its channels (`parent`), and Video
 * Production lives at /ai-videos rather than under /services.
 *
 * Creator & Influencer Marketing is planned as another pillar but is not
 * published yet: add it here once there is a campaign to show.
 */

export const services = [
  {
    num: "01",
    slug: "social-media-marketing",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "the obvious choice",
      "proof, personality and useful content",
    ],
    navLabel: "Social Media Marketing",
    title: "Social Media Marketing",
    h1: "Social media that makes you the obvious choice before anyone enquires.",
    metaTitle: "Social Media Marketing Agency: Instagram, LinkedIn & Facebook | Fastex Media",
    metaDescription:
      "Social media marketing for growing brands on Instagram, Facebook, LinkedIn and YouTube. Content strategy, reels, carousels and weekly publishing that build trust and bring enquiries.",
    keywords: [
      "social media marketing agency",
      "instagram marketing agency",
      "social media management services",
      "b2b social media marketing agency",
      "linkedin content agency",
      "content marketing agency india",
    ],
    summary:
      "Content on Instagram, Facebook, LinkedIn and YouTube that makes your brand the obvious choice when a customer starts looking.",
    detail:
      "Before anyone calls you, they look you up. They scroll your Instagram, read your LinkedIn and check your last few posts. We build the content engine that shapes what they find: proof, personality and useful content, planned around your customers and published every week, on the platforms where they actually spend time.",
    problem: {
      heading: "Your customer checks you out long before they contact you.",
      body: "By the time an enquiry arrives, the customer has already looked you up. If the last post is four months old and the feed is festival greetings, you have answered a question they were quietly asking. Most business accounts post often and say nothing.",
      points: [
        "Festival posts and office photos where your expertise should be",
        "No proof: no client stories, results or behind-the-scenes",
        "A feed that goes quiet for months whenever work gets busy",
        "The same post copied to every platform, made for none of them",
      ],
    },
    deliverables: [
      "Brand positioning, content pillars and a monthly content calendar",
      "Reels, short videos, carousels and static posts",
      "Platform-native content for Instagram, Facebook, LinkedIn and YouTube",
      "Captions, hashtags and a design system that looks like you",
      "Community management: comments, DMs and engagement",
      "Monthly reporting on reach, followers, saves and enquiries",
    ],
    faqs: [
      {
        q: "Which platforms should we be on?",
        a: "Not all of them. For most consumer and local brands Instagram carries the weight, with Facebook alongside. For B2B it is usually LinkedIn. We pick one or two where your customers demonstrably spend time and do those properly, rather than posting badly everywhere.",
      },
      {
        q: "How long before social media brings enquiries?",
        a: "Usually three to six months before organic content contributes meaningfully, and it compounds after that. It is slower than ads and cheaper over time. If you need enquiries this month, pair it with performance ads rather than waiting on it.",
      },
      {
        q: "Do you shoot the content or do we?",
        a: "Both work. We script, design and edit; reels can come from footage your team shoots on a phone with our shot list, from a shoot day, or from our AI video team. We will suggest the mix that fits your budget and how often you want to post.",
      },
      {
        q: "How do you measure something this indirect?",
        a: "Honestly. We track reach, follower quality, saves, shares, profile visits and the enquiries that mention your content, plus a question on your sales calls asking how they found you. Anyone claiming precise revenue attribution for organic social is guessing with more confidence than the data supports.",
      },
    ],
  },

  {
    num: "02",
    slug: "performance-marketing",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "leads and sales, not clicks",
      "Facebook, Instagram and Google",
      "the customers worth winning",
    ],
    navLabel: "Performance Ads",
    title: "Performance Ads",
    h1: "Facebook, Instagram and Google ads measured in leads, not likes.",
    metaTitle: "Performance Marketing Agency: Meta & Google Ads | Fastex Media",
    metaDescription:
      "Performance marketing on Facebook, Instagram and Google Ads, plus LinkedIn Ads for B2B. Campaigns built around cost per lead, booked calls and sales, not clicks or reach.",
    keywords: [
      "performance marketing agency",
      "facebook and instagram ads agency",
      "google ads agency",
      "meta ads agency india",
      "b2b performance marketing agency",
      "linkedin ads agency",
    ],
    summary:
      "Paid ads on Facebook, Instagram and Google, plus LinkedIn for B2B, built around leads and sales, not clicks or impressions.",
    detail:
      "Each platform does a different job. Google catches people already searching for what you sell. Facebook and Instagram create demand with creative people stop for, and retarget everyone who showed interest. LinkedIn reaches the exact job titles a B2B deal needs. We plan them together, test creative every week, and move budget to whatever brings the customers worth winning.",
    problem: {
      heading: "Most ad budgets are optimised for the wrong number.",
      body: "Platforms optimise for what they can see: clicks, reach, form fills. None of those pay salaries. When reporting stops at likes and lead volume, spend drifts towards the cheapest audiences and the weakest leads, and nobody notices until sales asks where the good ones went.",
      points: [
        "Cost per lead falling while cost per sale quietly rises",
        "The same tired creative running for months until results fade",
        "Boosted posts instead of campaigns built around a real offer",
        "No feedback from sales or the CRM, so the algorithm never learns what a good lead looks like",
      ],
    },
    deliverables: [
      "Audience, offer and funnel plan across platforms",
      "Facebook and Instagram (Meta) ads: lead forms, WhatsApp and website campaigns",
      "Google Ads: Search, Performance Max and YouTube",
      "LinkedIn Ads for B2B decision-makers",
      "Ad creative, copy and landing pages, tested every week",
      "Pixel, conversion tracking and CRM feedback set up",
      "Reporting on cost per lead, booked calls and sales",
    ],
    faqs: [
      {
        q: "Which platform should we start with?",
        a: "Wherever your customers already are and how they buy. If people search for what you sell, Google usually comes first. If you need to create demand or sell something visual, Facebook and Instagram. If a sale needs a specific job title to sign, LinkedIn. We recommend one or two to start and add more once they pay back.",
      },
      {
        q: "What budget do we need to start?",
        a: "Enough to gather signal inside a reasonable window. That differs by platform and market: LinkedIn needs far more per lead than Meta, for example. We will tell you on the strategy call what a sensible test budget looks like for your goal, and whether your money would work harder in another channel first.",
      },
      {
        q: "Why report on leads and sales instead of clicks?",
        a: "Because clicks and reach are the numbers easiest to make look good. Doubling form fills while halving lead quality is a straightforward thing to do by accident. We connect your CRM or sales feedback to campaign reporting, so the target is a real lead, a booked call or a sale.",
      },
      {
        q: "Do you run the ads on our accounts or yours?",
        a: "Yours. You own the ad accounts, the pixel data and the audience lists. If the engagement ends, none of it leaves with us, a policy we hold because the opposite is common enough to be worth stating.",
      },
      {
        q: "How long before performance stabilises?",
        a: "Expect four to six weeks of learning and creative testing before cost per lead settles, and longer in markets with small audiences. Anyone quoting a stable cost per acquisition in week one is describing a spreadsheet, not a campaign.",
      },
    ],
  },

  {
    num: "04",
    slug: "lead-generation",
    // The hub: its own page, with LinkedIn, WhatsApp and cold email as the
    // channels under it. Clients shown are those of all three.
    children: ["linkedin-marketing", "whatsapp-marketing", "email-marketing"],
    highlights: [
      "qualified meetings in your sales calendar",
      "one system",
      "named decision-makers",
    ],
    navLabel: "Lead Generation",
    title: "Lead Generation",
    h1: "B2B lead generation that puts qualified meetings in your calendar.",
    metaTitle: "B2B Lead Generation Agency: LinkedIn, Cold Email & WhatsApp | Fastex Media",
    metaDescription:
      "B2B lead generation across LinkedIn outreach, cold email and WhatsApp marketing, run as one system that books qualified meetings with named decision-makers.",
    keywords: [
      "b2b lead generation agency",
      "lead generation services",
      "outbound lead generation",
      "appointment setting agency",
      "linkedin lead generation",
      "cold email agency",
      "whatsapp marketing agency",
    ],
    summary:
      "LinkedIn outreach, cold email and WhatsApp, run as one system that puts qualified meetings in your sales calendar.",
    detail:
      "We start with who you want to sell to, build a verified list of the people who actually sign, and reach them on the channels they answer: a researched LinkedIn conversation, a cold email that earns a reply, a WhatsApp follow-up that keeps the deal moving. Every reply is handled the same day and every qualified lead is booked straight into your calendar, so the channels work as one system instead of three tools.",
    problem: {
      heading: "More leads is easy. More meetings with buyers is not.",
      body: "Most lead generation sells volume: thousands of contacts, hundreds of messages, a spreadsheet of names nobody calls. Buyers ignore the generic pitch, replies sit unanswered for days, and the sales team stops trusting anything marketing sends them.",
      points: [
        "Lists bought by job title, with no reason to reach out now",
        "One channel doing all the work while the others sit idle",
        "Replies answered days later, after the buyer has moved on",
        "Reporting on messages sent instead of meetings booked",
      ],
    },
    deliverables: [
      "Ideal customer profile and verified account and contact lists",
      "LinkedIn outreach from warmed, human-paced profiles",
      "Cold email with domains, warm-up and deliverability handled",
      "WhatsApp Business API follow-ups, reminders and nurture",
      "Same-day reply handling, qualification and appointment setting",
      "Reporting on replies, meetings booked and pipeline",
    ],
    faqs: [
      {
        q: "Which channel works best?",
        a: "Usually a combination. LinkedIn reaches senior buyers by name, cold email scales to a larger list, and WhatsApp keeps a warm lead moving between calls. We start with the one or two that fit your buyers and add the next once the first is producing meetings.",
      },
      {
        q: "Do you just hand over a list of leads?",
        a: "No. We run the outreach, handle the replies and book qualified meetings into your calendar, with notes on who they are and why they replied. A list is where the work starts, not what we deliver.",
      },
      {
        q: "Is this only for B2B?",
        a: "Outbound lead generation works best where you sell to businesses or to high-value buyers you can name. For consumer brands we usually generate leads with performance ads and WhatsApp instead, and we will say so on the call.",
      },
      {
        q: "How soon do meetings start?",
        a: "The first two to three weeks go on research, lists and setting up domains and profiles properly. Replies usually start in the first month, and the system improves every week after that as we learn which messages and segments convert.",
      },
    ],
  },

  {
    num: "04",
    slug: "linkedin-marketing",
    parent: "lead-generation",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "named decision-makers",
      "booked straight into your sales calendar",
      "founder authority",
    ],
    navLabel: "LinkedIn Marketing",
    title: "LinkedIn Lead Generation",
    h1: "LinkedIn marketing that opens conversations with named buyers.",
    metaTitle: "B2B LinkedIn Lead Generation Agency | Fastex Media",
    metaDescription:
      "LinkedIn lead generation for B2B. Researched account lists, human outreach sequences and reply handling that book meetings with senior buyers.",
    keywords: [
      "linkedin lead generation agency",
      "b2b linkedin marketing",
      "linkedin outreach agency",
      "sales navigator lead generation",
      "linkedin personal branding for founders",
    ],
    summary:
      "Outbound to named decision-makers, researched, sequenced and booked straight into your sales calendar.",
    detail:
      "We treat LinkedIn as a database, not a feed. Accounts are defined, contacts are verified, and conversations are opened by a human-sounding sequence built on a relevant reason to reach out. Alongside it, we build founder authority, because in B2B, people buy from the person before they buy from the company.",
    problem: {
      heading: "Connection requests are not a pipeline.",
      body: "The default LinkedIn playbook is to connect with everyone, pitch on acceptance and measure success in connection count. Senior buyers have seen that message several hundred times. It gets ignored, and it costs you the account for the next twelve months.",
      points: [
        "Automated pitches sent within seconds of a connection being accepted",
        "Lists built on job title alone, with no trigger or reason to reach out now",
        "A founder profile that reads like a CV instead of a point of view",
        "Replies arriving with nobody assigned to answer them the same day",
      ],
    },
    deliverables: [
      "Account and contact list building from your ICP",
      "Sales Navigator research and trigger-based segmentation",
      "Connection, conversation and follow-up sequences",
      "Founder profile positioning and ghostwritten posts",
      "Objection handling and qualification framework",
      "Appointment setting and CRM handover",
    ],
    faqs: [
      {
        q: "Do you post from our founder's profile or a company page?",
        a: "Both, with different jobs. The founder profile carries point of view and earns the reach. Personal profiles consistently out-perform company pages. The company page carries proof, case studies and product substance for the buyer who checks you out afterwards.",
      },
      {
        q: "Is automated outreach against LinkedIn's terms?",
        a: "Aggressive automation risks restriction, so we work within human-rate limits from warmed profiles rather than blasting from tools that trip detection. Volume is deliberately capped. The trade-off is fewer touches at meaningfully higher reply rates.",
      },
      {
        q: "Who writes the founder's posts?",
        a: "We do, from structured interviews with your founder, and it stays in their voice. Nothing publishes without approval. The raw material is what they already know: the posts that work are the opinions they have on a Tuesday, written down properly.",
      },
      {
        q: "What reply rate should we expect?",
        a: "On a well-researched list with a genuine trigger, healthy is 15 to 25% reply and roughly a third of those converting to a conversation. Anyone quoting far above that is either counting auto-replies or working a very small, very warm list.",
      },
    ],
  },

  {
    num: "04",
    slug: "whatsapp-marketing",
    parent: "lead-generation",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "Official WhatsApp Business API",
      "never lets an enquiry go cold",
    ],
    navLabel: "WhatsApp Marketing",
    title: "WhatsApp Marketing",
    h1: "WhatsApp marketing where B2B deals actually move.",
    metaTitle: "B2B WhatsApp Business API Marketing | Fastex Media",
    metaDescription:
      "Official WhatsApp Business API marketing for B2B. Instant enquiry response, distributor broadcasts and follow-up journeys that stop leads going cold.",
    keywords: [
      "whatsapp marketing agency",
      "whatsapp business api",
      "b2b whatsapp marketing",
      "whatsapp lead follow up",
      "distributor broadcast whatsapp",
    ],
    summary:
      "Official WhatsApp Business API journeys for B2B enquiry response, distributor networks and pipeline follow-up.",
    detail:
      "In most B2B markets (manufacturing, industrial, logistics, real estate, professional services), WhatsApp is where the deal actually moves. We set it up properly: verified business account, approved templates, and automated follow-up that never lets an enquiry go cold.",
    problem: {
      heading: "The enquiry came in on WhatsApp and nobody followed up.",
      body: "Most B2B teams already run WhatsApp, from personal numbers, with no templates, no routing and no record. Deals sit unanswered over a weekend, follow-up depends on whether a salesperson remembers, and when someone leaves, the conversation history leaves with them.",
      points: [
        "Enquiries landing on personal numbers with no visibility for the team",
        "Response times measured in days, when the buyer expected minutes",
        "No structured follow-up after a catalogue or quotation is sent",
        "Conversation history walking out of the door with a salesperson",
      ],
    },
    deliverables: [
      "Business verification and API onboarding",
      "Approved message templates for B2B use cases",
      "Instant enquiry response and lead-capture flows",
      "Dealer, distributor and partner broadcast systems",
      "CRM sync and reply routing to your sales team",
      "Opt-in management and compliance controls",
    ],
    faqs: [
      {
        q: "Is this compliant, or is it spam?",
        a: "It runs on the official WhatsApp Business API with opt-in contacts, approved templates and clear opt-outs. We do not scrape numbers or buy lists. Sending unsolicited bulk messages gets the number banned, which is a good reason not to do it beyond the obvious one.",
      },
      {
        q: "What does WhatsApp itself charge?",
        a: "Meta bills per conversation, and rates vary by country and category. It is billed to your account at cost. We do not mark it up. For most B2B clients it is a small line next to the value of one recovered deal.",
      },
      {
        q: "Can it connect to our CRM?",
        a: "Yes. Conversations sync so your team sees history against the contact record, and replies route to the right owner. If you have no CRM, we will say so plainly: this works far better with one, and we can help you pick a simple one.",
      },
      {
        q: "Will this replace our sales calls?",
        a: "No. It gets you answering in minutes instead of days, keeps quotations and samples moving, and stops enquiries dying between calls. The call still closes the deal.",
      },
    ],
  },

  {
    num: "04",
    slug: "email-marketing",
    parent: "lead-generation",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "reaches the inbox",
      "replies from senior buyers",
      "Deliverability is the whole game",
    ],
    navLabel: "Email Marketing",
    title: "Cold Email Marketing",
    h1: "Cold email marketing that reaches the inbox and earns replies.",
    metaTitle: "B2B Cold Email Marketing Agency | Fastex Media",
    metaDescription:
      "B2B cold email marketing built on deliverability. Dedicated domains, verified data and research-led sequences that reach senior buyers and get replies.",
    keywords: [
      "cold email agency",
      "b2b email marketing agency",
      "email deliverability agency",
      "cold outreach lead generation",
      "b2b lead generation email",
    ],
    summary:
      "Cold outbound infrastructure and lifecycle email that reaches the inbox and earns replies from senior buyers.",
    detail:
      "Deliverability is the whole game. We build the sending infrastructure first (domains, authentication, warm-up, volume discipline), then layer in research-led copy that reads like it was written for one company, because it was.",
    problem: {
      heading: "Your email is not being ignored. It is not being delivered.",
      body: "Most failed cold email is a deliverability problem wearing a copywriting costume. Teams send high volume from the primary domain, skip authentication, buy an unverified list, and conclude that email is dead. The messages went to spam, and the domain reputation went with them.",
      points: [
        "Volume sent from the company's main domain, putting normal mail at risk",
        "SPF, DKIM and DMARC missing or misconfigured",
        "Unverified lists producing bounce rates that trigger filtering",
        "The same message to a CFO and a plant head, personalised with a first name",
      ],
    },
    deliverables: [
      "Domain, SPF/DKIM/DMARC and inbox warm-up setup",
      "Verified data sourcing and list hygiene",
      "Segmented sequences with account-level personalisation",
      "Nurture tracks for long B2B evaluation cycles",
      "Reply, meeting and deliverability reporting",
      "Ongoing inbox placement monitoring",
    ],
    faqs: [
      {
        q: "Will this put our main domain at risk?",
        a: "Not if it is done properly. We never send volume from your primary domain. We buy and configure separate sending domains, authenticate them, warm them gradually and cap daily volume per mailbox. Your corporate domain keeps its reputation for the mail your team actually sends.",
      },
      {
        q: "How soon can sending start?",
        a: "Infrastructure and warm-up take two to three weeks before meaningful volume. That wait is the thing that makes the channel work: sending hard from a cold domain lands you in spam permanently, and no copy recovers from that.",
      },
      {
        q: "Where does the data come from?",
        a: "Licensed data providers, verified and cleaned before sending, then re-verified on a rolling basis. We do not scrape. Bounce rate is the fastest way to destroy deliverability, so list hygiene is a continuous job rather than a one-off purchase.",
      },
      {
        q: "Is cold email legal?",
        a: "B2B cold email to a business address is permitted in most markets, with conditions. GDPR (EU/UK), CAN-SPAM (US), CASL (Canada) and the Australian Spam Act all require clear sender identification, a real physical address and a working opt-out. We include all three, and we segment sending by jurisdiction. CASL in particular needs consent for most Canadian recipients, so we scope that separately. Tell us which markets you sell into and we will confirm what applies.",
      },
    ],
  },
  {
    num: "05",
    slug: "personal-branding",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "the right audience",
      "positions them clearly in their market",
      "in your voice",
    ],
    navLabel: "Personal Brand Building",
    title: "Personal Brand Building",
    h1: "Personal brand building that makes the right people know your name.",
    metaTitle: "Personal Branding Agency in India for Founders & CEOs | Fastex Media",
    metaDescription:
      "Personal branding agency for founders, CEOs and business leaders in India. We build your brand on LinkedIn and Instagram: positioning, profile, and posts and reels in your own voice.",
    keywords: [
      "personal branding agency",
      "founder personal branding",
      "linkedin personal branding agency",
      "instagram personal branding",
      "personal branding for founders",
      "linkedin ghostwriting for founders",
      "personal branding agency in india",
      "how to build a personal brand",
      "personal branding for ceo",
      "founder brand building",
    ],
    summary:
      "A LinkedIn and Instagram presence for founders and leaders that connects them with the right audience and positions them clearly in their market.",
    detail:
      "People buy from people, and most of them look the founder up first. We turn what you already know into a clear position, then show it where your audience is: LinkedIn for buyers, partners and hires, Instagram for reach and personality through reels and stories. Everything is made in your voice, so the right people find you, follow you and start the conversation.",
    problem: {
      heading: "Your expertise is real. Online, nobody can see it.",
      body: "Most founders know more about their market than anyone they compete with, and their LinkedIn shows a job title while their Instagram shows last year's holiday. The people they want to reach, customers, partners, hires and investors, look them up and find nothing worth remembering.",
      points: [
        "A profile that reads like a CV instead of a point of view",
        "Posting in bursts, then going quiet for months when work gets busy",
        "Generic content that could have come from any founder in any industry",
        "Followers that grow in number but not in relevance",
      ],
    },
    deliverables: [
      "Positioning: what you stand for and who it is for",
      "LinkedIn profile rewrite, from headline and banner to featured section",
      "Instagram profile, highlights and a look that is recognisably yours",
      "Content pillars drawn from structured interviews with you",
      "LinkedIn posts and carousels, Instagram reels and stories, in your voice",
      "Engagement routines that put you in front of the right audience",
      "Monthly review of reach, profile visits, followers and conversations started",
    ],
    faqs: [
      {
        q: "Will the posts sound like me?",
        a: "They should, and that is the point. Everything starts from interviews with you, so the opinions and the stories are yours. We do the writing and the discipline of publishing; you approve every post before it goes out.",
      },
      {
        q: "How much of my time does it take?",
        a: "Around an hour or two a month once it is running: an interview session, plus a few minutes approving posts. The first month asks a little more while we settle your positioning and rewrite the profile.",
      },
      {
        q: "Is this the same as your LinkedIn lead generation?",
        a: "No. Lead generation opens conversations with named buyers through outreach from your company. Personal branding builds your own reputation, the one those buyers find when they look you up. They work well together, and they work on their own.",
      },
      {
        q: "LinkedIn or Instagram: which one do I need?",
        a: "It depends on who you want to reach. If your buyers, partners and hires are professionals, LinkedIn comes first. If you sell to consumers, build a community or want reach beyond your industry, Instagram earns its place. Many founders do both, with different content for each.",
      },
      {
        q: "How long before it makes a difference?",
        a: "Expect two to three months before the profile and the posting rhythm start drawing the right people in, and more after that. Personal brands compound; the founders who see the most from it are the ones who keep going.",
      },
    ],
  },
  {
    num: "06",
    slug: "website-development",
    // Phrases marked with <Hl> wherever this service's copy appears.
    highlights: [
      "turn clicks into enquiries and sales",
      "every ad rupee can be measured",
      "leads and sales, not clicks",
    ],
    navLabel: "Website Development",
    title: "Website Development",
    eyebrow: "Website development for growing brands",
    h1: "A website built to bring business, not just visits.",
    metaTitle: "Website Development: Shopify & Custom Websites | Fastex Media",
    metaDescription:
      "Shopify stores and custom websites built to turn clicks into enquiries and sales. Landing pages, redesign, tracking and WhatsApp/CRM integration by Fastex Media, Surat.",
    keywords: [
      "website development agency",
      "shopify store development",
      "custom website development",
      "landing page design agency",
      "website redesign agency",
      "website development company in surat",
      "conversion focused website",
    ],
    summary:
      "Shopify stores and custom websites built to turn clicks into enquiries and sales, not just to look good. Landing pages, redesigns, tracking and WhatsApp/CRM integration included, so every ad rupee can be measured.",
    detail:
      "Ours are built like your best salesperson: clear offer, fast load, one obvious next step, and tracking on every enquiry. Whether you sell on Shopify or need a fully custom build, we design around the same thing we run your ads for: leads and sales, not clicks.",
    problem: {
      heading: "Most websites are brochures.",
      body: "They look fine and sell nothing. The offer is buried, the page is slow on a phone, the enquiry form goes nowhere, and nobody can say which ad brought the visitor who did get in touch.",
      points: [
        "A site that looks dated next to the brands you compete with",
        "Pages that load slowly on real phones, not just on a desktop",
        "A mobile experience that loses visitors before they enquire",
        "No pixel or conversion tracking, so ad spend cannot be measured",
      ],
    },
    offerings: [
      {
        title: "Shopify Stores",
        copy: "Complete Shopify setup for brands that want to sell online: theme customisation, product and collection pages, payments, shipping, discount codes, and the apps you actually need, without the bloat that slows a store down.",
      },
      {
        title: "Custom Websites",
        copy: "Business websites designed from scratch around your offer and your buyer. No generic template, no filler pages: every section earns its place by moving a visitor towards an enquiry, a call, or a purchase.",
      },
      {
        title: "Landing Pages That Convert",
        copy: "Campaign landing pages for Meta, Google and LinkedIn ads, matched to the ad that sent the click. One offer, one action, tested headlines, so your cost per lead drops instead of your budget leaking on a homepage.",
      },
      {
        title: "Redesign & Speed Fixes",
        copy: "Already have a site that looks dated or loads slowly? We rebuild the pages that matter, fix the mobile experience, and cut load time: the three things quietly killing your enquiries today.",
      },
    ],
    deliverablesHeading: "Everything below is in scope from day one.",
    deliverables: [
      "Offer, sitemap and page plan before design starts",
      "Mobile-first design, fast loading on real phones, not just desktop",
      "Copy structure written to sell: headline, proof, offer, call to action",
      "WhatsApp chat, enquiry forms and click-to-call wired in",
      "Meta Pixel, Google Analytics and conversion tracking set up",
      "CRM / lead-sheet integration, so no enquiry gets lost",
      "Basic on-page SEO: titles, meta, headings, image alt text",
      "Handover training, so your team can update pages without calling a developer",
    ],
    process: [
      { num: "01", title: "Discovery call", copy: "Your offer, your buyer, what the site must make happen." },
      { num: "02", title: "Plan & copy", copy: "Sitemap and page copy approved before design." },
      { num: "03", title: "Design & build", copy: "You review a live preview link, not screenshots." },
      { num: "04", title: "Tracking & launch", copy: "Pixel, analytics, forms and WhatsApp tested end to end." },
      { num: "05", title: "Support", copy: "Maintenance, updates and new landing pages as campaigns need them." },
    ],
    faqs: [
      {
        q: "Shopify or custom: which do I need?",
        a: "If you sell products online and want payments, inventory and shipping handled for you, Shopify. If your sale happens on a call, a quote, or a site visit, a custom website built around enquiries usually converts better. We'll tell you honestly on the call.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We keep what already ranks and converts, and rebuild what doesn't.",
      },
      {
        q: "Will the website work with my ads?",
        a: "That's the point. Pixel, conversion events and landing pages are set up with your Meta and Google campaigns in mind, so we can measure cost per lead, not just traffic.",
      },
      {
        q: "Do you maintain the site after launch?",
        a: "Yes. Updates, backups, small changes and new pages can stay with us on a monthly plan.",
      },
    ],
    cta: {
      heading: "Tell us what you sell.",
      sub: "Tell us what you sell and who buys it. We'll tell you exactly what your website needs, and what it doesn't.",
    },
  },
];

export const serviceBySlug = (slug) =>
  services.find((service) => service.slug === slug);

/** The channels under a hub service, e.g. Lead Generation. */
export const childServices = (slug) =>
  services.filter((service) => service.parent === slug);

const pillarFrom = (slug, extra = {}) => {
  const s = serviceBySlug(slug);
  return {
    num: s.num,
    key: s.slug,
    title: s.title,
    href: `/services/${s.slug}`,
    summary: s.summary,
    highlights: s.highlights,
    ...extra,
  };
};

/** The six pillars, in the order shown everywhere on the site. */
export const pillars = [
  pillarFrom("social-media-marketing", {
    includes: [{ label: "Instagram" }, { label: "Facebook" }, { label: "LinkedIn" }, { label: "YouTube" }],
  }),
  pillarFrom("performance-marketing", {
    includes: [
      { label: "Facebook & Instagram ads" },
      { label: "Google Ads" },
      { label: "LinkedIn Ads" },
    ],
  }),
  {
    num: "03",
    key: "video-production",
    title: "Video Production",
    href: "/ai-videos",
    summary:
      "Client films we script, shoot and edit, plus 2D and 3D AI animation and short-form reels for your brand.",
    highlights: ["script, shoot and edit"],
    includes: [{ label: "Shoot & edit" }, { label: "2D & 3D AI animation" }, { label: "Reels" }],
  },
  pillarFrom("lead-generation", {
    includes: childServices("lead-generation").map((c) => ({
      label: c.title.replace(/ (Marketing|Lead Generation)$/, ""),
      href: `/services/${c.slug}`,
    })),
  }),
  pillarFrom("personal-branding", {
    includes: [{ label: "LinkedIn" }, { label: "Instagram" }],
  }),
  pillarFrom("website-development", {
    includes: [
      { label: "Shopify stores" },
      { label: "Custom websites" },
      { label: "Landing pages" },
      { label: "Redesign & speed" },
    ],
  }),
];
