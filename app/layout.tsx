import { Fraunces, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import MotionProvider from "@/components/MotionProvider";
import CosmicBackground from "@/components/CosmicBackground";
import FloatingSpaceObjects from "@/components/FloatingSpaceObjects";
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Headers";
import Footer from "@/components/Footer";

const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Fraunces is a variable font: omit `weight` so a single full-range query is used
// (listing several weights makes the Google font loader build multiple queries and fail).
const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://karash.me"),
  title: "K Harshit",
  description:
    "Computer Science undergrad at PES University focused on building secure intelligent systems at the intersection of backend engineering, AI, and cybersecurity.",
  keywords: [
    "K Harshit",
    "LLM Security",
    "Adversarial ML",
    "Prompt Injection",
    "PyTorch",
    "Spring Boot",
    "PES University",
    "Portfolio",
  ],
  authors: [{ name: "K Harshit" }],
  openGraph: {
    title: "K Harshit — Backend Engineer & LLM Security Researcher",
    description:
      "Focused on building secure intelligent systems at the intersection of backend engineering, AI, and cybersecurity — including scalable async APIs, RAG pipelines, and prompt injection defense.",
    url: "https://karash.me",
    siteName: "K Harshit Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "K Harshit — Backend Engineer & LLM Security Researcher",
    description:
      "Focused on building secure intelligent systems at the intersection of backend engineering, AI, and cybersecurity — including scalable async APIs, RAG pipelines, and prompt injection defense.",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // never block pinch-zoom
  viewportFit: "cover",
  colorScheme: "dark light",
  // Browser chrome color follows the OS preference until the page theme loads
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

/* Anti-FOUC script — runs before first paint to set .dark class */
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    var bg = theme === 'dark' ? '#000000' : '#f8fafc';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.backgroundColor = bg;
  } catch(e) {
    document.documentElement.classList.add('dark');
    document.documentElement.style.backgroundColor = '#000000';
  }
})();
`;

/*
  The site chrome (starfield, floating objects, scroll bar, header, footer)
  lives here, not in each page. Layouts persist across navigations, so these
  stay mounted — the starfield doesn't re-randomize on every route change and
  view transitions can animate only the page content between them.
*/
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${serif.variable} ${mono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <MotionProvider>
          <ThemeProvider>
            <CosmicBackground />
            <FloatingSpaceObjects />
            <ScrollProgress />
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
