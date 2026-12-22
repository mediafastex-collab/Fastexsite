/**
 * Privacy Policy and Terms and Conditions.
 *
 * Each document is a list of sections; a section's `body` is a list of
 * paragraphs, and a paragraph given as an array is shown as a bullet list.
 * Keep `updated` in step with any change to the wording.
 *
 * These describe what the site actually does today: GA4 and Microsoft Clarity
 * on every page, the Meta pixel and Conversions API on the campaign landing
 * page, the enquiry form emailed through Resend, the cal.id booking calendar
 * and Cloudflare hosting. Add to them if a new tool is installed.
 */
import { site } from "@/data/site";

export const LEGAL_UPDATED = "1 December 2026";

const contactLine = `Email ${site.email}, call ${site.phone}, or write to Fastex Media, ${site.address}, India.`;

export const privacyPolicy = {
  path: "/privacy-policy",
  title: "Privacy Policy",
  lede:
    "What we collect when you visit fastexmedia.com, get in touch or book a call, why we collect it, who helps us process it and the choices you have.",
  sections: [
    {
      heading: "Who we are",
      body: [
        `This policy covers www.fastexmedia.com and its pages, run by Fastex Media, a B2B lead generation agency based in Surat, Gujarat, India ("Fastex Media", "we", "us"). We decide how the personal data described here is used, and we are responsible for it.`,
        "It applies to visitors, people who send us an enquiry or book a call, and the contacts of our clients we speak to in the course of our work. It does not cover other websites we link to.",
      ],
    },
    {
      heading: "What we collect",
      body: [
        [
          "Details you give us: your name, work email, phone number, company, website, the service you are interested in and anything you write in a form, an email, a WhatsApp message or on a call.",
          "Booking details: when you book through our calendar, the name, email, time slot and any notes you enter, collected by our booking provider and shared with us.",
          "Usage data: pages viewed, clicks, scrolls, time on page, the page that referred you, approximate location from your IP address, device, browser and operating system, collected by analytics cookies and similar technology.",
          "Advertising data: on our campaign landing pages, whether you arrived from one of our Meta (Facebook or Instagram) ads and whether you sent an enquiry or booked a call.",
        ],
        "We do not ask for, and ask you not to send us, sensitive personal data such as health, financial account or government ID details.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        [
          "To reply to your enquiry, schedule and hold the call you booked, and send you a proposal or scope of work if you ask for one.",
          "To deliver services to clients who hire us, under the agreement we sign with them.",
          "To understand which pages and content are useful, fix problems and improve the site.",
          "To measure whether our advertising works and show our ads to people more likely to find them relevant.",
          "To keep the site and our forms secure and free of spam, and to meet legal, tax and accounting duties.",
        ],
        "We do not sell your personal data, and we do not add you to a marketing mailing list because you sent an enquiry.",
      ],
    },
    {
      heading: "Our reasons for using it",
      body: [
        "We use personal data with your consent (for example when you tick the box on an enquiry form or accept analytics), to take steps you ask for before entering a contract and to perform a contract, to meet legal obligations, and where we have a legitimate business interest that does not override your rights. You can withdraw consent at any time; this does not affect anything we did before you withdrew it.",
      ],
    },
    {
      heading: "Cookies and tracking",
      body: [
        "We use the following tools. Each sets its own cookies or similar identifiers in your browser:",
        [
          "Google Analytics 4 (Google): counts visits and measures how the site is used.",
          "Microsoft Clarity (Microsoft): records clicks, scrolls and page interactions as heatmaps and session replays, so we can see where a page is confusing. Clarity masks text you type into forms.",
          "Meta pixel and Conversions API (Meta Platforms): only on our campaign landing pages, to measure and improve our Facebook and Instagram ads. Where we send a conversion to Meta from our server, contact details are hashed before they leave us.",
        ],
        "You can block or delete cookies in your browser settings, use the Google Analytics opt-out browser add-on, and manage ad preferences in your Facebook and Instagram settings. Blocking cookies will not stop the site from working.",
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        "We share personal data only with providers who help us run the business and only for that purpose:",
        [
          "Cloudflare, which hosts this site and protects it from attacks.",
          "Resend, which delivers enquiry form submissions to our inbox.",
          "Cal.id, which runs our booking calendar.",
          "Google, Microsoft and Meta, for the analytics and advertising described above.",
          "Our email, calendar and document tools, and professional advisers such as accountants and lawyers, under a duty of confidentiality.",
        ],
        "We may also disclose data where the law requires it, to protect our rights, or to a buyer if the business is sold, who would be bound by this policy.",
      ],
    },
    {
      heading: "International transfers",
      body: [
        "We are based in India, and several of the providers above store data on servers in other countries, including the United States and the European Union. Where data leaves the country you are in, we rely on those providers' own safeguards, such as standard contractual clauses, to protect it.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "Enquiries and call bookings that do not lead to work are kept for up to 24 months and then deleted. Client records are kept for as long as we work together and afterwards for as long as tax and accounting law requires. Analytics data is kept for the period each provider allows, which is up to 14 months for Google Analytics. We delete or anonymise data sooner if you ask and we have no legal reason to keep it.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Depending on where you live, including under India's Digital Personal Data Protection Act, 2023 and the GDPR in the EU and UK, you can ask us to:",
        [
          "tell you what personal data we hold about you and give you a copy;",
          "correct data that is wrong or incomplete;",
          "delete your data, or stop or limit how we use it;",
          "withdraw any consent you have given;",
          "send your data to you or another provider in a usable format;",
          "name someone to exercise these rights for you if you cannot.",
        ],
        `To use any of these rights, contact us using the details below. We will reply within 30 days and may need to confirm your identity first. If you are unhappy with our answer you can complain to the data protection authority where you live, such as the Data Protection Board of India.`,
      ],
    },
    {
      heading: "Security",
      body: [
        "The site is served only over HTTPS, form submissions are checked for spam and sent over encrypted connections, and access to client and enquiry data is limited to the people who need it. No system is perfectly secure, so if we learn of a breach that affects your data we will tell you and the relevant authority as the law requires.",
      ],
    },
    {
      heading: "Children",
      body: [
        "Our services are for businesses. The site is not meant for anyone under 18 and we do not knowingly collect their data. If you think a child has sent us personal data, contact us and we will delete it.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "We will update this page when what we collect or the tools we use change, and change the date at the top. If a change materially affects how we use data you have already given us, we will tell you directly where we can.",
      ],
    },
    {
      heading: "Contact and grievance officer",
      body: [
        `For any question, request or complaint about your personal data, contact our grievance officer, Aagam Shah. ${contactLine}`,
      ],
    },
  ],
};

export const termsAndConditions = {
  path: "/terms-and-conditions",
  title: "Terms and Conditions",
  lede:
    "The rules for using fastexmedia.com, and the general terms that apply when you work with Fastex Media, unless a signed agreement says otherwise.",
  sections: [
    {
      heading: "About these terms",
      body: [
        `These terms apply to your use of www.fastexmedia.com and its pages (the "site"), run by Fastex Media, Surat, Gujarat, India ("Fastex Media", "we", "us"). By using the site you agree to them. If you do not agree, please do not use the site.`,
        "When a business hires us, the proposal or scope of work we both sign (the \"scope of work\") sets out the services, fees and timelines. These terms apply alongside it; where the two differ, the signed scope of work wins.",
      ],
    },
    {
      heading: "Using the site",
      body: [
        [
          "Use the site only for lawful purposes and in a way that does not harm it, us or anyone else.",
          "Do not try to gain unauthorised access to the site or its systems, interfere with how it works, or send spam or malicious code through its forms.",
          "Do not copy, scrape or republish the site's content in bulk, or use it to train or build a competing service, without our written permission.",
          "Give accurate information when you send an enquiry or book a call.",
        ],
      ],
    },
    {
      heading: "Content on the site",
      body: [
        "Articles, guides, pricing explanations and case studies are general information about our work and B2B marketing. They are not professional, legal or financial advice for your situation, and we do not guarantee that they are complete or current.",
        "Results described in case studies were achieved for specific clients, markets and budgets. They show what has been done, not a promise of what you will get.",
      ],
    },
    {
      heading: "Our services",
      body: [
        "We provide B2B lead generation, performance marketing, outbound, messaging, personal branding, AI video production, website development and related services, as set out in each client's scope of work. Bookings for a discovery or strategy call are free and do not create any obligation on either side.",
        "Lead generation and advertising depend on markets, audiences, budgets and platforms we do not control. We commit to doing the work agreed in the scope of work with care and skill, but unless a scope of work says otherwise in writing, we do not guarantee a particular number of leads, meetings, sales, rankings or return on spend.",
      ],
    },
    {
      heading: "Fees and payment",
      body: [
        [
          "Fees are quoted after a scoping call and confirmed in writing in the scope of work before any work begins.",
          "Unless the scope of work says otherwise, engagements are a monthly retainer, billed in advance and settled in USD.",
          "Costs paid directly to providers, such as ad spend, WhatsApp conversation charges, platform subscriptions, prospecting tools, domains and CRM licences, are not included in our fees and are paid by the client.",
          "Applicable taxes are added to invoices as the law requires. Invoices are due on the date shown on them, and we may pause work while an invoice is overdue.",
        ],
        "Refunds, notice periods and how an engagement ends are set out in the scope of work.",
      ],
    },
    {
      heading: "Client responsibilities",
      body: [
        [
          "Give us the access, approvals, information and brand assets we need, in good time.",
          "Make sure the material you give us, and the lists, offers and claims you ask us to use, are accurate and lawful and that you have the rights to them.",
          "Own the accounts we run for you (ad accounts, sending domains, CRMs, WhatsApp Business numbers) and keep paying the providers for them.",
          "Follow the rules of the platforms we use for you, and the privacy and anti-spam laws that apply to your contacts.",
        ],
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        "The site, its design, text, graphics, videos and code belong to Fastex Media or are used with permission. Client names and logos shown on the site belong to those clients and are shown with their approval.",
        "Unless the scope of work says otherwise, once the fees for them are paid in full, the client owns the final deliverables made for them, such as ad creatives, copy, scripts and videos. We keep ownership of our own methods, templates, tools and know-how, and may show work we made for a client in our portfolio unless the client asks us not to.",
        "AI video and other AI-assisted work is made with third-party AI tools and finished by our team. Those tools' own terms also apply to the output.",
      ],
    },
    {
      heading: "Confidentiality",
      body: [
        "Each side keeps the other's non-public business information confidential and uses it only to carry out the engagement, during the engagement and afterwards. This does not apply to information that is already public or that the law requires to be disclosed.",
      ],
    },
    {
      heading: "Third-party links and tools",
      body: [
        "The site links to and uses services run by others, such as our booking calendar, social networks and WhatsApp. We are not responsible for their content, availability or terms, and your use of them is governed by their own terms and privacy policies.",
      ],
    },
    {
      heading: "Limitation of liability",
      body: [
        "The site is provided \"as is\" and \"as available\". To the extent the law allows, Fastex Media is not liable for any indirect or consequential loss, or for loss of profit, revenue, data or goodwill, arising from use of the site or our services.",
        "For client work, our total liability for any claim connected with an engagement is limited to the fees the client paid us for that engagement in the three months before the claim arose. Nothing in these terms limits liability that cannot be limited by law.",
      ],
    },
    {
      heading: "Indemnity",
      body: [
        "You agree to cover our reasonable losses and costs if a claim is made against us because of material you supplied, instructions you gave us, or your breach of these terms or of the law.",
      ],
    },
    {
      heading: "Privacy",
      body: [
        "How we handle personal data is explained in our Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      heading: "Changes to these terms",
      body: [
        "We may update these terms from time to time and will change the date at the top when we do. The version on the site when you use it applies to that use. Changes do not alter a scope of work that has already been signed.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of India. Both sides will first try to settle any dispute in good faith; if that fails, the courts in Surat, Gujarat have exclusive jurisdiction.",
      ],
    },
    {
      heading: "Contact",
      body: [`Questions about these terms? ${contactLine}`],
    },
  ],
};
