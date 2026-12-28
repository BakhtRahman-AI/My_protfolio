import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { links } from "@/lib/links";
import "./globals.css";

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

const title = "Bakht Rahman — AI Engineer & Full-Stack Developer";
const description =
  "Portfolio of Bakht Rahman — AI Engineer and Full-Stack Developer building intelligent, end-to-end products with machine learning, LLMs, React, React Native and Node.js.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Bakht Rahman — Portfolio",
  authors: [{ name: "Bakht Rahman", url: links.github }],
  creator: "Bakht Rahman",
  keywords: [
    "Bakht Rahman",
    "AI Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "Deep Learning",
    "LLMs",
    "RAG",
    "AI Agents",
    "Computer Vision",
    "React",
    "React Native",
    "Node.js",
    "Python",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    siteName: "Bakht Rahman — Portfolio",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ink font-sans text-slate-300 antialiased">
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}.animate-rise{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-slate-50 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
