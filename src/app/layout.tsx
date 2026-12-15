import type { Metadata, Viewport } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { StudioAssistant } from "@/components/StudioAssistant";
import { pageCopy } from "@/lib/catalog";
import { assistantAvailable } from "@/lib/studioAssistant";
import "./globals.css";
import "./studio.css";

const serif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emilia-lab.vercel.app"),
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "16x16 32x32 48x48" },
      { url: "/brand/favicon.svg?v=3", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png?v=2", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, catalog } = await pageCopy();
  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${serif.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <LanguageProvider locale={locale} catalog={catalog}>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          {assistantAvailable() && <StudioAssistant />}
        </LanguageProvider>
      </body>
    </html>
  );
}
