import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/language-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { CursorGlow } from "@/components/layout/cursor-glow";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const amiri = Amiri({
  subsets: ["arabic"],
  variable: "--font-display-ar",
  weight: ["400", "700"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-body-ar",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raidbouherour.com"),
  title: {
    default: "Raid Bouherour — Petroleum Geology Student & Researcher",
    template: "%s — Raid Bouherour",
  },
  description:
    "Personal brand and digital identity of Raid Bouherour: Petroleum Geology student, future petroleum engineer, researcher, and digital creator based in Mila, Algeria.",
  keywords: [
    "Raid Bouherour",
    "Petroleum Geology",
    "Petroleum Engineering",
    "University of Boumerdès",
    "Reservoir Engineering",
    "Geology Research",
  ],
  openGraph: {
    title: "Raid Bouherour — Petroleum Geology Student & Researcher",
    description: "Reading the Earth. Building the future.",
    url: "https://raidbouherour.com",
    siteName: "Raid Bouherour",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${manrope.variable} ${jetbrainsMono.variable} ${amiri.variable} ${plexArabic.variable} bg-obsidian font-body text-ivory antialiased`}
      >
        <LanguageProvider>
          <LoadingScreen />
          <CursorGlow />
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
