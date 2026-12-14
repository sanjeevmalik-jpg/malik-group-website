import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ContactClickTracking } from "@/components/Analytics";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileContactBar } from "@/components/MobileContactBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { TextSanjeevButton } from "@/components/ui";
import { JsonLd } from "@/components/ui";
import { siteGraphSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-serif",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sanjeev Malik Real Estate | Central Florida",
    template: "%s | Sanjeev Malik Real Estate",
  },
  description:
    "Buy Smarter. Sell Stronger. Move With Confidence. Sanjeev Malik, Broker Associate with eXp Realty, helps people buy and sell in Central Florida.",
  applicationName: site.name,
  authors: [{ name: site.agent }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: site.portrait.alt,
      },
    ],
  },
  robots: { index: true, follow: true },
};

// Only the live Vercel production site reports to Google Analytics; local dev and preview deploys do not.
const analyticsEnabled = process.env.VERCEL_ENV === "production";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" className={`${sourceSerif.variable} ${sourceSans.variable} h-full antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
        <head>
          {/* Lets the count-up numbers start hidden only when JavaScript runs (see .js-count in globals.css). */}
          <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-count')" }} />
        </head>
      <body className="flex min-h-full flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <ScrollToTop />
        <JsonLd data={siteGraphSchema} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileContactBar />
        <TextSanjeevButton />
        {analyticsEnabled ? <ContactClickTracking /> : null}
      </body>
      {analyticsEnabled ? <GoogleAnalytics gaId={site.gaMeasurementId} /> : null}
    </html>
  );
}
