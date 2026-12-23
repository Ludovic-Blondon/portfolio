import type { Metadata } from "next";
import { IBM_Plex_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { MobileNav } from "@/components/mobile-nav";
import { siteUrl } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ludovic Blondon - Développeur fullstack",
    template: "%s - Ludovic Blondon",
  },
  description: "Portfolio de Ludovic Blondon",
  // « ./ » est résolu par rapport à la route : chaque page a sa propre URL canonique.
  alternates: { canonical: "./" },
  // Titre, description et image de partage sont complétés page par page par Next.
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Ludovic Blondon",
    url: "./",
  },
};

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: true,
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: "400",
  fallback: ["monospace"],
  preload: true,
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${ibmPlexMono.variable} ${pressStart2P.variable} antialiased`}
      >
        {/* C'est le document qui défile, pas une zone interne : le clavier et la
            restauration du scroll au retour arrière en dépendent. */}
        <div className="md:flex">
          <SiteNav className="border-border hidden w-[300px] flex-none border-r md:sticky md:top-0 md:flex md:h-dvh" />
          <div className="flex min-w-0 flex-1 flex-col">
            <MobileNav />
            <main className="flex-1">{children}</main>
          </div>
        </div>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
