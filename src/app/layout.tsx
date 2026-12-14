import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { siteContent } from "@/content/site";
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
  title: siteContent.it.meta.title,
  description: siteContent.it.meta.description,
  icons: {
    icon: "/emilia-logo.png",
    apple: "/emilia-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${manrope.variable} ${serif.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <LanguageProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
