export interface NavItem {
  name: string;
  link: string;
}

export interface EnterpriseProject {
  id: string;
  brand: string;
  role: string;
  domain: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  link: string;
  accentFrom: string;
  accentTo: string;
  accentHex: string;
  badge: string;
}

export interface PersonalProject {
  id: number;
  title: string;
  subtitle: string;
  des: string;
  longDes: string;
  category:
    | "FinTech"
    | "Entertainment"
    | "Food & Discovery"
    | "Creator Platform"
    | "Gaming";
  featured?: boolean;
  img: string;
  stack: string[];
  link: string;
  accentHex: string;
  year: string;
}

export interface ExperienceItem {
  id: number;
  period: string;
  title: string;
  company: string;
  location: string;
  desc: string;
  highlights: string[];
  tags: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  title: string;
  img: string;
}

export interface MapProjectNode {
  id: string;
  title: string;
  role: string;
  kind: "Enterprise" | "Personal";
  location: string;
  regionTag: string;
  lat: number;
  lon: number;
  coordsLabel: string;
  summary: string;
  stack: string[];
  image: string;
  link: string;
  accentHex: string;
}

export const navItems: NavItem[] = [
  { name: "About", link: "#about" },
  { name: "Enterprise", link: "#enterprise" },
  { name: "Projects", link: "#projects" },
  { name: "Global Map", link: "#map" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const heroStats = [
  { value: 7, suffix: "+", label: "Years Engineering" },
  { value: 100, suffix: "+", label: "Engineers Mentored" },
  { value: 6, suffix: "+", label: "Flagship Platforms" },
  { value: 100, suffix: "%", label: "End-to-End Ownership" },
];

export const techStackRows = {
  languagesAndBackend: [
    "TypeScript",
    "Rust",
    "Node.js",
    "Actix / Axum",
    "GraphQL",
    "REST / gRPC",
    "PostgreSQL",
    "Redis",
    "WebAssembly",
    "Docker",
    "Edge Workers",
    "CI/CD",
  ],
  frontendFrameworks: [
    "React",
    "Next.js",
    "Svelte / SvelteKit",
    "Vue / Nuxt",
    "Angular",
    "Astro",
    "SolidJS",
    "Tailwind CSS",
    "Framer Motion",
    "WebGL / Canvas",
    "Design Systems",
    "Micro-Frontends",
  ],
};

export const enterpriseProjects: EnterpriseProject[] = [
  {
    id: "headspace",
    brand: "Headspace",
    role: "Senior Software Engineer",
    domain: "Mental Health & Digital Wellness",
    tagline: "Mindfulness & mental health platform serving tens of millions globally",
    description:
      "Engineered high-scale web experiences, resilient full-stack architecture, and accessible interactive flows for Headspace's global mental health and meditation ecosystem.",
    highlights: [
      "Built high-throughput, accessible web experiences for millions of active members",
      "Delivered modular TypeScript design systems and performance-critical frontend architectures",
      "Collaborated across product, design, and backend services to ship seamless user journeys",
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "GraphQL", "Design Systems"],
    image: "/projects/headspace.jpg",
    link: "https://www.headspace.com/",
    accentFrom: "#F47D31",
    accentTo: "#FBBF24",
    accentHex: "#F47D31",
    badge: "Global Wellness",
  },
  {
    id: "philips",
    brand: "Philips",
    role: "Full-Stack / Frontend Engineer",
    domain: "Health Technology & Consumer Innovation",
    tagline: "Global enterprise web platform across dozens of international locales",
    description:
      "Contributed to Philips' flagship enterprise digital storefront and health-tech product ecosystem, focusing on modular UI architecture, Core Web Vitals optimization, and cross-market scalability.",
    highlights: [
      "Engineered reusable multi-market web components serving international Philips storefronts",
      "Optimized rendering pipelines, bundle budgets, and accessibility to strict enterprise standards",
      "Integrated scalable CMS & commerce APIs with resilient TypeScript frontend layers",
    ],
    stack: ["TypeScript", "Modern Frontend", "Micro-Frontends", "Enterprise CMS", "Performance"],
    image: "/projects/philips.jpg",
    link: "https://www.philips.com/",
    accentFrom: "#0B5ED7",
    accentTo: "#00C2FF",
    accentHex: "#00A8E8",
    badge: "Enterprise HealthTech",
  },
  {
    id: "tory-burch",
    brand: "Tory Burch",
    role: "Senior Frontend / Full-Stack Engineer",
    domain: "Luxury Global E-Commerce",
    tagline: "High-fashion luxury digital flagship built for speed & conversion",
    description:
      "Crafted pixel-perfect luxury shopping experiences, fluid editorial merchandising modules, and responsive checkout journeys for Tory Burch's global e-commerce platform.",
    highlights: [
      "Delivered luxury-grade animations, editorial lookbooks, and sub-second product discovery",
      "Engineered scalable storefront components supporting global traffic spikes & seasonal drops",
      "Maintained uncompromising visual precision across desktop, tablet, and mobile devices",
    ],
    stack: ["TypeScript", "React", "Next.js", "E-Commerce APIs", "Performance", "Motion UI"],
    image: "/projects/toryburch.jpg",
    link: "https://www.toryburch.com/",
    accentFrom: "#D4AF37",
    accentTo: "#F5E6B3",
    accentHex: "#D4AF37",
    badge: "Luxury E-Commerce",
  },
  {
    id: "myfreecarvalue",
    brand: "MyFreeCarValue",
    role: "Forward Deployed Engineer",
    domain: "Automotive FinTech & Claims Intelligence",
    tagline: "Instant diminished value & total loss claim valuation platform",
    description:
      "Operated as a Forward Deployed Engineer partnering directly with domain stakeholders to rapidly architect, deploy, and iterate on vehicle valuation pipelines and high-converting claim estimate journeys.",
    highlights: [
      "Embedded directly with product & claims experts to ship production valuation workflows at high speed",
      "Engineered responsive diminished-value and total-loss estimation flows with instant market feedback",
      "Owned full-stack delivery from TypeScript UI & lead funnels to backend valuation integrations",
    ],
    stack: [
      "Forward Deployed",
      "TypeScript",
      "Full-Stack",
      "Valuation APIs",
      "Next.js",
      "Conversion UX",
    ],
    image: "/projects/myfreecarvalue.jpg",
    link: "https://myfreecarvalue.com/",
    accentFrom: "#14B8A6",
    accentTo: "#38BDF8",
    accentHex: "#14B8A6",
    badge: "Forward Deployed · Auto FinTech",
  },
  {
    id: "scaffoldworks",
    brand: "ScaffoldWorks AI",
    role: "Senior Full-Stack Engineer",
    domain: "Personalized AI Partner Platform",
    tagline: "AI partner that learns how you think — your angles, instincts & judgment",
    description:
      "Engineered core web platform experiences, interactive Blueprint Engine onboarding flows, and scalable full-stack product infrastructure for SCAFFOLD — a personalized AI partner built with the founder of London's School of Communication Arts.",
    highlights: [
      "Built fluid interactive AI interviewing & Blueprint Engine web interfaces for personalized cognitive profiling",
      "Shipped subscription onboarding, member portal architecture, and responsive editorial landing experiences",
      "Engineered clean TypeScript full-stack workflows balancing AI streaming latency with crisp UI craft",
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "AI Workflows",
      "Full-Stack",
      "Subscriptions",
    ],
    image: "/projects/scaffoldworks.png",
    link: "https://scaffoldworks.ai/",
    accentFrom: "#F43F5E",
    accentTo: "#FB7185",
    accentHex: "#F43F5E",
    badge: "AI Platform · London",
  },
  {
    id: "timewarp",
    brand: "TimeWarp Music",
    role: "Full-Stack Software Engineer",
    domain: "Music Community & Live Concert Memorabilia",
    tagline: "Where the encore never ends — relive shows, connect with fans & collect",
    description:
      "Built interactive community, concert-memory, and collector platform features for TimeWarp — connecting live music fans around iconic venues, Spotify artist imports, verified show attendance, and rare memorabilia.",
    highlights: [
      "Engineered multi-provider authentication & Spotify artist import flows for instant fan onboarding",
      "Crafted tactile concert ticket stubs, venue showcase cards, and community attendance feeds",
      "Delivered scalable TypeScript frontend and backend social/collection data models",
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Spotify OAuth",
      "Social Graph",
      "Full-Stack",
    ],
    image: "/projects/timewarp.png",
    link: "https://www.timewarpmusic.net/",
    accentFrom: "#F59E0B",
    accentTo: "#FDE047",
    accentHex: "#FACC15",
    badge: "Music & Community",
  },
];

export const projects: PersonalProject[] = [
  {
    id: 1,
    title: "Financinio",
    subtitle: "AI Personal Finance & Wealth Platform",
    des: "AI-powered personal finance & wealth command center with real-time portfolio intelligence, smart budgeting, and multilingual PWA experience.",
    longDes:
      "Built with SvelteKit and TypeScript as an installable Progressive Web App, Financinio delivers intelligent cash-flow tracking, wealth growth visualizations, AI financial insights, and seamless English & Georgian localization inside a fast, tactile dark interface.",
    category: "FinTech",
    featured: true,
    img: "/projects/financinio.jpg",
    stack: ["SvelteKit", "TypeScript", "Tailwind CSS", "AI Insights", "PWA"],
    link: "https://financinio.vercel.app/",
    accentHex: "#10B981",
    year: "2026",
  },
  {
    id: 2,
    title: "CineBridge",
    subtitle: "Film Discovery & Personal Cinema Diary",
    des: "Discover movies & TV series, check legal streaming availability, curate themed collections, explore filmographies, and log every cinema visit.",
    longDes:
      "A rich Next.js and TypeScript platform for cinephiles. CineBridge combines deep film & TV discovery, streaming provider availability, actor filmography exploration, curated collections, and a private cinema visit diary.",
    category: "Entertainment",
    featured: true,
    img: "/projects/cinebridge.jpg",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TMDB API"],
    link: "https://cinebridge-delta.vercel.app/",
    accentHex: "#F59E0B",
    year: "2026",
  },
  {
    id: 3,
    title: "GeoRestaurants",
    subtitle: "Georgia's Dining, Menus & Table Discovery Hub",
    des: "Discover Georgian and international restaurants across Tbilisi — interactive menus, photos, recipes, reviews, category filters, and table booking in one place.",
    longDes:
      "Full-stack bilingual dining discovery platform built with Next.js and TypeScript for exploring Georgia's culinary scene. Features instant restaurant & dish search, 13+ venue category filters, digital menus, community feed, recipes, and multilingual navigation.",
    category: "Food & Discovery",
    featured: true,
    img: "/projects/georestaurants.png",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "i18n (EN/KA)", "Full-Stack"],
    link: "https://www.georestaurants.com/en",
    accentHex: "#D97706",
    year: "2026",
  },
  {
    id: 4,
    title: "GeTube",
    subtitle: "Georgian YouTube Creator Pulse & AI Community Hub",
    des: "Live pulse of Georgian YouTube featuring a creator hype exchange, AI roast & meme studio, daily caption battles, hype/cringe polls, quizzes, and creator shop.",
    longDes:
      "Interactive dark-mode community hub engineered with SvelteKit and TypeScript for Georgian YouTube fans and creators. Includes a real-time creator hype ticker, gamified XP bounties, AI-assisted joke & caption tools, live creator polls, and bilingual KA/EN support.",
    category: "Creator Platform",
    featured: true,
    img: "/projects/getube.png",
    stack: ["SvelteKit", "TypeScript", "Tailwind CSS", "AI Studio", "Gamification"],
    link: "https://getube.vercel.app/",
    accentHex: "#F43F5E",
    year: "2026",
  },
  {
    id: 5,
    title: "Neon Vault",
    subtitle: "21-Game 60fps PixiJS Casino & Arcade Platform",
    des: "Play 21 luxury originals, 6×5 cascading & 3×3 retro video slots, Crash, Blackjack, Roulette, and VIP tables with silky 60fps PixiJS gameplay and instant play-money payouts.",
    longDes:
      "High-frame-rate browser gaming platform engineered with Next.js, TypeScript, and PixiJS WebGL rendering. Features 21 playable originals, cascading & retro video slots, classic Vegas table games, audio engine, live wallet & history tracking, and instant play credits.",
    category: "Gaming",
    featured: true,
    img: "/projects/neon-vault.png",
    stack: ["Next.js", "TypeScript", "PixiJS (60fps)", "WebGL / Canvas", "Tailwind CSS"],
    link: "https://rezis-games.vercel.app/",
    accentHex: "#34D399",
    year: "2026",
  },
];

export const ORIGIN_HUB = {
  city: "Tbilisi, Georgia",
  lat: 41.72,
  lon: 44.83,
  coordsLabel: "41.72° N · 44.83° E",
};

export const mapProjectNodes: MapProjectNode[] = [
  {
    id: "headspace",
    title: "Headspace",
    role: "Senior Software Engineer",
    kind: "Enterprise",
    location: "Santa Monica, USA",
    regionTag: "US West · Global Wellness",
    lat: 34.02,
    lon: -118.49,
    coordsLabel: "34.02° N · 118.49° W",
    summary:
      "High-scale mental health & mindfulness web platform engineered for tens of millions of active global members.",
    stack: ["TypeScript", "React", "Next.js", "Node.js", "GraphQL"],
    image: "/projects/headspace.jpg",
    link: "https://www.headspace.com/",
    accentHex: "#F47D31",
  },
  {
    id: "myfreecarvalue",
    title: "MyFreeCarValue",
    role: "Forward Deployed Engineer",
    kind: "Enterprise",
    location: "Austin, USA",
    regionTag: "US Central · Auto FinTech",
    lat: 29.5,
    lon: -97.74,
    coordsLabel: "30.27° N · 97.74° W",
    summary:
      "Embedded Forward Deployed Engineer shipping instant diminished-value and total-loss auto claim valuation workflows.",
    stack: ["Forward Deployed", "TypeScript", "Next.js", "Valuation APIs"],
    image: "/projects/myfreecarvalue.jpg",
    link: "https://myfreecarvalue.com/",
    accentHex: "#14B8A6",
  },
  {
    id: "tory-burch",
    title: "Tory Burch",
    role: "Senior Full-Stack Engineer",
    kind: "Enterprise",
    location: "New York, USA",
    regionTag: "US East · Luxury Commerce",
    lat: 40.71,
    lon: -74.01,
    coordsLabel: "40.71° N · 74.01° W",
    summary:
      "Luxury global e-commerce flagship crafted for sub-second product discovery, editorial motion, and seasonal traffic surges.",
    stack: ["TypeScript", "React", "Next.js", "E-Commerce", "Motion UI"],
    image: "/projects/toryburch.jpg",
    link: "https://www.toryburch.com/",
    accentHex: "#D4AF37",
  },
  {
    id: "timewarp",
    title: "TimeWarp Music",
    role: "Full-Stack Software Engineer",
    kind: "Enterprise",
    location: "Nashville, USA",
    regionTag: "US Music Hub · Live Community",
    lat: 36.16,
    lon: -86.78,
    coordsLabel: "36.16° N · 86.78° W",
    summary:
      "Live concert memories, Spotify artist sync, venue check-ins, and rare memorabilia platform connecting music fans worldwide.",
    stack: ["TypeScript", "React", "Next.js", "Spotify OAuth"],
    image: "/projects/timewarp.png",
    link: "https://www.timewarpmusic.net/",
    accentHex: "#FACC15",
  },
  {
    id: "scaffoldworks",
    title: "ScaffoldWorks AI",
    role: "Senior Full-Stack Engineer",
    kind: "Enterprise",
    location: "London, UK",
    regionTag: "UK · Personal AI Partner",
    lat: 54.5,
    lon: -4.2,
    coordsLabel: "51.51° N · 0.13° W",
    summary:
      "Personalized AI partner & Blueprint Engine platform built in London that learns how you think and amplifies creative judgment.",
    stack: ["TypeScript", "React", "Next.js", "AI Workflows"],
    image: "/projects/scaffoldworks.png",
    link: "https://scaffoldworks.ai/",
    accentHex: "#F43F5E",
  },
  {
    id: "philips",
    title: "Philips",
    role: "Full-Stack / Frontend Engineer",
    kind: "Enterprise",
    location: "Amsterdam, Netherlands",
    regionTag: "EU West · HealthTech",
    lat: 52.37,
    lon: 4.9,
    coordsLabel: "52.37° N · 4.90° E",
    summary:
      "Multi-market enterprise health technology & consumer storefront architecture serving dozens of global locales.",
    stack: ["TypeScript", "Micro-Frontends", "Enterprise CMS", "Performance"],
    image: "/projects/philips.jpg",
    link: "https://www.philips.com/",
    accentHex: "#00A8E8",
  },
  {
    id: "cinebridge",
    title: "CineBridge",
    role: "Creator & Full-Stack",
    kind: "Personal",
    location: "Lisbon · EU Edge",
    regionTag: "Global Edge · Cinema Hub",
    lat: 38.72,
    lon: -9.14,
    coordsLabel: "38.72° N · 9.14° W",
    summary:
      "Film & TV discovery platform with legal streaming lookup, actor filmographies, curated collections, and cinema visit diary.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/cinebridge.jpg",
    link: "https://cinebridge-delta.vercel.app/",
    accentHex: "#F59E0B",
  },
  {
    id: "getube",
    title: "GeTube",
    role: "Creator & Full-Stack",
    kind: "Personal",
    location: "Black Sea · Caucasus Hub",
    regionTag: "Georgia · Creator Community",
    lat: 41.0,
    lon: 29.0,
    coordsLabel: "41.62° N · 41.63° E",
    summary:
      "Live pulse of Georgian YouTube featuring a real-time creator hype exchange, AI roast studio, caption battles, and XP polls.",
    stack: ["SvelteKit", "TypeScript", "AI Studio", "Gamification"],
    image: "/projects/getube.png",
    link: "https://getube.vercel.app/",
    accentHex: "#F43F5E",
  },
  {
    id: "georestaurants",
    title: "GeoRestaurants",
    role: "Creator & Full-Stack",
    kind: "Personal",
    location: "Tbilisi, Georgia",
    regionTag: "Origin HQ · Dining Discovery",
    lat: 41.72,
    lon: 44.83,
    coordsLabel: "41.72° N · 44.83° E",
    summary:
      "Bilingual culinary platform for Georgia — interactive menus, photos, recipes, 13+ venue filters, reviews, and table booking.",
    stack: ["Next.js", "TypeScript", "i18n (EN/KA)", "Full-Stack"],
    image: "/projects/georestaurants.png",
    link: "https://www.georestaurants.com/en",
    accentHex: "#D97706",
  },
  {
    id: "financinio",
    title: "Financinio",
    role: "Creator & Full-Stack",
    kind: "Personal",
    location: "Singapore · Global Edge",
    regionTag: "Global PWA · AI Wealth",
    lat: 1.35,
    lon: 103.82,
    coordsLabel: "1.35° N · 103.82° E",
    summary:
      "AI-powered personal finance & wealth command center built as a fast multilingual SvelteKit PWA with real-time analytics.",
    stack: ["SvelteKit", "TypeScript", "AI Insights", "PWA"],
    image: "/projects/financinio.jpg",
    link: "https://financinio.vercel.app/",
    accentHex: "#10B981",
  },
  {
    id: "neon-vault",
    title: "Neon Vault",
    role: "Creator & WebGL Engineer",
    kind: "Personal",
    location: "Tokyo · APAC 60fps Edge",
    regionTag: "APAC Edge · 21-Game Vault",
    lat: 35.68,
    lon: 139.65,
    coordsLabel: "35.68° N · 139.65° E",
    summary:
      "21 luxury originals, cascading & retro video slots, and classic VIP tables powered by 60fps PixiJS WebGL rendering.",
    stack: ["Next.js", "TypeScript", "PixiJS (60fps)", "WebGL"],
    image: "/projects/neon-vault.png",
    link: "https://rezis-games.vercel.app/",
    accentHex: "#34D399",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Collaborating with Rezi was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Rezi's enthusiasm for every facet of engineering truly stands out—if you're seeking to elevate your product, Rezi is the ideal partner.",
    name: "Nugo Bibilashvili",
    title: "Frontend Developer · LineDevltd",
    img: "/nugo-profile.svg",
  },
  {
    quote:
      "Definitely recommend hiring Rezi—amazing mentorship skills and my favorite senior developer I've worked with. Thorough and professional in code, architecture discussions, team communication, and delivery. Any team would be lucky to have him.",
    name: "Beka Eloshvili",
    title: "Software Developer · Digital Institute",
    img: "/beqa-profile.svg",
  },
  {
    quote:
      "Rezi was our first developer when we launched our brand and needed our web presence live fast. He delivered everything in just two weeks with outstanding craft that made FreshLime stand out immediately. Highly recommended!",
    name: "FreshLime",
    title: "Fitness & Lifestyle Brand",
    img: "/freshlime-profile.svg",
  },
  {
    quote:
      "Rezi transformed the frontend engineering culture at our company—without him we wouldn't be where we are today. Beyond shipping exceptional software, he taught over 100 students in our academy. Working with him is pure joy.",
    name: "LineDevltd",
    title: "Full-Stack Web Engineering Studio",
    img: "/khazi-logo.svg",
  },
];

export const approachPhases = [
  {
    phase: "Phase 01",
    title: "Architecture & Strategy",
    subtitle: "Systems Thinking First",
    des: "We align on product goals, scale constraints, data flow, and UX architecture—choosing the sharpest tools across TypeScript, Rust, and modern frontend frameworks before writing a line of code.",
    accent: "emerald",
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
    borderGlow: "rgba(16, 185, 129, 0.45)",
    dotColor: "#10B981",
  },
  {
    phase: "Phase 02",
    title: "High-Velocity Engineering",
    subtitle: "Full-Stack Craft & Motion",
    des: "From resilient backend APIs and type-safe schemas to fluid 60fps UI interactions, I ship iteratively with transparent updates, automated quality checks, and ruthless attention to detail.",
    accent: "lime",
    gradient: "from-lime-500/20 via-emerald-500/10 to-transparent",
    borderGlow: "rgba(132, 204, 22, 0.45)",
    dotColor: "#84CC16",
  },
  {
    phase: "Phase 03",
    title: "Performance & Launch",
    subtitle: "Battle-Tested at Scale",
    des: "Before shipping, every interaction is profiled for Core Web Vitals, accessibility, security, and edge resilience—delivering software that feels instantaneous and scales effortlessly.",
    accent: "cyan",
    gradient: "from-cyan-500/25 via-sky-500/10 to-transparent",
    borderGlow: "rgba(6, 182, 212, 0.45)",
    dotColor: "#06B6D4",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/rezis-work",
  },
  {
    id: 2,
    name: "Toptal",
    img: "/toptal.svg",
    link: "https://www.toptal.com/developers/resume/rezi-karanadze",
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/rezi-karanadze/",
  },
];

export const CONTACT_EMAIL = "karanadzerevazi@gmail.com";
