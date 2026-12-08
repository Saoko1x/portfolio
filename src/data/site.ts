// Canonical base: explicit override, else whatever production domain Vercel assigns
// (www.saoko.xyz today, or the .vercel.app one if the custom domain isn't attached).
const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  url: host ? (host.startsWith("http") ? host : `https://${host}`) : "https://saoko.xyz",
  name: "Saoko",
  fullName: "Jorge Montañez",
  title: "Saoko | Solutions Architect & Full-Stack Engineer",
  description:
    "Jorge Montañez (Saoko) is a solutions architect and full-stack engineer from Chihuahua, Mexico. I turn business problems into shipped products.",
  email: "jemg2510@gmail.com",
  location: "Chihuahua, MX",
  social: {
    github: "https://github.com/saoko1x",
    linkedin: "https://www.linkedin.com/in/saoko1x/",
    x: "https://x.com/saoko1x",
  },
  djAdvent: "https://dj-advent-production.up.railway.app/",
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  image?: string;
  /** object-position override when the screenshot crops badly in narrow cards */
  focus?: string;
  live?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "pilotito",
    name: "Pilotito",
    year: "2026",
    role: "Solutions architect and full-stack engineer",
    summary:
      "A business autopilot that finds cold CRM contacts and drafts follow-ups a human approves.",
    problem:
      "Sales owners lose deals because inactive contacts slip through the CRM. They wanted help spotting them, without letting software act on customers unsupervised.",
    built: [
      "A deterministic ranking reads HubSpot contacts and picks the ones inactive the longest. Contacts with missing data are flagged instead of guessed.",
      "Claude drafts up to three follow-up proposals per review, each with the evidence it used. CRM text is treated as untrusted data.",
      "Nothing reaches HubSpot until the owner approves. Approval creates exactly one task, guarded by a unique index and a payload hash, so a double click never duplicates work.",
      "HubSpot timeouts are recorded as unknown outcomes instead of retried blindly. Every run logs tokens and cost.",
    ],
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Claude API", "HubSpot API", "Zod"],
  },
  {
    slug: "stamina",
    name: "Stamina",
    year: "2025-2026",
    role: "Founder, iOS and web engineer",
    summary:
      "An iOS app that reads Apple Health data and tells you when to focus, recover or rest.",
    problem:
      "Wearables collect plenty of numbers (HRV, resting heart rate, sleep) but rarely turn them into a plan for the day.",
    built: [
      "A native SwiftUI app that reads HRV, resting heart rate, sleep and activity from HealthKit.",
      "Energy, recovery and stress scores, each mapped to the research paper its formula is based on.",
      "A mock data mode for reproducible screenshots and development without a device.",
      "A Next.js landing site at staminapp.fit.",
    ],
    stack: ["Swift", "SwiftUI", "HealthKit", "Next.js", "Supabase"],
    image: "/work/staminapp.jpg",
    live: "https://staminapp.fit/",
  },
  {
    slug: "mancuernita",
    name: "Mancuernita",
    year: "2026",
    role: "Founder, designer and developer",
    summary: "A web design and development studio for gyms, boutique studios and coaches.",
    problem:
      "Gyms in Mexico run on Instagram and WhatsApp. Most have no site that explains their offer or turns visitors into members.",
    built: [
      "The studio site itself: fast, static, with WhatsApp CTAs that open a ready-to-send message.",
      "Technical SEO from day one: verified Search Console, sitemap and generated social cards.",
      "A client pipeline whose first case study is Bita Fitness.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/work/mancuernita.jpg",
    focus: "object-left-top",
    live: "https://mancuernita.com/",
  },
  {
    slug: "bita-fitness",
    name: "Bita Fitness",
    year: "2022-2026",
    role: "Full-stack developer",
    summary:
      "Subscriptions, class booking and a new public site for a gym in Chihuahua.",
    problem:
      "Memberships and class schedules lived in spreadsheets, and renewals depended on someone remembering to charge.",
    built: [
      "A subscription and class management platform with automated billing through Stripe.",
      "Self-service for members: manage plans, book classes and track progress.",
      "A redesigned public site covering weights, boxing, CrossFit and the juice bar.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    image: "/work/bitafitness.jpg",
    live: "https://www.bitafitness.com.mx/",
  },
  {
    slug: "rlwm",
    name: "RLWM Task",
    year: "2025",
    role: "Full-stack developer",
    summary:
      "A web cognitive task measuring how reinforcement learning and working memory interact.",
    problem:
      "Researchers needed the Collins & Frank (2012) protocol running in the browser, with clean stimulus-response data they could analyze.",
    built: [
      "Three experimental phases with configurable dosing and block structure.",
      "Trial-level logging of stimuli, responses and timing to Supabase.",
      "A public demo so participants and reviewers can try the task.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/work/rlwm.jpg",
    live: "https://rlwm-task.vercel.app/demo",
  },
];

export const MORE_PROJECTS = [
  { name: "Promostica", note: "Prediction markets on any topic", year: "2025", href: "https://promostica.vercel.app/" },
  { name: "Tiendita Maker", note: "E-commerce with Stripe checkout", year: "2024", href: "https://tienditamaker.vercel.app/" },
  { name: "Mixhub", note: "Mixes as NFTs on Solana", year: "2023", href: "https://www.mixhub.art/" },
];

export const SERVICES = [
  { title: "Discovery", body: "Understand the business problem and turn it into clear technical requirements." },
  { title: "Technical demos", body: "Show how a product solves a real problem, in the customer's language." },
  { title: "Solution design", body: "Connect APIs, services, databases and apps into something that holds up." },
  { title: "Prototypes and MVPs", body: "Ship a working version fast so decisions rest on something real." },
];

export const WORK = [
  { company: "Grupo Roga", role: "Full-stack developer", period: "2025 - Now", href: "https://gruporoga.com/", body: "Warranty claims and customer service platform integrated with existing systems. Next.js, Java and Spring Boot." },
  { company: "Bita Fitness", role: "Full-stack developer", period: "2022 - Now", href: "https://www.bitafitness.com.mx/", body: "Subscriptions, class booking and Stripe billing for a local gym." },
  { company: "Vrakka", role: "Full-stack developer", period: "2023 - 2024", href: "https://www.vrakka.app/", body: "Wellness mobile app with rewards, push notifications and realtime sync. React Native, Expo and Supabase." },
  { company: "The Zen", role: "Co-founder and full-stack developer", period: "2022 - 2023", body: "E-commerce and order management apps with Stripe, plus Polygon and Solana experiments." },
  { company: "Freelance", role: "Full-stack developer", period: "2020 - Now", body: "Web and mobile apps for fitness businesses, local companies and startups across Mexico." },
];

export const EDUCATION = [
  { name: "Escuelita Maker", note: "Batches 2 and 4", period: "2024 - 2026" },
  { name: "Universidad Tecnológica de Chihuahua", note: "B.Eng. Information Technology", period: "2020 - 2024" },
];

export const EVENTS = [
  { name: "Climathon", note: "Judge", year: "2025" },
  { name: "NASA Space Apps", note: "Mentor, Best Data Hack", year: "2024" },
  { name: "Hack Nights", note: "Mentor", year: "2024" },
  { name: "DigiEdu Hackathon", note: "Mentor", year: "2024" },
  { name: "Startup Fintech", note: "Mentor", year: "2024" },
  { name: "Techbridge", note: "Housing price tool", year: "2024" },
  { name: "SHDH Solana Hackathon", note: "Builder", year: "2023" },
  { name: "Talentland Hackathon", note: "Builder", year: "2023" },
  { name: "Etherfuse Hackathons", note: "Builder, twice", year: "2022 - 2023" },
];
