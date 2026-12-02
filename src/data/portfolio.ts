export const SITE_CONFIG = {
  brandName: "Twinka Singhal",
  email: "twinkasinghal8@gmail.com",
  upworkUrl:
    "https://www.upwork.com/freelancers/~01a3b32123f9eff361?mp_source=share",
  linkedinUrl: "https://linkedin.com/",
  regionsShort: "USA · UK · CANADA · INDIA · GCC",
  regionsBanner: "USA · UK · Canada · GCC · India",
  tickerText: "Twinka Singhal · Lead Generation · SEO & AEO · Paid Ads · ",
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const DRAWER_NAV_LINKS: NavLinkItem[] = [
  { label: "Services", href: "#services" },
  { label: "Client Voices", href: "#voices" },
  { label: "Selected Work", href: "#work" },
  { label: "Workflow & FAQ", href: "#workflow" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_NAV_LINKS: NavLinkItem[] = [
  { label: "work", href: "#work" },
  { label: "services", href: "#services" },
  { label: "client voices", href: "#voices" },
  { label: "workflow", href: "#workflow" },
  { label: "contact", href: "#contact" },
];

export interface MetricItem {
  value: string;
  label: string;
}

export const PROOF_METRICS: MetricItem[] = [
  { value: "200+", label: "Meetings & enquiries" },
  { value: "27%", label: "Avg LinkedIn acceptance" },
  { value: "43%", label: "Avg email open rate" },
  { value: "10+", label: "Years in digital growth" },
];

export interface ServiceProject {
  name: string;
  metric: string;
  note: string;
}

export type ServiceKey =
  | "linkedin"
  | "email"
  | "seo"
  | "gbp"
  | "ads"
  | "pipeline";

export interface ServiceItem {
  key: ServiceKey;
  eyebrowShort: string;
  label: string;
  detailEyebrow: string;
  detailTitle: string;
  detailDesc: string;
  projects: ServiceProject[];
}

export const SERVICES: ServiceItem[] = [
  {
    key: "linkedin",
    eyebrowShort: "01 · 7 CLIENT PROJECTS",
    label: "linkedin outreach & sales navigator",
    detailEyebrow: "01 · SALES NAVIGATOR · 7 CLIENT PROJECTS",
    detailTitle: "LinkedIn Outreach & B2B Appointment Setting",
    detailDesc:
      "Precision prospect lists, 180+ weekly connection requests, and personalized follow-ups built for senior decision-makers.",
    projects: [
      {
        name: "Digicomplish",
        metric: "29% Accept · 18 Meetings",
        note: "HR & talent acquisition outreach for an RPO firm.",
      },
      {
        name: "Slatt Capital",
        metric: "31% Accept · 16 Calls",
        note: "Commercial property financing outreach in the USA.",
      },
      {
        name: "Netciples",
        metric: "27% Accept · 31 Leads",
        note: "12-week Sales Navigator sprint for IT services.",
      },
    ],
  },
  {
    key: "email",
    eyebrowShort: "02 · 7 CLIENT PROJECTS",
    label: "cold & nurture email",
    detailEyebrow: "02 · COLD & NURTURE · 7 CLIENT PROJECTS",
    detailTitle: "Email Marketing & Warmed Infrastructure",
    detailDesc:
      "Warmed secondary sending domains, persuasive offer copy, and automated follow-up sequences averaging a 43% open rate.",
    projects: [
      {
        name: "Primrose School",
        metric: "6 Campus Tours Booked",
        note: "$4,000 tuition re-engagement campaign for families.",
      },
      {
        name: "B2B SaaS Nurture",
        metric: "43% Avg Open Rate",
        note: "Automated multi-touch sequences tied to CRM stages.",
      },
      {
        name: "Hypertel Group",
        metric: "12 Meetings Booked",
        note: "Multi-channel email + LinkedIn VoIP outreach in Canada.",
      },
    ],
  },
  {
    key: "seo",
    eyebrowShort: "03 · 4 CLIENT PROJECTS",
    label: "seo, aeo & ai search",
    detailEyebrow: "03 · SEARCH & AI VISIBILITY · 4 CLIENT PROJECTS",
    detailTitle: "SEO, AEO & GEO (AI Search Citations)",
    detailDesc:
      "Technical audits, schema markup, and answer-first content engineered to rank on Google and earn citations in ChatGPT, Gemini, and Perplexity.",
    projects: [
      {
        name: "ThoughtSpot",
        metric: "187,100+ Monthly Visitors",
        note: "Enterprise organic traffic & hundreds of AI citations.",
      },
      {
        name: "Technical Audits",
        metric: "Core Web Vitals + Schema",
        note: "Structured data & crawl architecture for SaaS.",
      },
      {
        name: "Answer-First Content",
        metric: "AI Overview Citations",
        note: "High-intent comparison & category hubs.",
      },
    ],
  },
  {
    key: "gbp",
    eyebrowShort: "04 · 2 CLIENT PROJECTS",
    label: "google business & local seo",
    detailEyebrow: "04 · LOCAL SEARCH 3-PACK · 2 CLIENT PROJECTS",
    detailTitle: "Google Business Profile & Local SEO",
    detailDesc:
      "Complete profile optimization, citation cleanup, and city landing pages that generate phone calls and foot traffic.",
    projects: [
      {
        name: "UNA Fitness",
        metric: "#1 Local 3-Pack",
        note: "Multi-location gym visibility & inbound calls.",
      },
      {
        name: "Local Citations",
        metric: "Consistent NAP",
        note: "Directory cleanup & geo-targeted service pages.",
      },
      {
        name: "Review Velocity",
        metric: "Higher Map Actions",
        note: "Structured local trust signals & updates.",
      },
    ],
  },
  {
    key: "ads",
    eyebrowShort: "05 · 14 CLIENT PROJECTS",
    label: "social media & paid ads",
    detailEyebrow: "05 · PERFORMANCE MARKETING · 14 CLIENT PROJECTS",
    detailTitle: "Social Media & Paid Ads (Meta + Google)",
    detailDesc:
      "Paid acquisition campaigns optimized for verified lead quality with integrated OTP verification to block spam and maximize ROAS.",
    projects: [
      {
        name: "NCR Real Estate",
        metric: "95%+ Verified Leads",
        note: "OTP-verified lead forms eliminating junk enquiries.",
      },
      {
        name: "Bootz To Heelz",
        metric: "High-ROAS Retail Ads",
        note: "Meta conversion campaigns for US apparel.",
      },
      {
        name: "Table Tutor",
        metric: "Global EdTech Growth",
        note: "Full-funnel paid social creatives & testing.",
      },
    ],
  },
  {
    key: "pipeline",
    eyebrowShort: "06 · B2B PIPELINE",
    label: "full-funnel lead generation",
    detailEyebrow: "06 · B2B PIPELINE · END-TO-END",
    detailTitle: "Full-Funnel Lead Generation Systems",
    detailDesc:
      "Integrated multi-channel acquisition systems converting cold market audiences into scheduled sales calendar calls.",
    projects: [
      {
        name: "Bell & Check Point",
        metric: "15 Meetings Booked",
        note: "Account-based outreach for telecom & cybersecurity.",
      },
      {
        name: "MPME & Munshi OS",
        metric: "11 Buyer Enquiries",
        note: "Industrial & manufacturing decision-maker pipeline.",
      },
      {
        name: "Sparx & Baruni",
        metric: "13 Meetings Booked",
        note: "UAE & India managed IT & cloud partner leads.",
      },
    ],
  },
];

export interface TestimonialItem {
  quote: string;
  role: string;
  segment: string;
  companyTag: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Twinka's SEO and AI search visibility strategy delivered 187,000+ monthly organic visitors and hundreds of citations across ChatGPT, Gemini, and Perplexity.",
    role: "VP Marketing",
    segment: "Enterprise SaaS Lead",
    companyTag: "ThoughtSpot >",
  },
  {
    quote:
      "Targeted HR and talent acquisition outreach put our RPO team directly in front of hiring leaders—delivering a 29% acceptance rate and 18 booked meetings.",
    role: "Growth Partner",
    segment: "RPO & Recruitment (India / UK)",
    companyTag: "Digicomplish >",
  },
  {
    quote:
      "A focused email campaign around a $4,000 tuition offer brought families back through our doors and booked 6 campus tours directly on our calendar.",
    role: "Admissions Director",
    segment: "Education & Academics (USA)",
    companyTag: "Primrose School >",
  },
];

export type CaseStudyTheme =
  | "charcoal"
  | "cobalt"
  | "plum"
  | "stone"
  | "terracotta"
  | "teal";

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  metric: string;
  summary: string;
  regionIndustry: string;
  theme: CaseStudyTheme;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "card-case-charcoal",
    category: "SEO, AEO & GEO",
    title: "ThoughtSpot",
    metric: "187,100+",
    summary:
      "Monthly organic visitors & AI search citations across ChatGPT & Perplexity.",
    regionIndustry: "Global / USA · SaaS",
    theme: "charcoal",
  },
  {
    id: "card-case-cobalt",
    category: "Performance Ads",
    title: "NCR Real Estate",
    metric: "95%+",
    summary:
      "Fake lead reduction via OTP verification on Meta & Google Ads.",
    regionIndustry: "India · Real Estate",
    theme: "cobalt",
  },
  {
    id: "card-case-plum",
    category: "Email Marketing",
    title: "Primrose School",
    metric: "6 Tours",
    summary:
      "Booked from a $4,000 tuition re-engagement offer for Rockland families.",
    regionIndustry: "USA · Education",
    theme: "plum",
  },
  {
    id: "card-case-stone",
    category: "LinkedIn Outreach",
    title: "Digicomplish",
    metric: "18 Meetings",
    summary:
      "29% acceptance & 9% reply rate targeting HR and talent acquisition leaders.",
    regionIndustry: "India / UK · RPO",
    theme: "stone",
  },
  {
    id: "card-case-terracotta",
    category: "LinkedIn Outreach",
    title: "Slatt Capital",
    metric: "16 Calls",
    summary:
      "31% acceptance rate connecting commercial property investors to financing.",
    regionIndustry: "USA · Financial Services",
    theme: "terracotta",
  },
  {
    id: "card-case-teal",
    category: "12-Week Sprint",
    title: "Netciples",
    metric: "31 Leads",
    summary:
      "180 weekly Sales Navigator requests logged into a shared pipeline tracker.",
    regionIndustry: "Global · IT Services",
    theme: "teal",
  },
];

export const PARTNER_LOGOS_LINE =
  "ALSO PARTNERED WITH: BELL · CHECK POINT · NUMERIC · RIOT PLATFORMS · HYPERTEL GROUP · MUNSHI OS · UNA FITNESS";

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Discovery & goals",
    description:
      "Define your ideal buyer by role, industry, company size, and region.",
  },
  {
    step: "02",
    title: "Audit & plan",
    description:
      "Audit your website, profiles, and competitors into a 3-month roadmap.",
  },
  {
    step: "03",
    title: "Build foundation",
    description:
      "Verified prospect lists, warmed email setups, creatives, and tracking.",
  },
  {
    step: "04",
    title: "Launch & outreach",
    description:
      "LinkedIn, email, SEO, and paid campaigns managed week by week.",
  },
  {
    step: "05",
    title: "Capture & route",
    description:
      "Warm replies booked into your calendar and verified leads routed fast.",
  },
  {
    step: "06",
    title: "Report & improve",
    description:
      "Plain-language weekly or monthly reports tied to pipeline and ROAS.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const FAQS: FaqItem[] = [
  {
    question: "Can I hire you for just one service?",
    answer:
      "Yes. You can start with one channel, such as LinkedIn outreach or SEO, and add others later.",
    defaultOpen: true,
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. I work with B2B and local businesses across the USA, Canada, UK, Australia, Dubai, the GCC, and India.",
  },
  {
    question: "How will I see progress?",
    answer:
      "Every qualified lead is logged in a shared tracker, and you receive weekly or monthly reports focused on meetings booked, rankings, cost per lead, and ROAS.",
  },
  {
    question: "What do you need to start?",
    answer:
      "A quick discovery call to align on your offer, target customer, and target regions—then I handle the audit, lists, copy, and setup.",
  },
];
