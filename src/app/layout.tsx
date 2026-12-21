import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Montserrat, Rajdhani } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { LocalBusinessStructuredData, WebsiteStructuredData } from "@/components/ui/structured-data";
import { siteConfig } from "@/lib/config";

const Analytics = () => null;

// Bebas Neue - Headings (bold, dramatic)
const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Montserrat - Body (calm, readable)
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Rajdhani - Labels, Prices, Specs (technical)
const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  applicationName: siteConfig.name,
  category: "Automotive & 4x4 Accessories",
  referrer: "origin-when-cross-origin",
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.business.name }],
  creator: siteConfig.business.name,
  publisher: siteConfig.business.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: siteConfig.shortName,
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: `${siteConfig.domain}/og-image.png`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Weca Offroad Centre — 4x4 Accessories & Fitment in Swakopmund, Namibia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [`${siteConfig.domain}/og-image.png`],
  },
  // PUBLIC SITE. Released for indexing on client instruction (2026-08-15).
  // Previously noindex/nofollow while the client reviewed the build.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.domain,
  },
  other: {
    "geo.region": "NA-ER",
    "geo.placename": "Swakopmund",
    "geo.position": `${siteConfig.location.coordinates.lat};${siteConfig.location.coordinates.lng}`,
    ICBM: `${siteConfig.location.coordinates.lat}, ${siteConfig.location.coordinates.lng}`,
  },
  verification: {
    // Bing Webmaster Tools verification token.
    other: {
      "msvalidate.01": "ABE9457C17856D987AEB00DB6BD0EF63",
      // Google Search Console verification: add the real token from Search
      // Console (HTML tag method) as the env var NEXT_PUBLIC_GSC_TOKEN at
      // build time on Vercel, and it will be injected here automatically.
      ...(process.env.NEXT_PUBLIC_GSC_TOKEN
        ? { "google-site-verification": process.env.NEXT_PUBLIC_GSC_TOKEN }
        : {}),
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${bebasNeue.variable} ${montserrat.variable} ${rajdhani.variable} font-body antialiased bg-[#0D0D0D] text-[#F5F5F5]`}>
        <LocalBusinessStructuredData />
        <WebsiteStructuredData />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[100] focus:bg-[#E67E22] focus:text-[#0D0D0D] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <ScrollToTop />
        <Toaster />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
