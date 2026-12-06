/**
 * The custom-pricing builder on /pricing.
 *
 * A visitor picks one service, answers five quick questions, then leaves
 * their email. The answers are emailed to the team by functions/api/quote.js,
 * which checks the service key against this list (keep the keys in sync).
 *
 * `multi: true` lets the visitor pick more than one option.
 */
export const quoteServices = [
  {
    key: "social-media-marketing",
    num: "01",
    title: "Social Media Marketing",
    blurb: "Content, design and posting on the platforms your buyers use.",
    questions: [
      {
        id: "platforms",
        q: "Which platforms matter most to you?",
        multi: true,
        options: ["Instagram", "LinkedIn", "Facebook", "YouTube"],
      },
      {
        id: "volume",
        q: "How many posts a month are you looking for?",
        options: ["8 to 12", "12 to 20", "20 or more", "Not sure yet"],
      },
      {
        id: "video",
        q: "Do you need reels or short videos as well?",
        options: ["Yes, every week", "Some months", "No, posts only"],
      },
      {
        id: "today",
        q: "Who handles your social media today?",
        options: ["No one", "Someone in-house", "A freelancer", "Another agency"],
      },
      {
        id: "goal",
        q: "What should social media do for you?",
        options: ["Bring enquiries", "Build trust in the brand", "Sell products", "Help us hire"],
      },
    ],
  },
  {
    key: "performance-marketing",
    num: "02",
    title: "Performance Ads",
    blurb: "Meta, Google and LinkedIn ads, run for leads and sales.",
    questions: [
      {
        id: "platforms",
        q: "Where do you want to run ads?",
        multi: true,
        options: ["Facebook & Instagram", "Google", "LinkedIn", "Not sure"],
      },
      {
        id: "budget",
        q: "Roughly what is your monthly ad budget?",
        options: ["Under ₹50K", "₹50K to ₹2L", "₹2L to ₹5L", "Above ₹5L"],
      },
      {
        id: "goal",
        q: "What should the ads bring you?",
        options: ["Leads and enquiries", "Online sales", "WhatsApp chats", "Website traffic"],
      },
      {
        id: "today",
        q: "Are you running ads right now?",
        options: ["Yes, ourselves", "Yes, with an agency", "Tried and stopped", "Never run ads"],
      },
      {
        id: "landing",
        q: "Do you have a landing page or website ready?",
        options: ["Yes", "We need one", "Not sure"],
      },
    ],
  },
  {
    key: "video-production",
    num: "03",
    title: "Video Production",
    blurb: "Films we shoot and edit, plus 2D and 3D AI animation.",
    questions: [
      {
        id: "type",
        q: "What kind of video do you need?",
        multi: true,
        options: ["Shoot & edit", "2D or 3D AI animation", "Reels", "Explainer"],
      },
      {
        id: "volume",
        q: "How many videos are you thinking of?",
        options: ["One project", "1 to 2 a month", "3 to 5 a month", "6 or more a month"],
      },
      {
        id: "use",
        q: "Where will the videos be used?",
        multi: true,
        options: ["Social media", "Ads", "Website", "Sales and events"],
      },
      {
        id: "script",
        q: "Do you have a script or idea ready?",
        options: ["Yes, ready", "Rough idea", "Need help from scratch"],
      },
      {
        id: "timeline",
        q: "When do you need the first video?",
        options: ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"],
      },
    ],
  },
  {
    key: "lead-generation",
    num: "04",
    title: "Lead Generation",
    blurb: "LinkedIn outreach, cold email and WhatsApp that book meetings.",
    questions: [
      {
        id: "channels",
        q: "Which channels interest you?",
        multi: true,
        options: ["LinkedIn outreach", "Cold email", "WhatsApp", "Not sure"],
      },
      {
        id: "buyers",
        q: "Who do you sell to?",
        options: ["Businesses (B2B)", "Consumers (B2C)", "Both"],
      },
      {
        id: "deal",
        q: "What is your average deal value?",
        options: ["Under ₹50K", "₹50K to ₹5L", "Above ₹5L", "It varies"],
      },
      {
        id: "meetings",
        q: "How many sales meetings a month would help?",
        options: ["Under 5", "5 to 15", "15 to 30", "30 or more"],
      },
      {
        id: "crm",
        q: "Where do your leads live today?",
        options: ["A CRM", "A spreadsheet", "Nowhere yet"],
      },
    ],
  },
  {
    key: "personal-branding",
    num: "05",
    title: "Personal Branding",
    blurb: "A founder's presence on LinkedIn and Instagram.",
    questions: [
      {
        id: "platforms",
        q: "Which platforms?",
        multi: true,
        options: ["LinkedIn", "Instagram"],
      },
      {
        id: "who",
        q: "Who is the brand for?",
        options: ["A founder", "A CXO or leader", "A consultant or expert", "Several leaders"],
      },
      {
        id: "today",
        q: "How often do you post today?",
        options: ["Never", "Now and then", "Regularly"],
      },
      {
        id: "goal",
        q: "What should it do for you?",
        options: ["Bring inbound leads", "Build industry credibility", "Help with hiring", "Speaking and media"],
      },
      {
        id: "time",
        q: "How involved do you want to be?",
        options: ["30 minutes a week for input", "Now and then", "Fully done for us"],
      },
    ],
  },
];

export const quoteServiceKeys = quoteServices.map((s) => s.key);
