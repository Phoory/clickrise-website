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

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} | Creative & Digital Agency Noida · Delhi NCR`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "ClickRise Productions is a Noida-based creative and digital marketing agency serving Delhi NCR with website development, social media management, photo & video production, and performance marketing.",
  keywords: [
    "ClickRise Productions",
    "digital marketing agency Noida",
    "web design Noida",
    "social media agency Delhi NCR",
    "video production Noida",
    "Shopify development Delhi NCR",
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
