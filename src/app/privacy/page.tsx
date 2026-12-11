import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and cookie practices for ${siteConfig.brandName}.`,
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <article className="site-container max-w-3xl py-16 sm:py-24 blog-article-content">
        <p className="site-eyebrow mb-4">Legal · {siteConfig.brandName}</p>
        <h1 className="site-heading mb-6">Privacy Policy</h1>
        <p>
          Effective Date: December 2026. {siteConfig.brandName} (&ldquo;we&rdquo;,
          &ldquo;our&rdquo;, &ldquo;us&rdquo;), operating from {siteConfig.address},
          respects your privacy and handles all inquiry data transparently.
        </p>

        <h2>Information We Collect</h2>
        <ul>
          <li>
            Contact details you submit via our consultation or contact forms
            (name, email address, phone number, business name, and project notes).
          </li>
          <li>
            Essential browser storage (<code>clickrise-theme</code> and{" "}
            <code>cookie-consent</code>) to remember your light/dark theme and
            cookie preferences.
          </li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>
          We use enquiry details solely to respond to your project brief,
          schedule strategy sessions, and share requested proposals. We never
          sell or rent your contact details to third parties.
        </p>

        <h2>Contact Us</h2>
        <p>
          For privacy requests or data deletion, email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-bold text-accent underline"
          >
            {siteConfig.email}
          </a>{" "}
          or call {siteConfig.phoneDisplay}.
        </p>
      </article>
    </main>
  );
}
