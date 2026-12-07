import type { Metadata, Viewport } from "next";
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Noto_Sans_Georgian,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { LanguageProvider } from "@/lib/i18n";
import { AuthProvider } from "@/lib/auth-context";

const SITE_URL = "https://rezis-portfolio-rezis-work.vercel.app";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-georgian",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#040807" },
    { media: "(prefers-color-scheme: light)", color: "#F4F8F6" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rezi Karanadze — Senior Full-Stack Software Engineer",
    template: "%s | Rezi Karanadze",
  },
  description:
    "Software Engineer with 7+ years of experience building scalable backend & frontend systems in TypeScript, Rust, and every modern web framework. Contributed to Headspace, Philips, Tory Burch, and MyFreeCarValue.",
  applicationName: "Rezi.dev",
  authors: [{ name: "Rezi Karanadze", url: SITE_URL }],
  creator: "Rezi Karanadze",
  publisher: "Rezi Karanadze",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Rezi Karanadze",
    "Revazi Karanadze",
    "Senior Software Engineer",
    "Full-Stack Engineer",
    "Forward Deployed Engineer",
    "TypeScript",
    "Rust",
    "React",
    "Next.js",
    "SvelteKit",
    "Vue",
    "Angular",
    "Headspace",
    "Philips",
    "Tory Burch",
    "MyFreeCarValue",
    "Georgia Software Engineer",
    "Tbilisi Developer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Rezi.dev",
  },
  icons: {
    icon: [
      { url: "/rezi-logo.svg", type: "image/svg+xml" },
      { url: "/pwa-icon/192", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/rezi-logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ka_GE", "es_ES"],
    url: SITE_URL,
    siteName: "Rezi Karanadze — Portfolio",
    title: "Rezi Karanadze — Senior Full-Stack Software Engineer",
    description:
      "7+ years crafting high-performance frontend & backend platforms with TypeScript, Rust, and modern web frameworks. Shipped for Headspace, Philips, Tory Burch & MyFreeCarValue.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rezi Karanadze — Senior Full-Stack Software Engineer",
    description:
      "7+ years building resilient full-stack products with TypeScript, Rust, and modern web frameworks.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Rezi Karanadze",
      alternateName: "Revazi Karanadze",
      url: SITE_URL,
      jobTitle: "Senior Full-Stack & Forward Deployed Software Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tbilisi",
        addressCountry: "GE",
      },
      sameAs: [
        "https://github.com/rezis-work",
        "https://www.linkedin.com/in/rezi-karanadze/",
        "https://www.toptal.com/developers/resume/rezi-karanadze",
      ],
      knowsAbout: [
        "TypeScript",
        "Rust",
        "React",
        "Next.js",
        "SvelteKit",
        "Vue",
        "Angular",
        "Node.js",
        "Distributed Systems",
        "WebGL",
      ],
    },
    {
      "@type": "WebSite",
      name: "Rezi Karanadze Portfolio",
      url: SITE_URL,
      inLanguage: ["en", "ka", "es"],
      description:
        "Interactive portfolio of Rezi Karanadze — Senior Full-Stack Software Engineer with 7+ years experience.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoGeorgian.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-200 overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <AuthProvider>{children}</AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
