import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";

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

export const metadata: Metadata = {
  title: "Rezi Karanadze — Senior Full-Stack Software Engineer",
  description:
    "Software Engineer with 7+ years of experience building scalable backend & frontend systems in TypeScript, Rust, and modern web frameworks. Contributed to Headspace, Philips, Tory Burch, and MyFreeCarValue.",
  icons: {
    icon: [{ url: "/rezi-logo.svg", type: "image/svg+xml" }],
    shortcut: "/rezi-logo.svg",
  },
  keywords: [
    "Rezi Karanadze",
    "Software Engineer",
    "Full-Stack Engineer",
    "TypeScript",
    "Rust",
    "React",
    "Next.js",
    "SvelteKit",
    "Vue",
    "Portfolio",
  ],
  openGraph: {
    title: "Rezi Karanadze — Senior Full-Stack Software Engineer",
    description:
      "7+ years crafting high-performance frontend & backend platforms with TypeScript, Rust, and every modern web framework.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rezi Karanadze — Senior Full-Stack Software Engineer",
    description:
      "7+ years building resilient full-stack products with TypeScript, Rust, and modern web frameworks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans bg-obsidian text-white antialiased selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
