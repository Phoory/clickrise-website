import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContactHub } from "@/components/FloatingContactHub";
import { ScrollProgressButton } from "@/components/ScrollProgressButton";
import { ExitIntentModal } from "@/components/ExitIntentModal";
import { CookieConsent } from "@/components/CookieConsent";
import { siteConfig } from "@/data/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.clickriseproductions.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.brandName} | Creative & Digital Agency Noida · Delhi NCR`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "ClickRise Productions is a Noida-based creative and digital marketing agency serving Delhi NCR with website development, social media management, photo & video production, and performance marketing.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "ClickRise Productions",
    "clickriseproductions",
    "digital marketing agency Noida",
    "web design Noida",
    "social media agency Delhi NCR",
    "video production Noida",
    "Shopify development Delhi NCR",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | Creative & Digital Agency Noida · Delhi NCR`,
    description:
      "Strategy, content production, web development, and digital marketing from our Noida studio serving Delhi NCR.",
    images: [
      {
        url: "/logo/clickrise-light.png",
        width: 960,
        height: 312,
        alt: siteConfig.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Creative & Digital Agency Noida · Delhi NCR`,
    description:
      "Strategy, content production, web development, and digital marketing serving Noida & Delhi NCR.",
    images: ["/logo/clickrise-light.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brandName,
  alternateName: ["ClickRise", "clickriseproductions"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo/clickrise-light.png`,
  email: siteConfig.email,
  telephone: "+918527912149",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "UP",
    addressCountry: "IN",
  },
  areaServed: siteConfig.serviceCities,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("clickrise-theme");
    if (saved === "dark") {
      document.documentElement.dataset.theme = "dark";
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.style.colorScheme = "light";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <a href="#main-content" className="site-skip-link">
            Skip to main content
          </a>
          <Preloader />
          <div className="relative z-10">
            <Header />
            {children}
            <Footer />
          </div>
          <FloatingContactHub />
          <ScrollProgressButton />
          <ExitIntentModal />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
