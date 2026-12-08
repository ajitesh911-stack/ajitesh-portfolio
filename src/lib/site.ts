export const site = {
  name: "Ajitesh Kumar",
  email: "ajiteshk.1997@gmail.com",
  // Replace with digits only, including the country code, for example "919876543210".
  whatsapp: "",
};

// Founding Client Program: update spotsTaken as you accept projects, or set enabled to false to hide everything.
export const foundingOffer = {
  enabled: true,
  round: 1,
  spotsTotal: 10,
  spotsTaken: 0,
  title: "Founding Client Program",
  headline: "Your first project with me is free.",
  summary:
    "I’m building my freelance practice and want my first clients to be people who are thrilled with the result. So for a limited number of projects, I’ll build your website, dashboard or MVP at no cost.",
  free: [
    "A Launch UI build (website, landing page, dashboard or prototype)",
    "Or a small full-stack MVP with sign-in and a database",
    "Testing, mobile checks and deployment on free hosting",
    "Full source code in your repository",
    "Two weeks of bug fixes after launch",
  ],
  ask: [
    "An honest written or video testimonial",
    "Permission to show the project as a case study",
    "A 15-minute feedback call after launch",
    "An introduction to others if you’re happy",
  ],
  notIncluded: [
    "Third-party costs such as domains, paid APIs or premium hosting",
    "New features after handover (available at founding-client rates)",
  ],
  fineprint:
    "Spots are limited and I pick projects I can deliver well within about 2–4 days of work. Founding clients keep a discounted rate for future work.",
};

export function foundingSpotsLeft() {
  return Math.max(foundingOffer.spotsTotal - foundingOffer.spotsTaken, 0);
}

export type ProjectId = "configurator" | "analytics" | "booking" | "property";

export const projects: {
  id: ProjectId;
  title: string;
  category: string;
  pitch: string;
  features: string[];
  stack: string[];
  delivery: string;
}[] = [
  {
    id: "configurator",
    title: "Aura One — 3D Product Configurator",
    category: "E-commerce · 3D",
    pitch: "Customers spin the product, change colours and finishes, and see the price update instantly — the kind of experience that lifts confidence before checkout.",
    features: ["Real-time 3D model with drag-to-rotate", "Colour, material and price options", "Lazy-loaded so the page stays fast"],
    stack: ["Next.js", "Three.js", "React Three Fiber"],
    delivery: "Fits a 2-day Launch UI",
  },
  {
    id: "analytics",
    title: "Northwind — Sales Analytics Dashboard",
    category: "Dashboard · Data viz",
    pitch: "A clean owner's dashboard: revenue, orders, growth and traffic sources at a glance, with date filters that recalculate every number.",
    features: ["Filterable KPIs and trend charts", "Lightweight SVG charts, no heavy chart library", "Ready to connect to a real database or API"],
    stack: ["Next.js", "TypeScript", "SVG charts"],
    delivery: "Fits a 2-day Launch UI",
  },
  {
    id: "booking",
    title: "CareWell — Appointment Booking MVP",
    category: "Small business · MVP",
    pitch: "A booking flow for clinics, salons or studios: choose a service, pick an open slot and get a confirmation reference.",
    features: ["Service, day and slot selection", "Booked slots disabled, input validated", "Production version adds database, auth and email"],
    stack: ["Next.js", "Free-tier Postgres", "Auth"],
    delivery: "Full version fits a 3–4 day MVP",
  },
  {
    id: "property",
    title: "Palm Grove — 3D Property Showcase",
    category: "Real estate · 3D",
    pitch: "An interactive villa model buyers can orbit, with a day/night toggle and key facts — more memorable than a photo gallery.",
    features: ["Explorable 3D model", "Day and night lighting modes", "Listing details beside the model"],
    stack: ["Next.js", "Three.js", "Responsive UI"],
    delivery: "Fits a 2-day Launch UI",
  },
];


export const skills = [
  "Next.js", "React", "TypeScript", "JavaScript", "Node.js", "Three.js", "HTML & CSS", "Tailwind",
  "PostgreSQL", "Supabase", "Firebase", "MongoDB", "REST APIs", "Auth", "Playwright", "Vitest", "Vercel", "Git",
];

export const capabilities = [
  { icon: "◆", title: "Websites & landing pages", text: "Fast, responsive sites that explain your business clearly and turn visitors into leads." },
  { icon: "▦", title: "Dashboards & admin panels", text: "Charts, tables, filters and reports that make your data easy to understand and act on." },
  { icon: "⬢", title: "3D & interactive experiences", text: "Product viewers, configurators and motion that make your brand memorable." },
  { icon: "⚡", title: "MVPs & SaaS apps", text: "Sign-in, database, payments-ready flows — a real product you can put in front of users." },
  { icon: "◷", title: "Booking & business tools", text: "Appointments, enquiries, inventory and internal tools that save your team hours." },
  { icon: "✦", title: "Fixes & speed-ups", text: "Slow, buggy or hard-to-change site? I find the problems and make it fast and stable." },
];

export const strengths = [
  { value: "48h", label: "Typical first live preview" },
  { value: "Daily", label: "Progress updates" },
  { value: "100%", label: "Code ownership for you" },
  { value: "Mobile-first", label: "On every build" },
];

export const reasons = [
  { title: "Speed without shortcuts", text: "Most focused projects go from brief to a live preview in about two days — with tests, not hacks." },
  { title: "You always know where things stand", text: "Daily updates and a live preview link, so there are no surprises at the end." },
  { title: "Clean code you own", text: "Readable, typed, documented code in your repository. Any developer can continue from where I stop." },
  { title: "Built to be found and used", text: "Fast load times, accessibility, SEO basics and mobile layouts are part of every build." },
];

export const packages = [
  {
    name: "Launch UI",
    timeline: "Typically 2 days",
    summary: "A polished, interactive front end for a launch, pitch or internal tool.",
    includes: [
      "Responsive website, dashboard or prototype",
      "Charts using sample or provided data",
      "3D or motion where it helps the story",
      "Accessibility, performance and cross-browser checks",
      "Deployed live on free hosting",
    ],
  },
  {
    name: "Full-stack MVP",
    timeline: "Typically 3–4 days",
    summary: "A working web app with sign-in, a database and real user flows.",
    includes: [
      "Everything in Launch UI",
      "Database setup and schema design",
      "Authentication, forms, validation and CRUD flows",
      "Automated tests for critical paths",
      "Deployment, environment setup and handover notes",
    ],
    featured: true,
  },
  {
    name: "Fix & Improve",
    timeline: "Scoped after review",
    summary: "For existing sites or apps that are slow, buggy or hard to change.",
    includes: [
      "Code, security and dependency review",
      "Bug fixes and refactoring of risky areas",
      "Tests around the flows that matter most",
      "Speed and SEO improvements",
      "Clear report of what was fixed and what is next",
    ],
  },
];

export const steps = [
  ["Discovery", "A short call to understand your goals, users, screens and what “done” means."],
  ["Plan & design", "A clear scope, timeline and layout direction before any code is written."],
  ["Build", "Rapid development with a live preview link and daily progress updates."],
  ["Test & polish", "Key flows, mobile layouts, accessibility, speed and security checks."],
  ["Launch & handover", "Go live, then hand over source code, setup notes and next steps."],
];

export const checklist = [
  "Source code in your repository",
  "Readable, typed code",
  "Automated tests for key flows",
  "Mobile and desktop checks",
  "Accessibility basics",
  "SEO and speed basics",
  "Live deployment",
  "Setup and handover notes",
];

export const faqs = [
  {
    q: "Why would you build my project for free?",
    founding: true,
    a: "I’m growing my freelance practice. Real projects, honest testimonials and referrals are worth more to me right now than a fee. In return, you get the same quality and process as a paid project.",
  },
  {
    q: "What’s the catch with the free build?",
    founding: true,
    a: "There’s no hidden fee. The scope is agreed up front and fits about 2–4 days of work. You cover third-party costs like a domain, and I ask for a testimonial and permission to show the project. Extra features later are paid, at a discounted founding-client rate.",
  },
  {
    q: "Is 2 days guaranteed?",
    a: "It is a typical timeline for a clearly scoped build. Before starting, I confirm whether the scope fits. Delays in feedback, access or content can move the date.",
  },
  {
    q: "Will I see progress during the build?",
    a: "Yes. You get a live preview link early and short daily updates, so you can give feedback while the work is happening.",
  },
  {
    q: "What do I need to provide?",
    a: "Your goal, target users, examples you like, any brand assets or data, and access to the accounts where the project should be deployed.",
  },
  {
    q: "Can it stay cheap to run?",
    a: "Often, yes. Early-stage projects can usually run on free hosting and database tiers. I explain the limits before you rely on them.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The project is delivered to your repository with documentation so development can continue — for founding clients too.",
  },
  {
    q: "What about changes after launch?",
    a: "One focused revision round is included. After that I offer small fixes and ongoing improvements as a follow-up.",
  },
];