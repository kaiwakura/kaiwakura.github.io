import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import ScrollReveal from "@/components/ScrollReveal";
import { profile } from "@/data/site";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Kai Wakura: Informatics and Political Science at the University of Washington, working toward product management.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: "Kai Wakura",
  description,
  openGraph: { title: "Kai Wakura", description, url: profile.url, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0a1118", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <header className="top">
          <div className="wrap">
            <a className="brand" href="/#top">
              KW<span>.</span>
            </a>
            <nav className="nav" aria-label="Sections">
              <a href="/#projects">Projects</a>
              <a href="/#experience" className="opt">Experience</a>
              <a href="/#education" className="opt">Education</a>
              <a href="/#skills" className="opt">Skills</a>
              <a href="/#contact">Contact</a>
              <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
            </nav>
          </div>
        </header>
        {children}
        <ScrollReveal />
        <footer>
          <div className="wrap">
            <span>© {new Date().getFullYear()} Kai Wakura</span>
            <span>Built with Next.js, React, TypeScript &amp; CSS</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
