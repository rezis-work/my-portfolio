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
  category: "FinTech" | "Entertainment" | "E-Commerce" | "Real-Time";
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

export const navItems: NavItem[] = [
  { name: "About", link: "#about" },
  { name: "Enterprise", link: "#enterprise" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const heroStats = [
  { value: 7, suffix: "+", label: "Years Engineering" },
  { value: 100, suffix: "+", label: "Engineers Mentored" },
  { value: 4, suffix: "+", label: "Flagship Platforms" },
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
    title: "Foom",
    subtitle: "Real-Time Video Conferencing App",
    des: "Simplify video conferencing with instant meeting rooms, scheduling, screen sharing, and crystal-clear real-time streams.",
    longDes:
      "Full-stack video conferencing application powered by Stream Video SDK, Next.js, and TypeScript with secure authentication, personal meeting rooms, recording support, and real-time participant controls.",
    category: "Real-Time",
    img: "/portfolio-img-4.svg",
    stack: ["Next.js", "TypeScript", "Stream SDK", "Tailwind CSS", "Clerk"],
    link: "https://foom-app.vercel.app",
    accentHex: "#6366F1",
    year: "2024",
  },
  {
    id: 4,
    title: "FaBank",
    subtitle: "Multi-Account Online Banking Platform",
    des: "Connect bank accounts, monitor live balances, execute peer-to-peer transfers, and analyze transaction history in one unified dashboard.",
    longDes:
      "Modern FinTech banking interface engineered with Next.js and TypeScript featuring real-time balance overviews, categorized spending analytics, and streamlined fund transfers.",
    category: "FinTech",
    img: "/portfolio-img-1.svg",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Chart.js"],
    link: "https://fabank.vercel.app",
    accentHex: "#38BDF8",
    year: "2024",
  },
  {
    id: 5,
    title: "Fasafe",
    subtitle: "Smart Expense & Budget Controller",
    des: "Take full control of personal budgets, recurring expenses, and financial targets with an intuitive, clean analytics UI.",
    longDes:
      "Expense tracking and budget management web application designed for rapid entry, visual category breakdowns, and clear monthly spending guardrails.",
    category: "FinTech",
    img: "/portfolio-img-3.svg",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://fasafe.vercel.app",
    accentHex: "#A855F7",
    year: "2024",
  },
  {
    id: 6,
    title: "Famazona",
    subtitle: "Full-Stack E-Commerce Storefront",
    des: "End-to-end online clothing store with authentication, cart orchestration, order history, and PayPal checkout integration.",
    longDes:
      "Full-stack commerce application built across Node.js, React, and TypeScript with inventory browsing, persistent shopping carts, and integrated PayPal payment processing.",
    category: "E-Commerce",
    img: "/portfolio-img-2.svg",
    stack: ["Node.js", "React", "TypeScript", "Next.js", "PayPal API"],
    link: "https://famazona.onrender.com",
    accentHex: "#EC4899",
    year: "2024",
  },
  {
    id: 7,
    title: "Fizza",
    subtitle: "Fast Online Pizza Ordering Experience",
    des: "Streamlined, responsive pizza ordering storefront with live menu customization, instant cart calculation, and rapid checkout flow.",
    longDes:
      "Interactive food-ordering frontend focused on zero-friction UX, snappy animations, and clean cart state management.",
    category: "E-Commerce",
    img: "/protfolio-img-5.png",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    link: "https://fizza.vercel.app/",
    accentHex: "#F97316",
    year: "2024",
  },
];

export const workExperience: ExperienceItem[] = [
  {
    id: 1,
    period: "2023 — Present",
    title: "Senior Full-Stack & Forward Deployed Engineer",
    company: "Headspace · Philips · Tory Burch · MyFreeCarValue",
    location: "Remote · Global",
    desc: "Architecting high-scale frontend & backend systems across global consumer brands, forward-deployed customer engineering engagements, and independent SaaS products using TypeScript, Rust, and modern web frameworks.",
    highlights: [
      "Shipped production web platforms & design systems for Headspace, Philips, and Tory Burch",
      "Served as Forward Deployed Engineer on MyFreeCarValue, delivering end-to-end auto valuation & claims workflows",
      "Built high-performance backend services & tooling in Rust and Node.js / TypeScript across modern frontend ecosystems",
    ],
    tags: ["TypeScript", "Rust", "React / Next.js", "SvelteKit", "Node.js", "System Design"],
  },
  {
    id: 2,
    period: "2021 — 2023",
    title: "Full-Stack Engineer & Technical Mentor",
    company: "LineDevltd & Digital Institute Academy",
    location: "Tbilisi, Georgia",
    desc: "Owned core full-stack application architecture while mentoring 100+ aspiring engineers into production-ready frontend and full-stack developers.",
    highlights: [
      "Architected client platforms from concept to deployment with rapid delivery velocity",
      "Taught and mentored 100+ students in modern JavaScript, TypeScript, and React architecture",
      "Elevated engineering standards through code reviews, testing, and reusable UI foundations",
    ],
    tags: ["Full-Stack", "TypeScript", "React", "Node.js", "Mentorship"],
  },
  {
    id: 3,
    period: "2020 — 2021",
    title: "Mid-Level Frontend Engineer",
    company: "Interactive Gaming & Entertainment Platforms",
    location: "Tbilisi, Georgia",
    desc: "Engineered pixel-perfect online casino & interactive gaming experiences requiring 60fps animation fidelity, real-time state sync, and rock-solid reliability.",
    highlights: [
      "Built complex game interfaces and physics-driven micro-interactions with zero visual jank",
      "Collaborated tightly with designers and backend teams on real-time WebSocket game flows",
    ],
    tags: ["JavaScript", "TypeScript", "Canvas / Animations", "WebSockets", "Pixel-Perfect UI"],
  },
  {
    id: 4,
    period: "2019 — 2020",
    title: "Frontend Developer & Engineering Intern",
    company: "Early Product Studios & Web Platforms",
    location: "Tbilisi, Georgia",
    desc: "Laid deep foundations in JavaScript, React, interactive web games, and responsive web engineering—turning ambitious product ideas into shipped software.",
    highlights: [
      "Developed interactive web applications and browser-based games from scratch",
      "Mastered modern web fundamentals, responsive layout architecture, and component patterns",
    ],
    tags: ["React", "JavaScript", "HTML5 / CSS3", "Web Games"],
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
    accent: "violet",
    gradient: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
    borderGlow: "rgba(139, 92, 246, 0.45)",
    dotColor: "#A855F7",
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
    name: "X / Twitter",
    img: "/twit.svg",
    link: "https://x.com/shikuzeki",
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/rezi-karanadze/",
  },
];

export const CONTACT_EMAIL = "karanadzerevazi@gmail.com";
