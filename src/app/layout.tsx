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
    default: `${siteConfig.brandName} | Social Media Marketing & Digital Agency in Noida`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "ClickRise Productions is a social media marketing agency in Noida serving Delhi NCR with Instagram Reels production, on-site shoots, Meta & Google Ads, and high-converting websites.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "social media marketing agency in Noida",
    "social media marketing agencies in Noida",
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
    title: `${siteConfig.brandName} | Social Media Marketing & Digital Agency in Noida`,
    description:
      "Noida-based social media marketing, Instagram Reels production, web development, and performance marketing agency serving Delhi NCR.",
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
    title: `${siteConfig.brandName} | Social Media Marketing & Digital Agency in Noida`,
    description:
      "Social media marketing, Reels production, web development, and performance ads in Noida & Delhi NCR.",
    images: ["/logo/clickrise-light.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brandName,
  alternateName: [
    "ClickRise",
    "clickriseproductions",
    "ClickRise Social Media Marketing Agency Noida",
  ],
  url: SITE_URL,
  logo: `${SITE_URL}/logo/clickrise-light.png`,
  image: `${SITE_URL}/logo/clickrise-light.png`,
  email: siteConfig.email,
  telephone: "+918527912149",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "UP",
    addressCountry: "IN",
  },
  areaServed: [
    "Noida",
    "Greater Noida",
    "Noida Sector 18",
    "Noida Sector 62",
    "Noida Sector 63",
    "Delhi",
    "Gurgaon",
    "Ghaziabad",
    "Delhi NCR",
  ],
  serviceType: [
    "Social Media Marketing",
    "Instagram Reels Production",
    "Digital Marketing",
    "Website Development",
    "Photo & Video Production",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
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
