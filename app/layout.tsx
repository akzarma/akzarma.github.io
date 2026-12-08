import type { Metadata, Viewport } from "next";

import "./globals.css";
import { geist, geistMono, inter } from "./fonts";
import { Analytics } from "@/components/site/analytics";
import { Footer } from "@/components/site/footer";
import { AskMe } from "@/components/site/ask-me";
import { Header } from "@/components/site/header";
import { RevealObserver } from "@/components/site/reveal-observer";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { absoluteUrl, profile, siteUrl, basePath } from "@/content/profile";
import { PAPER, themeBootScript } from "@/lib/theme-script";

const description =
  "Akshay Kumar Sharma is a full-stack and AI engineer and founding engineer at ngram, previously at Blueshift and Deqode. Projects, open-source tools and writing.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}${basePath}/`),
  title: {
    default: `${profile.name}, full-stack and AI engineer`,
    template: `%s · ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: absoluteUrl("/") }],
  creator: profile.name,
  keywords: [
    "Akshay Kumar Sharma",
    "akzarma",
    "full-stack engineer",
    "AI engineer",
    "founding engineer",
    "Drupal 11",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "on-device AI",
    "MCP",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: profile.name,
    locale: "en_GB",
    url: "/",
    title: `${profile.name}, full-stack and AI engineer`,
    description,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "Akshay Kumar Sharma, full-stack and AI engineer: I build products end to end." }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@akzarma",
    title: `${profile.name}, full-stack and AI engineer`,
    description,
    images: ["/og/home.png"],
  },
  robots: { index: true, follow: true },
  verification: { google: "X2vVsgHVzVwhv25IHMIWbut5ynjFBxhDa_6qL7G9hi4" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: PAPER.light,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Sets the theme before first paint: no flash of the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <AskMe />
        <SmoothScroll />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
