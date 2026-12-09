/**
 * Generates /llms.txt and /llms-full.txt into public/ before each build.
 *
 * llms.txt is a concise, link-first map of the site for AI crawlers and
 * answer engines (llmstxt.org). llms-full.txt carries the actual prose so a
 * model can answer questions about the business without fetching every page.
 *
 * Generated from the same data the pages render, so the two cannot drift.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { services } from "../src/data/services.js";
import { industries, engagement } from "../src/data/industries.js";
import { site, founder } from "../src/data/site.js";
import { portfolioStats, featuredCases } from "../src/data/caseStudies.js";
import { clients, clientServices } from "../src/data/clients.js";
import { publishedPosts } from "../src/data/posts.js";
import { locations, india } from "../src/data/locations.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");
const SITE = site.url;


/**
 * Article bodies are HTML. Answer engines want prose, so this flattens the
 * tags to markdown-ish text: headings keep their level, list items become
 * bullets, and everything else collapses to paragraphs. Images and link
 * chrome are dropped — they carry no meaning in a plain-text feed.
 */
function articleText(html) {
  return html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n### $1\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n#### $1\n")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const summary =
  "Fastex Media is a full-service marketing agency for SMBs and growing brands: social media marketing, performance ads on Facebook, Instagram and Google, AI video production, B2B lead generation (LinkedIn, cold email, WhatsApp) and personal brand building, run by one team as one system and measured on leads.";

/* ------------------------------------------------------------------ */
/* llms.txt — concise index                                            */
/* ------------------------------------------------------------------ */

const llms = `# Fastex Media

> ${summary}

Founded ${site.founded} by ${founder.name} (${founder.role}). We work with
clients worldwide and report on leads, booked calls and customers rather than
impressions, followers or clicks.

Contact: ${site.email} · ${site.phone}

## Services

${services
  .map(
    (s) =>
      `- [${s.title}](${SITE}/services/${s.slug}/): ${s.summary}`
  )
  .join("\n")}
- [Video Production](${SITE}/ai-videos/): 2D and 3D AI animation, explainers and short-form reels for brands.

## Industries

${industries
  .map(
    (i) =>
      `- [${i.name}](${SITE}/industries/${i.slug}/): ${i.metaDescription}`
  )
  .join("\n")}

## Locations

We are based in Surat, Gujarat (${site.address}) and work with brands across India and abroad. Clients near Surat can meet in person; others work with us over calls.

- [Digital marketing agency in India](${SITE}/digital-marketing-agency/): ${india.metaDescription}
${locations
  .map((l) => `- [Digital marketing agency in ${l.city}](${SITE}/digital-marketing-agency/${l.slug}/): ${l.metaDescription}`)
  .join("\n")}

## Company

- [Home](${SITE}/): Full-service marketing measured on leads: social, ads, video, lead generation and personal brands.
- [About Us](${SITE}/about/): Founded ${site.founded}. Team, approach and operating principles.
- [Case Studies](${SITE}/work/): Client results across solar, SaaS, real estate, education and manufacturing.
- [Pricing](${SITE}/pricing/): Engagement models and what they include.
- [Contact](${SITE}/contact/): Book a free strategy call.
- [Privacy Policy](${SITE}/privacy-policy/): What personal data we collect and your rights.
- [Terms and Conditions](${SITE}/terms-and-conditions/): Terms for using the site and working with us.
- [Blog](${SITE}/blog/): Practical writing on the channels we run.

## Articles

${publishedPosts()
  .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/): ${p.description}`)
  .join("\n")}

## Optional

- [Full site content](${SITE}/llms-full.txt): Every page's prose in one file.
- [Sitemap](${SITE}/sitemap.xml)
`;

/* ------------------------------------------------------------------ */
/* llms-full.txt — full prose                                          */
/* ------------------------------------------------------------------ */

const faqBlock = (faqs) =>
  faqs.map((f) => `**Q: ${f.q}**\n\nA: ${f.a}`).join("\n\n");

const full = `# Fastex Media: Full Site Content

> ${summary}

Website: ${SITE}
Founded: ${site.founded}
Founder: ${founder.name}, ${founder.role} (${founder.linkedin})
Contact: ${site.email} · ${site.phone}
Registered address: ${site.address}
Area served: India (Surat, Ahmedabad, Vadodara, Mumbai, Pune, Bengaluru, Delhi NCR, Hyderabad) and worldwide

## Results to date

${portfolioStats.map((s) => (s.word ? `- ${s.label}` : `- ${s.value}: ${s.label}`)).join("\n")}

## How we work

${engagement.map((e) => `### ${e.num}. ${e.title}\n\n${e.copy}`).join("\n\n")}

---

# Services

${services
  .map(
    (s) => `## ${s.title}

URL: ${SITE}/services/${s.slug}/

${s.summary}

${s.detail}

### The problem

${s.problem.heading}

${s.problem.body}

${s.problem.points.map((p) => `- ${p}`).join("\n")}

### What's included

${s.deliverables.map((d) => `- ${d}`).join("\n")}

### Frequently asked questions

${faqBlock(s.faqs)}`
  )
  .join("\n\n---\n\n")}

---

# Industries

${industries
  .map(
    (i) => `## ${i.name}

URL: ${SITE}/industries/${i.slug}/

${i.tagline}. ${i.heroSub}

### The problem

${i.problem.heading}

${i.problem.body}

${i.problem.points.map((p) => `- ${p}`).join("\n")}

### What we run for this sector

${i.services.map((s) => `**${s.title}**: ${s.copy}`).join("\n\n")}

### What you get

${i.deliverables.map((d) => `- ${d}`).join("\n")}

### Frequently asked questions

${faqBlock(i.faqs)}`
  )
  .join("\n\n---\n\n")}

---

# Case Studies

${featuredCases
  .map(
    (c) => `## ${c.client}: ${c.sector}

${c.service}

**Challenge:** ${c.challenge}

**Solution:** ${c.solution}

**Outcome:** ${c.outcome}

Metrics: ${c.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}`
  )
  .join("\n\n")}

## Clients

${clients
  .map(
    (c) =>
      `- **${c.name}**${c.detail ? ` (${c.detail})` : ""}: ${c.industry} · ${c.services
        .map((k) => clientServices[k])
        .join(" + ")}. ${c.summary}${c.tags ? ` [${c.tags.join(", ")}]` : ""}`
  )
  .join("\n")}

---

# Locations

${india.intro}

${faqBlock(india.faqs)}

${locations
  .map(
    (l) => `## Digital marketing agency in ${l.city}

URL: ${SITE}/digital-marketing-agency/${l.slug}/

${l.intro}

### ${l.market.heading}

${l.market.body}

${l.market.points.map((x) => `- ${x}`).join("\n")}

${l.local}

### Questions

${faqBlock(l.faqs)}`
  )
  .join("\n\n")}

---

# Articles

Written by ${founder.name}, ${founder.role} of Fastex Media, from campaigns run
for client accounts. Figures quoted come from those campaigns.

${publishedPosts()
  .map(
    (post) => `## ${post.title}

${SITE}/blog/${post.slug}/
Published ${post.date} · ${post.read} · ${post.pillar}

${post.description}

${articleText(post.body)}`
  )
  .join("\n\n---\n\n")}
`;

mkdirSync(publicDir, { recursive: true });
writeFileSync(join(publicDir, "llms.txt"), llms, "utf8");
writeFileSync(join(publicDir, "llms-full.txt"), full, "utf8");

console.log(
  `generated llms.txt (${llms.length} chars) and llms-full.txt (${full.length} chars)`
);
