export type Locale = "en" | "ka" | "es";

export const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: "en", label: "EN", native: "English" },
  { code: "ka", label: "KA", native: "ქართული" },
  { code: "es", label: "ES", native: "Español" },
];

export interface Dictionary {
  nav: {
    about: string;
    enterprise: string;
    projects: string;
    map: string;
    testimonials: string;
    contact: string;
    home: string;
    brands: string;
    work: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    bioBeforeName: string;
    bioAfterName: string;
    bioYears: string;
    bioMiddle: string;
    bioAfterStack: string;
    ctaPrimary: string;
    ctaCommand: string;
    trustedBy: string;
    scramble: string[];
    stats: { label: string }[];
  };
  bento: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    card1Badge: string;
    card1Title: string;
    card1Desc: string;
    pipeline: { title: string; sub: string }[];
    card2Badge: string;
    card2Title: string;
    card2Desc: string;
    card3Badge: string;
    card3Title: string;
    card3Desc: string;
    card5Badge: string;
    card5Title: string;
    card5Desc: string;
    card6Title: string;
    card6Desc: string;
    copyEmail: string;
    emailCopied: string;
  };
  enterprise: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    visit: string;
    explore: string;
    items: Record<
      string,
      {
        role: string;
        domain: string;
        badge: string;
        tagline: string;
        description: string;
        highlights: string[];
      }
    >;
  };
  projects: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    subtitlePrefix: string;
    featured: string;
    details: string;
    liveApp: string;
    close: string;
    launchLive: string;
    categories: Record<string, string>;
    items: Record<
      number,
      {
        subtitle: string;
        des: string;
        longDes: string;
      }
    >;
  };
  map: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    subtitleBefore: string;
    subtitleCity: string;
    subtitleAfter: string;
    allNodes: string;
    enterprise: string;
    personal: string;
    autoTourOn: string;
    autoTourPaused: string;
    originLabel: string;
    activeSignal: string;
    explore: string;
    kindEnterprise: string;
    kindPersonal: string;
    summaries: Record<string, { role: string; summary: string }>;
  };
  approach: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    phases: {
      phase: string;
      title: string;
      subtitle: string;
      des: string;
    }[];
  };
  testimonials: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
  };
  footer: {
    availability: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    ctaEmail: string;
    copiedPrefix: string;
    rights: string;
    crafted: string;
  };
  command: {
    placeholder: string;
    empty: string;
    copyEmail: string;
    emailCopied: string;
    toggleTheme: string;
    switchLang: string;
    groups: {
      quick: string;
      nav: string;
      enterprise: string;
      projects: string;
      social: string;
    };
    jumpTo: string;
    open: string;
    footerTitle: string;
    footerHint: string;
  };
  pwa: {
    title: string;
    subtitle: string;
    install: string;
    iosHint: string;
    dismiss: string;
  };
}

export const translations: Record<Locale, Dictionary> = {
  en: {
    nav: {
      about: "About",
      enterprise: "Enterprise",
      projects: "Projects",
      map: "Global Map",
      testimonials: "Testimonials",
      contact: "Contact",
      home: "Home",
      brands: "Brands",
      work: "Work",
    },
    hero: {
      badge: "7+ Years · Senior Full-Stack Software Engineer",
      titleStart: "Architecting",
      titleHighlight: "High-Scale Web",
      titleEnd: "& Resilient Systems",
      bioBeforeName: "Hi, I'm",
      bioAfterName: "— a full-stack software engineer with",
      bioYears: "7+ years of experience",
      bioMiddle: "across backend and frontend engineering in",
      bioAfterStack:
        "and every modern frontend framework. Shipping battle-tested platforms for global brands and ambitious products.",
      ctaPrimary: "Explore Enterprise & Projects",
      ctaCommand: "Command Palette",
      trustedBy: "Engineered Production Web Experiences For",
      scramble: [
        "TypeScript · Rust · Full-Stack Systems",
        "React · Next.js · SvelteKit · Vue · Angular",
        "Headspace · Philips · Tory Burch · MyFreeCarValue",
        "Forward Deployed & High-Scale Web Engineering",
      ],
      stats: [
        { label: "Years Engineering" },
        { label: "Engineers Mentored" },
        { label: "Flagship Platforms" },
        { label: "End-to-End Ownership" },
      ],
    },
    bento: {
      eyebrow: "01 / Engineering DNA",
      headingStart: "Full-Stack Depth,",
      headingHighlight: "Systems Precision",
      card1Badge: "End-to-End Systems",
      card1Title: "From Rust Backends to 60fps Interfaces",
      card1Desc:
        "7+ years bridging low-latency backend services, strict TypeScript contracts, and fluid multi-framework frontends that scale cleanly to millions of users.",
      pipeline: [
        { title: "Frontend Layer", sub: "React · Next · Svelte · Vue" },
        { title: "Edge & API Mesh", sub: "TypeScript · GraphQL · WS" },
        { title: "Core Services", sub: "Rust · Node.js · Postgres" },
      ],
      card2Badge: "Global Collaboration",
      card2Title: "Seamless Across US & EU Time Zones",
      card2Desc:
        "Based in Tbilisi, Georgia — experienced shipping daily with distributed engineering teams across America and Europe.",
      card3Badge: "Polyglot Stack",
      card3Title: "TypeScript, Rust & Every Modern Frontend Framework",
      card3Desc:
        "Framework-agnostic mastery — choosing the sharpest architecture for each product rather than forcing one tool everywhere.",
      card5Badge: "Mentorship & Craft",
      card5Title: "Mentored 100+ Engineers Into Production",
      card5Desc:
        "Beyond shipping code, I love raising engineering bars — teaching modern architecture, TypeScript rigor, clean abstractions, and product thinking.",
      card6Title: "Ready to build something extraordinary?",
      card6Desc: "One click to grab my direct email.",
      copyEmail: "Copy my email",
      emailCopied: "Email Copied!",
    },
    enterprise: {
      eyebrow: "02 / Global Enterprise Impact",
      headingStart: "Flagship Platforms for",
      headingHighlight: "World-Class Brands",
      subtitle:
        "High-scale consumer and enterprise digital products engineered for global traffic, uncompromising design fidelity, and rock-solid performance.",
      visit: "Visit",
      explore: "Explore",
      items: {
        headspace: {
          role: "Senior Software Engineer",
          domain: "Mental Health & Digital Wellness",
          badge: "Global Wellness",
          tagline: "Mindfulness & mental health platform serving tens of millions globally",
          description:
            "Engineered high-scale web experiences, resilient full-stack architecture, and accessible interactive flows for Headspace's global mental health and meditation ecosystem.",
          highlights: [
            "Built high-throughput, accessible web experiences for millions of active members",
            "Delivered modular TypeScript design systems and performance-critical frontend architectures",
            "Collaborated across product, design, and backend services to ship seamless user journeys",
          ],
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          domain: "Health Technology & Consumer Innovation",
          badge: "Enterprise HealthTech",
          tagline: "Global enterprise web platform across dozens of international locales",
          description:
            "Contributed to Philips' flagship enterprise digital storefront and health-tech product ecosystem, focusing on modular UI architecture, Core Web Vitals optimization, and cross-market scalability.",
          highlights: [
            "Engineered reusable multi-market web components serving international Philips storefronts",
            "Optimized rendering pipelines, bundle budgets, and accessibility to strict enterprise standards",
            "Integrated scalable CMS & commerce APIs with resilient TypeScript frontend layers",
          ],
        },
        "tory-burch": {
          role: "Senior Frontend / Full-Stack Engineer",
          domain: "Luxury Global E-Commerce",
          badge: "Luxury E-Commerce",
          tagline: "High-fashion luxury digital flagship built for speed & conversion",
          description:
            "Crafted pixel-perfect luxury shopping experiences, fluid editorial merchandising modules, and responsive checkout journeys for Tory Burch's global e-commerce platform.",
          highlights: [
            "Delivered luxury-grade animations, editorial lookbooks, and sub-second product discovery",
            "Engineered scalable storefront components supporting global traffic spikes & seasonal drops",
            "Maintained uncompromising visual precision across desktop, tablet, and mobile devices",
          ],
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          domain: "Automotive FinTech & Claims Intelligence",
          badge: "Forward Deployed · Auto FinTech",
          tagline: "Instant diminished value & total loss claim valuation platform",
          description:
            "Operated as a Forward Deployed Engineer partnering directly with domain stakeholders to rapidly architect, deploy, and iterate on vehicle valuation pipelines and high-converting claim estimate journeys.",
          highlights: [
            "Embedded directly with product & claims experts to ship production valuation workflows at high speed",
            "Engineered responsive diminished-value and total-loss estimation flows with instant market feedback",
            "Owned full-stack delivery from TypeScript UI & lead funnels to backend valuation integrations",
          ],
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          domain: "Personalized AI Partner Platform",
          badge: "AI Platform · London",
          tagline: "AI partner that learns how you think — your angles, instincts & judgment",
          description:
            "Engineered core web platform experiences, interactive Blueprint Engine onboarding flows, and scalable full-stack product infrastructure for SCAFFOLD.",
          highlights: [
            "Built fluid interactive AI interviewing & Blueprint Engine web interfaces for personalized cognitive profiling",
            "Shipped subscription onboarding, member portal architecture, and responsive editorial landing experiences",
            "Engineered clean TypeScript full-stack workflows balancing AI streaming latency with crisp UI craft",
          ],
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          domain: "Music Community & Live Concert Memorabilia",
          badge: "Music & Community",
          tagline: "Where the encore never ends — relive shows, connect with fans & collect",
          description:
            "Built interactive community, concert-memory, and collector platform features for TimeWarp — connecting live music fans around iconic venues, Spotify artist imports, and rare memorabilia.",
          highlights: [
            "Engineered multi-provider authentication & Spotify artist import flows for instant fan onboarding",
            "Crafted tactile concert ticket stubs, venue showcase cards, and community attendance feeds",
            "Delivered scalable TypeScript frontend and backend social/collection data models",
          ],
        },
      },
    },
    projects: {
      eyebrow: "03 / Personal Products & Labs",
      headingStart: "Selected",
      headingHighlight: "Personal Projects",
      subtitlePrefix: "Independent products I designed, engineered, and shipped end-to-end —",
      featured: "Featured",
      details: "Details",
      liveApp: "Live App",
      close: "Close",
      launchLive: "Launch Live App",
      categories: {
        All: "All",
        FinTech: "FinTech",
        Entertainment: "Entertainment",
        "Food & Discovery": "Food & Discovery",
        "Creator Platform": "Creator Platform",
        Gaming: "Gaming",
      },
      items: {
        1: {
          subtitle: "AI Personal Finance & Wealth Platform",
          des: "AI-powered personal finance & wealth command center with real-time portfolio intelligence, smart budgeting, and multilingual PWA experience.",
          longDes:
            "Built with SvelteKit and TypeScript as an installable Progressive Web App, Financinio delivers intelligent cash-flow tracking, wealth growth visualizations, AI financial insights, and seamless English & Georgian localization.",
        },
        2: {
          subtitle: "Film Discovery & Personal Cinema Diary",
          des: "Discover movies & TV series, check legal streaming availability, curate themed collections, explore filmographies, and log every cinema visit.",
          longDes:
            "A rich Next.js and TypeScript platform for cinephiles combining deep film & TV discovery, streaming availability, actor filmographies, curated collections, and a private cinema visit diary.",
        },
        3: {
          subtitle: "Georgia's Dining, Menus & Table Discovery Hub",
          des: "Discover Georgian and international restaurants across Tbilisi — interactive menus, photos, recipes, reviews, category filters, and table booking in one place.",
          longDes:
            "Full-stack bilingual dining discovery platform built with Next.js and TypeScript for exploring Georgia's culinary scene with instant dish search, 13+ venue filters, menus, recipes, and reviews.",
        },
        4: {
          subtitle: "Georgian YouTube Creator Pulse & AI Community Hub",
          des: "Live pulse of Georgian YouTube featuring a creator hype exchange, AI roast & meme studio, daily caption battles, hype/cringe polls, quizzes, and creator shop.",
          longDes:
            "Interactive community hub engineered with SvelteKit and TypeScript for Georgian YouTube fans and creators with a live hype ticker, XP bounties, AI studio tools, and bilingual KA/EN support.",
        },
        5: {
          subtitle: "21-Game 60fps PixiJS Casino & Arcade Platform",
          des: "Play 21 luxury originals, 6×5 cascading & 3×3 retro video slots, Crash, Blackjack, Roulette, and VIP tables with silky 60fps PixiJS gameplay.",
          longDes:
            "High-frame-rate browser gaming platform engineered with Next.js, TypeScript, and PixiJS WebGL rendering featuring 21 playable originals, cascading & retro video slots, table games, and live wallet tracking.",
        },
      },
    },
    map: {
      eyebrow: "04 / Global Engineering Footprint",
      headingStart: "Built in Georgia,",
      headingHighlight: "Shipped Worldwide",
      subtitleBefore:
        "Interactive mission-control map tracing every enterprise brand and personal product launched from",
      subtitleCity: "Tbilisi, Georgia",
      subtitleAfter:
        "across North America, Europe, and APAC. Tap any glowing node to inspect.",
      allNodes: "All Nodes",
      enterprise: "Enterprise",
      personal: "Personal",
      autoTourOn: "Auto-Tour: ON",
      autoTourPaused: "Auto-Tour: PAUSED",
      originLabel: "ORIGIN: TBILISI, GE",
      activeSignal: "ACTIVE SIGNAL:",
      explore: "Explore",
      kindEnterprise: "Enterprise",
      kindPersonal: "Personal",
      summaries: {
        headspace: {
          role: "Senior Software Engineer",
          summary:
            "High-scale mental health & mindfulness web platform engineered for tens of millions of active global members.",
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          summary:
            "Embedded Forward Deployed Engineer shipping instant diminished-value and total-loss auto claim valuation workflows.",
        },
        "tory-burch": {
          role: "Senior Full-Stack Engineer",
          summary:
            "Luxury global e-commerce flagship crafted for sub-second product discovery, editorial motion, and seasonal traffic surges.",
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          summary:
            "Multi-market enterprise health technology & consumer storefront architecture serving dozens of global locales.",
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          summary:
            "Personalized AI partner & Blueprint Engine platform built in London that learns how you think and amplifies creative judgment.",
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          summary:
            "Live concert memories, Spotify artist sync, venue check-ins, and rare memorabilia platform connecting music fans worldwide.",
        },
        cinebridge: {
          role: "Creator & Full-Stack",
          summary:
            "Film & TV discovery platform with legal streaming lookup, actor filmographies, curated collections, and cinema visit diary.",
        },
        getube: {
          role: "Creator & Full-Stack",
          summary:
            "Live pulse of Georgian YouTube featuring a real-time creator hype exchange, AI roast studio, caption battles, and XP polls.",
        },
        georestaurants: {
          role: "Creator & Full-Stack",
          summary:
            "Bilingual culinary platform for Georgia — interactive menus, photos, recipes, 13+ venue filters, reviews, and table booking.",
        },
        financinio: {
          role: "Creator & Full-Stack",
          summary:
            "AI-powered personal finance & wealth command center built as a fast multilingual SvelteKit PWA with real-time analytics.",
        },
        "neon-vault": {
          role: "Creator & WebGL Engineer",
          summary:
            "21 luxury originals, cascading & retro video slots, and classic VIP tables powered by 60fps PixiJS WebGL rendering.",
        },
      },
    },
    approach: {
      eyebrow: "05 / Engineering Process",
      headingStart: "How I",
      headingHighlight: "Architect & Ship",
      phases: [
        {
          phase: "Phase 01",
          title: "Architecture & Strategy",
          subtitle: "Systems Thinking First",
          des: "We align on product goals, scale constraints, data flow, and UX architecture—choosing the sharpest tools across TypeScript, Rust, and modern frontend frameworks before writing a line of code.",
        },
        {
          phase: "Phase 02",
          title: "High-Velocity Engineering",
          subtitle: "Full-Stack Craft & Motion",
          des: "From resilient backend APIs and type-safe schemas to fluid 60fps UI interactions, I ship iteratively with transparent updates, automated quality checks, and ruthless attention to detail.",
        },
        {
          phase: "Phase 03",
          title: "Performance & Launch",
          subtitle: "Battle-Tested at Scale",
          des: "Before shipping, every interaction is profiled for Core Web Vitals, accessibility, security, and edge resilience—delivering software that feels instantaneous and scales effortlessly.",
        },
      ],
    },
    testimonials: {
      eyebrow: "06 / Voices & Endorsements",
      headingStart: "Trusted by",
      headingHighlight: "Teams & Founders",
    },
    footer: {
      availability: "Available for Select Projects & Senior Roles",
      headingStart: "Ready to Engineer Your",
      headingHighlight: "Next Breakthrough?",
      subtitle:
        "Whether you're scaling a high-traffic enterprise web platform, architecting a Rust/TypeScript backend, or launching a bold new product — let's talk.",
      ctaEmail: "Let's Get in Touch",
      copiedPrefix: "Copied",
      rights: "All rights reserved.",
      crafted: "Crafted with Next.js · TypeScript · PWA · Press ⌘K anywhere",
    },
    command: {
      placeholder: "Search projects, brands, theme, language, or actions...",
      empty: "No matching command found.",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied to Clipboard!",
      toggleTheme: "Toggle Dark / Light Mode",
      switchLang: "Switch Language",
      groups: {
        quick: "Quick Actions",
        nav: "Navigation",
        enterprise: "Enterprise Brands",
        projects: "Personal Projects",
        social: "Social",
      },
      jumpTo: "Jump to",
      open: "Open",
      footerTitle: "Rezi's Command Center",
      footerHint: "↑↓ Navigate · ↵ Select",
    },
    pwa: {
      title: "Install Rezi.dev App",
      subtitle: "Offline-ready portfolio with native app speed",
      install: "Install",
      iosHint: "Tap Share → Add to Home Screen",
      dismiss: "Later",
    },
  },

  ka: {
    nav: {
      about: "ჩემს შესახებ",
      enterprise: "ბრენდები",
      projects: "პროექტები",
      map: "რუკა",
      testimonials: "შეფასებები",
      contact: "კონტაქტი",
      home: "მთავარი",
      brands: "ბრენდები",
      work: "პროექტები",
    },
    hero: {
      badge: "7+ წელი · Senior Full-Stack პროგრამული ინჟინერი",
      titleStart: "ვაშენებ",
      titleHighlight: "მაღალმასშტაბიან ვებ",
      titleEnd: "და საიმედო სისტემებს",
      bioBeforeName: "გამარჯობა, მე ვარ",
      bioAfterName: "— Full-Stack პროგრამული ინჟინერი",
      bioYears: "7+ წლიანი გამოცდილებით",
      bioMiddle: "Backend და Frontend ინჟინერიაში",
      bioAfterStack:
        "და ყველა თანამედროვე Frontend ფრეიმვორკში. ვქმნი მაღალტრაფიკიან პლატფორმებს გლობალური ბრენდებისა და ამბიციური პროდუქტებისთვის.",
      ctaPrimary: "ნახე პროექტები და ბრენდები",
      ctaCommand: "ბრძანებების პანელი",
      trustedBy: "შექმნილი პროდაქშენ სისტემები გლობალური ბრენდებისთვის",
      scramble: [
        "TypeScript · Rust · Full-Stack სისტემები",
        "React · Next.js · SvelteKit · Vue · Angular",
        "Headspace · Philips · Tory Burch · MyFreeCarValue",
        "Forward Deployed და მაღალმასშტაბიანი ვებ არქიტექტურა",
      ],
      stats: [
        { label: "წელი ინჟინერიაში" },
        { label: "გაზრდილი დეველოპერი" },
        { label: "გლობალური პლატფორმა" },
        { label: "სრული ციკლის ფლობა" },
      ],
    },
    bento: {
      eyebrow: "01 / საინჟინრო დნმ",
      headingStart: "Full-Stack სიღრმე,",
      headingHighlight: "სისტემური სიზუსტე",
      card1Badge: "სრული არქიტექტურა",
      card1Title: "Rust ბექენდიდან 60fps ინტერფეისებამდე",
      card1Desc:
        "7+ წელი დაბალი ლატენტურობის სერვისების, მკაცრი TypeScript კონტრაქტებისა და ულტრა-სწრაფი ფრონტენდ სისტემების აგებაში მილიონობით მომხმარებლისთვის.",
      pipeline: [
        { title: "Frontend შრე", sub: "React · Next · Svelte · Vue" },
        { title: "Edge & API", sub: "TypeScript · GraphQL · WS" },
        { title: "ბირთვული სერვისები", sub: "Rust · Node.js · Postgres" },
      ],
      card2Badge: "გლობალური თანამშრომლობა",
      card2Title: "მოქნილი აშშ-სა და ევროპის დროის ზონებში",
      card2Desc:
        "თბილისიდან ყოველდღიურად ვთანამშრომლობ განაწილებულ გუნდებთან ამერიკასა და ევროპაში.",
      card3Badge: "პოლიგლოტი სტეკი",
      card3Title: "TypeScript, Rust და ყველა თანამედროვე ფრეიმვორკი",
      card3Desc:
        "ფრეიმვორკ-აგნოსტიკური ოსტატობა — ყოველი პროდუქტისთვის საუკეთესო არქიტექტურის არჩევა.",
      card5Badge: "მენტორობა და ხარისხი",
      card5Title: "100+ ინჟინრის მენტორობა პროდაქშენამდე",
      card5Desc:
        "კოდის წერის მიღმა, ვზრდი გუნდების საინჟინრო სტანდარტებს — ვასწავლი თანამედროვე არქიტექტურას, TypeScript სიზუსტეს და პროდუქტულ აზროვნებას.",
      card6Title: "მზად ხარ შევქმნათ რაღაც განსაკუთრებული?",
      card6Desc: "ერთი დაწკაპუნებით დააკოპირე ჩემი მეილი.",
      copyEmail: "მეილის კოპირება",
      emailCopied: "მეილი დაკოპირდა!",
    },
    enterprise: {
      eyebrow: "02 / გლობალური ბრენდები",
      headingStart: "ფლაგმანი პლატფორმები",
      headingHighlight: "მსოფლიო ბრენდებისთვის",
      subtitle:
        "მაღალმასშტაბიანი ციფრული პროდუქტები შექმნილი გლობალური ტრაფიკისთვის, ვიზუალური სიზუსტითა და უმაღლესი წარმადობით.",
      visit: "გახსნა",
      explore: "გაიცანი",
      items: {
        headspace: {
          role: "Senior Software Engineer",
          domain: "მენტალური ჯანმრთელობა და ველნესი",
          badge: "გლობალური ველნესი",
          tagline: "მედიტაციისა და მენტალური ჯანმრთელობის პლატფორმა ათეულობით მილიონი მომხმარებლისთვის",
          description:
            "შევქმენი მაღალმასშტაბიანი ვებ გამოცდილებები, საიმედო Full-Stack არქიტექტურა და ხელმისაწვდომი ინტერაქტიული ნაკადები Headspace-ის გლობალური ეკოსისტემისთვის.",
          highlights: [
            "ავაწყვე მაღალდატვირთული, ხელმისაწვდომი ვებ ინტერფეისები მილიონობით აქტიური მომხმარებლისთვის",
            "შევქმენი მოდულური TypeScript დიზაინ-სისტემები და მაღალწარმადი ფრონტენდ არქიტექტურა",
            "პროდუქტის, დიზაინისა და ბექენდ გუნდებთან ერთად გამოვიყვანე უწყვეტი მომხმარებლის გზები",
          ],
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          domain: "ჯანმრთელობის ტექნოლოგიები",
          badge: "Enterprise HealthTech",
          tagline: "გლობალური კორპორატიული პლატფორმა ათობით საერთაშორისო ბაზრისთვის",
          description:
            "ვიმუშავე Philips-ის ფლაგმან ციფრულ პლატფორმაზე — მოდულური UI არქიტექტურის, Core Web Vitals ოპტიმიზაციისა და მულტი-რეგიონული მასშტაბირების მიმართულებით.",
          highlights: [
            "შევქმენი მრავალჯერადი გამოყენების კომპონენტები Philips-ის საერთაშორისო მაღაზიებისთვის",
            "დავაოპტიმიზირე რენდერინგი, ბანდლის ზომა და ხელმისაწვდომობა ენტერპრაიზ სტანდარტებზე",
            "დავაინტეგრირე CMS და კომერციული API-ები საიმედო TypeScript არქიტექტურით",
          ],
        },
        "tory-burch": {
          role: "Senior Frontend / Full-Stack Engineer",
          domain: "ლუქს კლასის გლობალური E-Commerce",
          badge: "ლუქს E-Commerce",
          tagline: "მაღალი მოდის ციფრული ფლაგმანი შექმნილი სისწრაფისა და კონვერსიისთვის",
          description:
            "შევქმენი პიქსელ-ზუსტი ლუქს შოპინგ გამოცდილება, ელეგანტური ანიმაციები და სწრაფი ჩექაუთ ნაკადები Tory Burch-ის გლობალური ონლაინ მაღაზიისთვის.",
          highlights: [
            "შევქმენი ლუქს კლასის ანიმაციები, ლუქბუქები და მყისიერი პროდუქტის ძიება",
            "ავაგე მასშტაბირებადი კომპონენტები გლობალური სეზონური პიკების გასაძლებად",
            "შევინარჩუნე უკომპრომისო ვიზუალური სიზუსტე დესკტოპსა და მობილურზე",
          ],
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          domain: "ავტო ფინტექი და სადაზღვევო შეფასება",
          badge: "Forward Deployed · Auto FinTech",
          tagline: "ავტომობილის ღირებულების დაკარგვისა და ზარალის მყისიერი შეფასების პლატფორმა",
          description:
            "ვიმუშავე Forward Deployed Engineer-ად უშუალოდ დარგის ექსპერტებთან — სწრაფად დავაპროექტე და გავუშვი ავტომობილის შეფასების სისტემები და მაღალკონვერსიული ნაკადები.",
          highlights: [
            "უშუალოდ პროდუქტისა და დაზღვევის ექსპერტებთან ერთად სწრაფად გავუშვი პროდაქშენ ფუნქციონალი",
            "შევქმენი სადაზღვევო ზარალის მყისიერი გამოთვლის ინტერაქტიული ნაკადები",
            "სრულად ვფლობდი Full-Stack მიწოდებას TypeScript UI-დან ბექენდ ინტეგრაციებამდე",
          ],
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          domain: "პერსონალიზებული AI პარტნიორის პლატფორმა",
          badge: "AI პლატფორმა · ლონდონი",
          tagline: "AI პარტნიორი, რომელიც სწავლობს შენს აზროვნებას, ინსტინქტებსა და ხედვას",
          description:
            "შევქმენი SCAFFOLD-ის ძირითადი ვებ პლატფორმა, Blueprint Engine-ის ინტერაქტიული ნაკადები და მასშტაბირებადი Full-Stack ინფრასტრუქტურა.",
          highlights: [
            "ავაგე AI ინტერვიუირებისა და Blueprint Engine-ის სწრაფი ინტერაქტიული ვებ ინტერფეისები",
            "გავუშვი გამოწერების სისტემა, მომხმარებლის პორტალი და ედიტორიალ ლენდინგი",
            "შევქმენი სუფთა TypeScript Full-Stack ნაკადები დაბალი ლატენტურობით",
          ],
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          domain: "მუსიკალური კომუნა და კონცერტების კოლექცია",
          badge: "მუსიკა და კომუნა",
          tagline: "სადაც ბისი არასდროს მთავრდება — გაიხსენე კონცერტები და შეაგროვე მოგონებები",
          description:
            "შევქმენი ინტერაქტიული კონცერტის მოგონებების, ვენიუებისა და მემორაბილიის პლატფორმის ფუნქციონალი TimeWarp-ისთვის Spotify ინტეგრაციით.",
          highlights: [
            "ავაგე მრავალპროვაიდერიანი ავტორიზაცია და Spotify არტისტების მყისიერი იმპორტი",
            "შევქმენი კონცერტის ბილეთების, ვენიუების ბარათებისა და ფანების კომუნის ნაკადები",
            "განვახორციელე მასშტაბირებადი TypeScript Frontend და Backend სოციალური მოდელები",
          ],
        },
      },
    },
    projects: {
      eyebrow: "03 / პერსონალური პროდუქტები",
      headingStart: "გამორჩეული",
      headingHighlight: "პერსონალური პროექტები",
      subtitlePrefix: "დამოუკიდებელი პროდუქტები, რომლებიც სრულად დავაპროექტე და გავუშვი —",
      featured: "ფლაგმანი",
      details: "დეტალები",
      liveApp: "გახსნა",
      close: "დახურვა",
      launchLive: "გახსენი ლაივ აპი",
      categories: {
        All: "ყველა",
        FinTech: "ფინტექი",
        Entertainment: "გართობა",
        "Food & Discovery": "რესტორნები",
        "Creator Platform": "კრეატორები",
        Gaming: "გეიმინგი",
      },
      items: {
        1: {
          subtitle: "AI პერსონალური ფინანსებისა და ქონების პლატფორმა",
          des: "ხელოვნური ინტელექტით გაძლიერებული პირადი ფინანსების მართვის ცენტრი რეალურ დროში ანალიტიკით, ბიუჯეტირებით და მულტიენოვანი PWA გამოცდილებით.",
          longDes:
            "შექმნილი SvelteKit-ით და TypeScript-ით როგორც ინსტალირებადი PWA — მოიცავს პორტფელის ზრდის ანალიტიკას, AI ფინანსურ რეკომენდაციებს და ქართულ/ინგლისურ ლოკალიზაციას.",
        },
        2: {
          subtitle: "ფილმების აღმოჩენა და კინოს პირადი დღიური",
          des: "აღმოაჩინე ფილმები და სერიალები, შეამოწმე ლეგალური სტრიმინგი, შექმენი კოლექციები, დაათვალიერე ფილმოგრაფიები და შეინახე ყოველი კინოვიზიტი.",
          longDes:
            "Next.js-სა და TypeScript-ზე შექმნილი პლატფორმა კინომანებისთვის — სტრიმინგ სერვისების ძიებით, მსახიობების ფილმოგრაფიითა და კინოს დღიურით.",
        },
        3: {
          subtitle: "საქართველოს რესტორნების, მენიუებისა და ჯავშნის ჰაბი",
          des: "იპოვე ქართული და საერთაშორისო რესტორნები თბილისში — მენიუები, ფოტოები, რეცეპტები, შეფასებები და მაგიდის დაჯავშნა ერთ სივრცეში.",
          longDes:
            "ბილინგვური Full-Stack პლატფორმა Next.js-სა და TypeScript-ზე — კერძების მყისიერი ძიებით, 13+ კატეგორიის ფილტრით, ციფრული მენიუებით და რეცეპტებით.",
        },
        4: {
          subtitle: "ქართული YouTube-ის პულსი და AI კომუნის ჰაბი",
          des: "ქართული YouTube-ის ცოცხალი პულსი: ჰაიპ-ბირჟა, AI როასტ და მემების სტუდია, დღის კაპშენ-ბრძოლა, ქვიზები და კრეატორების მაღაზია.",
          longDes:
            "SvelteKit-ითა და TypeScript-ით შექმნილი ინტერაქტიული პლატფორმა ქართველი იუთუბერების გულშემატკივრებისთვის — XP ბაუნთებით, AI ინსტრუმენტებით და ცოცხალი გამოკითხვებით.",
        },
        5: {
          subtitle: "21 თამაშიანი 60fps PixiJS კაზინო და არკადის პლატფორმა",
          des: "21 ორიგინალი თამაში, კასკადური და რეტრო სლოტები, Crash, Blackjack, Roulette და VIP მაგიდები 60fps PixiJS გრაფიკით.",
          longDes:
            "Next.js, TypeScript და PixiJS WebGL-ზე აწყობილი მაღალსიხშირიანი სათამაშო პლატფორმა 21 თამაშით, ხმის ძრავით და ვირტუალური საფულის სისტემით.",
        },
      },
    },
    map: {
      eyebrow: "04 / გლობალური საინჟინრო კვალი",
      headingStart: "შექმნილია საქართველოში,",
      headingHighlight: "გაშვებულია მსოფლიოში",
      subtitleBefore:
        "ინტერაქტიული რუკა, რომელიც აჩვენებს ყველა გლობალურ ბრენდსა და პერსონალურ პროდუქტს გაშვებულს",
      subtitleCity: "თბილისიდან, საქართველო",
      subtitleAfter:
        "ჩრდილოეთ ამერიკაში, ევროპასა და აზიაში. დააწკაპუნე ნებისმიერ მანათობელ წერტილს.",
      allNodes: "ყველა წერტილი",
      enterprise: "ბრენდები",
      personal: "პერსონალური",
      autoTourOn: "ავტო-ტური: ჩართულია",
      autoTourPaused: "ავტო-ტური: პაუზა",
      originLabel: "სათავე: თბილისი, GE",
      activeSignal: "აქტიური სიგნალი:",
      explore: "გახსენი",
      kindEnterprise: "ბრენდი",
      kindPersonal: "პერსონალური",
      summaries: {
        headspace: {
          role: "Senior Software Engineer",
          summary:
            "მაღალმასშტაბიანი მენტალური ჯანმრთელობის ვებ პლატფორმა ათეულობით მილიონი აქტიური მომხმარებლისთვის.",
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          summary:
            "Forward Deployed ინჟინერი ავტომობილის ღირებულების დაკარგვისა და სადაზღვევო შეფასების სისტემებზე.",
        },
        "tory-burch": {
          role: "Senior Full-Stack Engineer",
          summary:
            "ლუქს კლასის გლობალური ონლაინ მაღაზია მყისიერი ძიებით და მაღალი დატვირთვის გამძლეობით.",
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          summary:
            "მულტი-რეგიონული ჯანმრთელობის ტექნოლოგიების პლატფორმა ათობით საერთაშორისო ბაზრისთვის.",
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          summary:
            "ლონდონში შექმნილი პერსონალიზებული AI პარტნიორი და Blueprint Engine პლატფორმა.",
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          summary:
            "კონცერტის მოგონებების, Spotify სინქრონიზაციისა და იშვიათი მემორაბილიის მუსიკალური პლატფორმა.",
        },
        cinebridge: {
          role: "შემქმნელი & Full-Stack",
          summary:
            "ფილმების და სერიალების პლატფორმა ლეგალური სტრიმინგის ძიებით და კინოს პირადი დღიურით.",
        },
        getube: {
          role: "შემქმნელი & Full-Stack",
          summary:
            "ქართული YouTube-ის ცოცხალი ჰაბი ჰაიპ-ბირჟით, AI როასტ სტუდიით და კაპშენ-ბრძოლებით.",
        },
        georestaurants: {
          role: "შემქმნელი & Full-Stack",
          summary:
            "საქართველოს ბილინგვური კულინარიული პლატფორმა მენიუებით, ფილტრებით და მაგიდის დაჯავშნით.",
        },
        financinio: {
          role: "შემქმნელი & Full-Stack",
          summary:
            "AI ფინანსების მართვის სწრაფი მულტიენოვანი SvelteKit PWA პლატფორმა რეალურ დროში ანალიტიკით.",
        },
        "neon-vault": {
          role: "შემქმნელი & WebGL ინჟინერი",
          summary:
            "21 ორიგინალი თამაში, ვიდეო სლოტები და VIP მაგიდები 60fps PixiJS WebGL გრაფიკით.",
        },
      },
    },
    approach: {
      eyebrow: "05 / საინჟინრო პროცესი",
      headingStart: "როგორ ვაპროექტებ",
      headingHighlight: "და ვუშვებ პროდუქტებს",
      phases: [
        {
          phase: "ეტაპი 01",
          title: "არქიტექტურა და სტრატეგია",
          subtitle: "სისტემური აზროვნება",
          des: "კოდის დაწერამდე ვათანხმებთ პროდუქტის მიზნებს, მასშტაბირებას და UX არქიტექტურას — ვირჩევთ ზუსტ ინსტრუმენტებს TypeScript, Rust და თანამედროვე ფრეიმვორკებიდან.",
        },
        {
          phase: "ეტაპი 02",
          title: "სწრაფი და ზუსტი ინჟინერია",
          subtitle: "Full-Stack და ანიმაცია",
          des: "საიმედო ბექენდ API-ებიდან და ტიპიზირებული სქემებიდან 60fps ინტერფეისებამდე — ვმუშაობ გამჭვირვალე იტერაციებით და დეტალებზე მაქსიმალური ფოკუსით.",
        },
        {
          phase: "ეტაპი 03",
          title: "წარმადობა და გაშვება",
          subtitle: "მასშტაბზე გამოცდილი",
          des: "გაშვებამდე თითოეული ნაკადი მოწმდება Core Web Vitals, ხელმისაწვდომობის, უსაფრთხოების და სიჩქარის სტანდარტებზე.",
        },
      ],
    },
    testimonials: {
      eyebrow: "06 / რეკომენდაციები",
      headingStart: "გუნდებისა და",
      headingHighlight: "დამფუძნებლების ნდობა",
    },
    footer: {
      availability: "ღია ვარ გამორჩეული პროექტებისა და Senior როლებისთვის",
      headingStart: "მზად ხარ შევქმნათ შენი",
      headingHighlight: "შემდეგი დიდი პროდუქტი?",
      subtitle:
        "იქნება ეს მაღალტრაფიკიანი პლატფორმა, Rust/TypeScript ბექენდი თუ ახალი ამბიციური პროდუქტი — მომწერე.",
      ctaEmail: "დამიკავშირდი",
      copiedPrefix: "დაკოპირდა",
      rights: "ყველა უფლება დაცულია.",
      crafted: "შექმნილია Next.js · TypeScript · PWA · დააჭირე ⌘K",
    },
    command: {
      placeholder: "მოძებნე პროექტი, ბრენდი, თემა, ენა ან მოქმედება...",
      empty: "შესაბამისი ბრძანება ვერ მოიძებნა.",
      copyEmail: "მეილის კოპირება",
      emailCopied: "მეილი დაკოპირდა!",
      toggleTheme: "მუქი / ღია რეჟიმის შეცვლა",
      switchLang: "ენის შეცვლა",
      groups: {
        quick: "სწრაფი მოქმედებები",
        nav: "ნავიგაცია",
        enterprise: "გლობალური ბრენდები",
        projects: "პერსონალური პროექტები",
        social: "სოციალური",
      },
      jumpTo: "გადასვლა:",
      open: "გახსნა:",
      footerTitle: "რეზის ბრძანებების ცენტრი",
      footerHint: "↑↓ ნავიგაცია · ↵ არჩევა",
    },
    pwa: {
      title: "დააინსტალირე Rezi.dev აპი",
      subtitle: "ოფლაინ მხარდაჭერა და ნეიტივ აპის სისწრაფე",
      install: "ინსტალაცია",
      iosHint: "Share → Add to Home Screen",
      dismiss: "მოგვიანებით",
    },
  },

  es: {
    nav: {
      about: "Perfil",
      enterprise: "Empresas",
      projects: "Proyectos",
      map: "Mapa Global",
      testimonials: "Reseñas",
      contact: "Contacto",
      home: "Inicio",
      brands: "Marcas",
      work: "Proyectos",
    },
    hero: {
      badge: "7+ Años · Ingeniero de Software Senior Full-Stack",
      titleStart: "Arquitectando",
      titleHighlight: "Web a Gran Escala",
      titleEnd: "y Sistemas Resilientes",
      bioBeforeName: "Hola, soy",
      bioAfterName: "— ingeniero de software full-stack con",
      bioYears: "más de 7 años de experiencia",
      bioMiddle: "en ingeniería backend y frontend con",
      bioAfterStack:
        "y todos los frameworks frontend modernos. Construyendo plataformas probadas para marcas globales y productos ambiciosos.",
      ctaPrimary: "Explorar Empresas y Proyectos",
      ctaCommand: "Paleta de Comandos",
      trustedBy: "Experiencias Web en Producción Construidas Para",
      scramble: [
        "TypeScript · Rust · Sistemas Full-Stack",
        "React · Next.js · SvelteKit · Vue · Angular",
        "Headspace · Philips · Tory Burch · MyFreeCarValue",
        "Forward Deployed e Ingeniería Web de Alto Rendimiento",
      ],
      stats: [
        { label: "Años Programando" },
        { label: "Devs Mentoreados" },
        { label: "Plataformas Globales" },
        { label: "Propiedad End-to-End" },
      ],
    },
    bento: {
      eyebrow: "01 / ADN de Ingeniería",
      headingStart: "Profundidad Full-Stack,",
      headingHighlight: "Precisión Sistémica",
      card1Badge: "Sistemas End-to-End",
      card1Title: "De Backends en Rust a Interfaces a 60fps",
      card1Desc:
        "7+ años uniendo servicios backend de baja latencia, contratos estrictos en TypeScript y frontends fluidos multi-framework que escalan a millones de usuarios.",
      pipeline: [
        { title: "Capa Frontend", sub: "React · Next · Svelte · Vue" },
        { title: "Edge & API Mesh", sub: "TypeScript · GraphQL · WS" },
        { title: "Servicios Core", sub: "Rust · Node.js · Postgres" },
      ],
      card2Badge: "Colaboración Global",
      card2Title: "Fluidez Total entre Horarios de EE.UU. y Europa",
      card2Desc:
        "Con base en Tiflis, Georgia — acostumbrado a colaborar diariamente con equipos distribuidos en América y Europa.",
      card3Badge: "Stack Políglota",
      card3Title: "TypeScript, Rust y Cada Framework Frontend Moderno",
      card3Desc:
        "Dominio agnóstico de frameworks — eligiendo la mejor arquitectura para cada producto sin forzar una única herramienta.",
      card5Badge: "Mentoría y Excelencia",
      card5Title: "Más de 100 Ingenieros Mentoreados",
      card5Desc:
        "Más allá del código, elevo el estándar técnico enseñando arquitectura moderna, rigor en TypeScript, abstracciones limpias y visión de producto.",
      card6Title: "¿Listo para construir algo extraordinario?",
      card6Desc: "Un clic para copiar mi correo directo.",
      copyEmail: "Copiar mi correo",
      emailCopied: "¡Correo Copiado!",
    },
    enterprise: {
      eyebrow: "02 / Impacto Empresarial Global",
      headingStart: "Plataformas Insignia para",
      headingHighlight: "Marcas de Clase Mundial",
      subtitle:
        "Productos digitales a gran escala diseñados para tráfico global, precisión visual impecable y rendimiento sólido.",
      visit: "Visitar",
      explore: "Explorar",
      items: {
        headspace: {
          role: "Senior Software Engineer",
          domain: "Salud Mental y Bienestar Digital",
          badge: "Bienestar Global",
          tagline: "Plataforma de mindfulness y salud mental para decenas de millones de personas",
          description:
            "Construí experiencias web a gran escala, arquitectura full-stack resiliente y flujos interactivos accesibles para el ecosistema global de Headspace.",
          highlights: [
            "Desarrollé experiencias web accesibles de alto rendimiento para millones de miembros activos",
            "Entregué sistemas de diseño modulares en TypeScript y arquitecturas frontend optimizadas",
            "Colaboré con producto, diseño y backend para lanzar recorridos de usuario fluidos",
          ],
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          domain: "Tecnología Médica e Innovación",
          badge: "HealthTech Empresarial",
          tagline: "Plataforma web global presente en decenas de mercados internacionales",
          description:
            "Contribuí al ecosistema web insignia de Philips, enfocado en arquitectura UI modular, optimización de Core Web Vitals y escalabilidad multimercado.",
          highlights: [
            "Desarrollé componentes web reutilizables para tiendas internacionales de Philips",
            "Optimicé pipelines de renderizado, peso de bundles y accesibilidad bajo estándares enterprise",
            "Integré APIs de CMS y comercio con capas frontend sólidas en TypeScript",
          ],
        },
        "tory-burch": {
          role: "Senior Frontend / Full-Stack Engineer",
          domain: "E-Commerce de Lujo Global",
          badge: "E-Commerce de Lujo",
          tagline: "Tienda digital de alta moda diseñada para velocidad y conversión",
          description:
            "Creé experiencias de compra de lujo con precisión de píxel, módulos editoriales fluidos y procesos de pago ágiles para el flagship global de Tory Burch.",
          highlights: [
            "Entregué animaciones de lujo, lookbooks editoriales y descubrimiento instantáneo de productos",
            "Construí componentes escalables preparados para picos de tráfico y lanzamientos de temporada",
            "Mantuve máxima fidelidad visual en escritorio, tablet y móvil",
          ],
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          domain: "FinTech Automotriz y Reclamos",
          badge: "Forward Deployed · Auto FinTech",
          tagline: "Plataforma instantánea de valuación por pérdida total y valor disminuido",
          description:
            "Trabajé como Forward Deployed Engineer directamente junto a expertos del dominio para diseñar, desplegar e iterar flujos de valuación automotriz de alta conversión.",
          highlights: [
            "Integrado directamente con expertos de reclamos para lanzar flujos en producción a alta velocidad",
            "Construí calculadoras responsivas de valor disminuido y pérdida total con respuesta instantánea",
            "Propiedad full-stack desde la interfaz en TypeScript hasta integraciones backend de valuación",
          ],
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          domain: "Plataforma de Compañero IA Personalizado",
          badge: "Plataforma IA · Londres",
          tagline: "Un compañero IA que aprende cómo piensas — tus ángulos, instintos y criterio",
          description:
            "Construí experiencias web clave, flujos interactivos de Blueprint Engine e infraestructura full-stack escalable para SCAFFOLD.",
          highlights: [
            "Desarrollé interfaces interactivas de entrevistas IA y Blueprint Engine de perfil cognitivo",
            "Lancé suscripciones, arquitectura del portal de miembros y páginas editoriales responsivas",
            "Ingeniería full-stack en TypeScript optimizando streaming IA y fluidez visual",
          ],
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          domain: "Comunidad Musical y Memorabilia de Conciertos",
          badge: "Música y Comunidad",
          tagline: "Donde el bis nunca termina — revive conciertos, conecta con fans y colecciona",
          description:
            "Desarrollé funcionalidades comunitarias, recuerdos de conciertos y colección de memorabilia para TimeWarp con importación de Spotify.",
          highlights: [
            "Construí autenticación multiproveedor e importación instantánea de artistas desde Spotify",
            "Diseñé boletos digitales interactivos, tarjetas de recintos y feeds de asistencia de fans",
            "Entregué modelos sociales y de colecciones escalables en TypeScript full-stack",
          ],
        },
      },
    },
    projects: {
      eyebrow: "03 / Productos Propios y Laboratorio",
      headingStart: "Proyectos",
      headingHighlight: "Personales Destacados",
      subtitlePrefix: "Productos independientes que diseñé, programé y lancé de principio a fin —",
      featured: "Destacado",
      details: "Detalles",
      liveApp: "Ver App",
      close: "Cerrar",
      launchLive: "Abrir App en Vivo",
      categories: {
        All: "Todos",
        FinTech: "FinTech",
        Entertainment: "Cine",
        "Food & Discovery": "Gastronomía",
        "Creator Platform": "Creadores",
        Gaming: "Gaming",
      },
      items: {
        1: {
          subtitle: "Plataforma IA de Finanzas Personales y Patrimonio",
          des: "Centro de mando financiero impulsado por IA con análisis de portafolio en tiempo real, presupuestos inteligentes y experiencia PWA multilingüe.",
          longDes:
            "Construido con SvelteKit y TypeScript como PWA instalable, Financinio ofrece seguimiento de flujo de caja, gráficas de patrimonio, insights de IA y soporte en inglés y georgiano.",
        },
        2: {
          subtitle: "Descubrimiento de Cine y Diario Personal",
          des: "Descubre películas y series, consulta disponibilidad legal en streaming, crea colecciones, explora filmografías y registra cada visita al cine.",
          longDes:
            "Plataforma en Next.js y TypeScript para cinéfilos con búsqueda de streaming, filmografías completas, colecciones temáticas y un diario privado de cine.",
        },
        3: {
          subtitle: "Guía Gastronómica, Menús y Reservas de Georgia",
          des: "Encuentra restaurantes georgianos e internacionales en Tiflis — menús interactivos, fotos, recetas, reseñas, filtros y reservas en un solo lugar.",
          longDes:
            "Plataforma bilingüe full-stack en Next.js y TypeScript para explorar la escena culinaria de Georgia con búsqueda de platos, 13+ categorías y menús digitales.",
        },
        4: {
          subtitle: "Pulso de YouTube en Georgia y Hub Comunitario IA",
          des: "El pulso en vivo de YouTube en Georgia: bolsa de hype de creadores, estudio de memes y roasts con IA, batallas diarias, encuestas y tienda.",
          longDes:
            "Hub interactivo creado con SvelteKit y TypeScript para la comunidad de creadores en Georgia con ticker en tiempo real, recompensas XP y herramientas con IA.",
        },
        5: {
          subtitle: "Plataforma Arcade y Casino de 21 Juegos a 60fps en PixiJS",
          des: "Juega 21 originales de lujo, slots en cascada 6×5 y retro 3×3, Crash, Blackjack, Ruleta y mesas VIP a 60fps fluidos con PixiJS.",
          longDes:
            "Plataforma de juegos en navegador creada con Next.js, TypeScript y renderizado WebGL PixiJS con 21 juegos jugables, motor de audio y billetera virtual instantánea.",
        },
      },
    },
    map: {
      eyebrow: "04 / Huella de Ingeniería Global",
      headingStart: "Creado en Georgia,",
      headingHighlight: "Lanzado al Mundo",
      subtitleBefore:
        "Mapa interactivo de control que conecta cada marca global y producto personal lanzado desde",
      subtitleCity: "Tiflis, Georgia",
      subtitleAfter:
        "hacia Norteamérica, Europa y Asia-Pacífico. Toca cualquier nodo luminoso para explorar.",
      allNodes: "Todos",
      enterprise: "Empresas",
      personal: "Personales",
      autoTourOn: "Auto-Tour: ACTIVO",
      autoTourPaused: "Auto-Tour: PAUSA",
      originLabel: "ORIGEN: TIFLIS, GE",
      activeSignal: "SEÑAL ACTIVA:",
      explore: "Explorar",
      kindEnterprise: "Empresa",
      kindPersonal: "Personal",
      summaries: {
        headspace: {
          role: "Senior Software Engineer",
          summary:
            "Plataforma web de salud mental y meditación a gran escala para decenas de millones de usuarios.",
        },
        myfreecarvalue: {
          role: "Forward Deployed Engineer",
          summary:
            "Ingeniería Forward Deployed para flujos instantáneos de valuación automotriz y reclamos de seguros.",
        },
        "tory-burch": {
          role: "Senior Full-Stack Engineer",
          summary:
            "Tienda insignia de moda de lujo global optimizada para velocidad, animaciones y picos de tráfico.",
        },
        philips: {
          role: "Full-Stack / Frontend Engineer",
          summary:
            "Arquitectura web multimercado de tecnología médica y consumo para decenas de países.",
        },
        scaffoldworks: {
          role: "Senior Full-Stack Engineer",
          summary:
            "Plataforma londinense de compañero IA personalizado y Blueprint Engine que amplifica tu criterio creativo.",
        },
        timewarp: {
          role: "Full-Stack Software Engineer",
          summary:
            "Comunidad musical para revivir conciertos, sincronizar artistas de Spotify y coleccionar memorabilia única.",
        },
        cinebridge: {
          role: "Creador y Full-Stack",
          summary:
            "Plataforma de descubrimiento de cine con disponibilidad en streaming, filmografías y diario de cine.",
        },
        getube: {
          role: "Creador y Full-Stack",
          summary:
            "Hub comunitario de YouTube en Georgia con bolsa de hype, estudio de memes con IA y encuestas.",
        },
        georestaurants: {
          role: "Creador y Full-Stack",
          summary:
            "Plataforma gastronómica bilingüe de Georgia con menús interactivos, recetas y reservas.",
        },
        financinio: {
          role: "Creador y Full-Stack",
          summary:
            "Centro financiero personal con IA construido como PWA multilingüe ultrarrápida en SvelteKit.",
        },
        "neon-vault": {
          role: "Creador e Ingeniero WebGL",
          summary:
            "21 juegos originales, tragamonedas en cascada y mesas VIP impulsados por PixiJS WebGL a 60fps.",
        },
      },
    },
    approach: {
      eyebrow: "05 / Proceso de Ingeniería",
      headingStart: "Cómo",
      headingHighlight: "Diseño y Lanzo",
      phases: [
        {
          phase: "Fase 01",
          title: "Arquitectura y Estrategia",
          subtitle: "Pensamiento Sistémico",
          des: "Alineamos objetivos de producto, escala, flujo de datos y arquitectura UX—eligiendo las herramientas ideales entre TypeScript, Rust y frameworks modernos antes de escribir código.",
        },
        {
          phase: "Fase 02",
          title: "Ingeniería de Alta Velocidad",
          subtitle: "Full-Stack y Motion",
          des: "Desde APIs resilientes y esquemas tipados hasta interfaces fluidas a 60fps, entrego en iteraciones transparentes con control de calidad automatizado y obsesión por los detalles.",
        },
        {
          phase: "Fase 03",
          title: "Rendimiento y Lanzamiento",
          subtitle: "Probado a Escala",
          des: "Antes de lanzar, cada interacción se perfila en Core Web Vitals, accesibilidad, seguridad y resiliencia en el edge para lograr software instantáneo.",
        },
      ],
    },
    testimonials: {
      eyebrow: "06 / Recomendaciones",
      headingStart: "Respaldado por",
      headingHighlight: "Equipos y Fundadores",
    },
    footer: {
      availability: "Disponible para Proyectos Selectos y Roles Senior",
      headingStart: "¿Listo para Construir tu",
      headingHighlight: "Próximo Gran Salto?",
      subtitle:
        "Ya sea escalando una plataforma empresarial de alto tráfico, diseñando un backend en Rust/TypeScript o lanzando un producto ambicioso — hablemos.",
      ctaEmail: "Ponte en Contacto",
      copiedPrefix: "Copiado",
      rights: "Todos los derechos reservados.",
      crafted: "Hecho con Next.js · TypeScript · PWA · Pulsa ⌘K",
    },
    command: {
      placeholder: "Buscar proyectos, marcas, tema, idioma o acciones...",
      empty: "No se encontraron comandos.",
      copyEmail: "Copiar Correo",
      emailCopied: "¡Correo Copiado al Portapapeles!",
      toggleTheme: "Cambiar Modo Oscuro / Claro",
      switchLang: "Cambiar Idioma",
      groups: {
        quick: "Acciones Rápidas",
        nav: "Navegación",
        enterprise: "Marcas Globales",
        projects: "Proyectos Personales",
        social: "Redes",
      },
      jumpTo: "Ir a",
      open: "Abrir",
      footerTitle: "Centro de Comandos de Rezi",
      footerHint: "↑↓ Navegar · ↵ Seleccionar",
    },
    pwa: {
      title: "Instalar App Rezi.dev",
      subtitle: "Portafolio listo sin conexión con velocidad nativa",
      install: "Instalar",
      iosHint: "Toca Compartir → Añadir a inicio",
      dismiss: "Luego",
    },
  },
};
