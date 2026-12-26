import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Thai, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { SITE_URL } from "@/i18n/locale";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-thai",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Per-page title, description, canonical and hreflang come from lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Listing icons here replaces Next's automatic app/icon.svg link, so every icon is named.
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  // Google Search Console ownership (URL-prefix property https://nawapat.tech/).
  verification: { google: 'rvFi5sA03sY_5U_x1O7cM26Aylmz4Qgc3nVOcC_1u0A' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Thai pages get lang="th" written into their HTML by scripts/postbuild.mjs.
    <html lang="en" className={`${plexSans.variable} ${plexThai.variable} ${plexMono.variable}`}>
      <body className="antialiased">
        <MotionProvider>
          <LanguageProvider>
            <Navbar />
            {children}
            <Footer />
            <ConsentAnalytics />
          </LanguageProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
