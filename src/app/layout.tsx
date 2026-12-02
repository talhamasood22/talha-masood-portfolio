import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { THEME_CHROME } from "@/lib/theme";
import {
  education,
  experiences,
  NAV_ITEMS,
  personalInfo,
  skills,
} from "@/data/portfolio";
import { Analytics } from "@vercel/analytics/next";

/* TeX Gyre Pagella X (Michael Sharpe's extension of TeX Gyre Pagella, from
   the newpx package on CTAN; GUST Font License), a Palatino design,
   self-hosted. Regular and bold only, and no italics since the site sets
   none. The files are subset to Latin plus punctuation, arrows and math
   symbols, and compressed to WOFF2. */
const serif = localFont({
  variable: "--font-serif",
  src: [
    { path: "./fonts/TeXGyrePagellaX-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/TeXGyrePagellaX-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  fallback: ["Palatino", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
});

/* Interface copy (navigation, buttons, form controls, graph) stays in Archivo. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/* A monospace accent for numbers and tech names only (badges, stats, chart
   values), so figures line up and stack names read as code. Everything else
   stays Archivo. */
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

/**
 * Applies the saved theme before the first paint. Without this the page
 * renders dark for a frame and then flips for anyone who chose light.
 * ThemeToggle synchronizes the browser chrome theme-color meta after hydration.
 */
const themeScript = `(function(){var theme="dark";try{var stored=localStorage.getItem("theme");var light=window.matchMedia("(prefers-color-scheme: light)").matches;theme=stored==="light"||stored==="dark"?stored:(light?"light":"dark");}catch(e){}document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;})();`;

const pageTitle = `${personalInfo.name} | ${personalInfo.title}`;
const siteOrigin = SITE_URL.toString().replace(/\/$/, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: `${siteOrigin}/`,
      name: personalInfo.name,
      description: personalInfo.metaDescription,
      author: { "@id": `${siteOrigin}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteOrigin}/#profilepage`,
      url: `${siteOrigin}/`,
      name: pageTitle,
      mainEntity: { "@id": `${siteOrigin}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteOrigin}/#person`,
      name: personalInfo.name,
      jobTitle: personalInfo.title,
      description: personalInfo.metaDescription,
      url: `${siteOrigin}/`,
      image: `${siteOrigin}/images/profile.jpg`,
      sameAs: [personalInfo.linkedin, personalInfo.github],
      ...(personalInfo.email ? { email: `mailto:${personalInfo.email}` } : {}),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Stuttgart",
        addressCountry: "DE",
      },
      worksFor: {
        "@type": "Organization",
        name: experiences[0]?.company ?? "Proxima Fusion",
      },
      alumniOf: education.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.institution,
      })),
      knowsAbout: skills.flatMap((group) => group.skills),
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: THEME_CHROME.dark },
    { media: "(prefers-color-scheme: light)", color: THEME_CHROME.light },
  ],
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: pageTitle,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.metaDescription,
  keywords: [
    personalInfo.name,
    "Full-Stack Software Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "FastAPI",
    "Python",
    "Stuttgart",
    "Germany",
    "University of Stuttgart",
    "Proxima Fusion",
    "Mercedes-Benz",
    "Dubizzle Labs",
    "LLM pipelines",
    "Agentic workflows",
    "Graph Visualization",
    "React Flow",
    "Terraform",
    "Docker",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.linkedin }],
  creator: personalInfo.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: pageTitle,
    description: personalInfo.metaDescription,
    url: "/",
    siteName: personalInfo.name,
    type: "profile",
    firstName: "Talha",
    lastName: "Masood",
    username: "talhamasood22",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: personalInfo.metaDescription,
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
      suppressHydrationWarning
      className={`${serif.variable} ${archivo.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-page text-ink antialiased">
        {/* Skip to Main Content Link for WCAG Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-accent focus:text-on-accent focus:font-semibold focus:rounded-chip focus:outline-none focus:z-[60]"
        >
          Skip to main content
        </a>

        {/* Navigation: a floating bar on small screens, a floating panel in
            the left gutter on large ones. The name docks into either. */}
        <SiteHeader
          navItems={NAV_ITEMS}
          name={personalInfo.name}
          title={personalInfo.title}
          resumeUrl={personalInfo.resumeUrl}
          github={personalInfo.github}
          linkedin={personalInfo.linkedin}
          email={personalInfo.email}
        />

        {/* On large screens the page leaves the left gutter to the floating
            navigation panel. */}
        <div className="lg:pl-56">
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>

          <Footer />
        </div>

        <Analytics />
      </body>
    </html>
  );
}
