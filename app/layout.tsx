// app/layout.tsx
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import WorldBackground from "@/components/story/WorldBackground";
import CinematicGate from "@/components/story/CinematicGate";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SITE_NAME, SITE_URL, CONTACT_DETAILS } from "@/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rajat Lakhina — Engineering Leader · iOS & AI Systems",
    template: "%s | Rajat Lakhina",
  },
  description:
    "Engineering leader and Senior Consultant with 10+ years building high-performance iOS platforms, AI-enabled mobile systems, and the teams that ship them.",
  keywords: [
    "iOS Tech Lead", "Mobile Platform Lead", "Senior Consultant", "ThoughtWorks",
    "Swift", "SwiftUI", "AI-First Development", "Mobile Architecture", "Rajat Lakhina",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    title: "Rajat Lakhina — Engineering Leader · iOS & AI Systems",
    description: "Enter an interactive 3D command studio for mobile platforms, AI systems, and high-performing engineering teams.",
    url: SITE_URL,
    siteName: "Rajat Lakhina",
    images: [
      {
        url: "/rajat-command-studio.webp",
        width: 1672,
        height: 939,
        alt: "Rajat Lakhina in an interactive 3D engineering command studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    shortcut: "/favicon.svg?v=2",
    apple: "/apple-touch-icon.svg?v=2",
  },
  manifest: "/manifest.json",
  twitter: {
    card: "summary_large_image",
    title: "Rajat Lakhina — Engineering Leader · iOS & AI Systems",
    description:
      "Enter an interactive 3D command studio for mobile platforms, AI systems, and engineering leadership.",
    images: ["/rajat-command-studio.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person",
  name: "Rajat S. Lakhina", url: SITE_URL,
  sameAs: [
    CONTACT_DETAILS.linkedin,
    CONTACT_DETAILS.medium,
    "https://github.com/rajatslakhina",
  ],
  jobTitle: "Senior Consultant",
  worksFor: { "@type": "Organization", name: "ThoughtWorks" },
  email: CONTACT_DETAILS.email,
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "HR", addressCountry: "IN" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          nonce={nonce}
        >
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[100] -translate-y-24 bg-primary px-4 py-3 font-mono text-xs font-semibold text-background transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <WorldBackground />
          <CinematicGate />
          <Header />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <Footer />
          {process.env.VERCEL ? (
            <>
              <Analytics />
              <SpeedInsights />
            </>
          ) : null}
        </ThemeProvider>
      </body>
    </html>
  );
}
