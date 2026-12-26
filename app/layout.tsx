import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";
import "./globals.css";
import "./portfolio.css";
import "./inside.css";
import "./content.css";
import { projects } from "@/content/projects";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TactileDock from "@/components/TactileDock";
import SoundListeners from "@/components/SoundListeners";
import { MobileSubpageDock } from "@/components/MobileMenu";
import { themeInitScript } from "@/lib/theme";
import { siteOrigin } from "@/lib/routes";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: `${profile.name} — ${profile.role}`,
  description: profile.shortBio,
  openGraph: {
    title: profile.name + " — " + profile.role,
    description: profile.shortBio,
    type: "website",
    siteName: profile.name
  },
  twitter: { card: "summary_large_image", creator: "@subhm0x" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <div className="midnight-mesh" aria-hidden="true" />
        <a href="#content" className="skip">Skip to content</a>
        <SoundListeners />
        <Nav
          projectPages={projects.map(p => ({
            href: "/work/" + p.id,
            label: p.title,
            keywords: [p.kind, p.id, ...p.stack, p.context].join(" ")
          }))}
        />
        <div className="page-shell" id="top">
          <MobileSubpageDock />
          <main id="content" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
        <div className="viewport-scroll-fade" aria-hidden="true" />
        <TactileDock />
        {process.env.VERCEL && <><Analytics /><SpeedInsights /></>}
      </body>
    </html>
  );
}
