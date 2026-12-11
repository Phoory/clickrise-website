import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { ServicesClient } from "@/components/ServicesClient";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, social media management, digital marketing, and photo & video production in Noida and Delhi NCR by ClickRise Productions.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Services Hero */}
      <section className="border-b border-border py-16 sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="site-eyebrow mb-6">
            What we do · {siteConfig.regionLabel}
          </p>
          <h1 className="site-display max-w-4xl">
            The right work,
            <br />
            <span className="text-accent">under one roof.</span>
          </h1>
          <p className="site-lead mt-7 max-w-2xl">
            From high-converting websites and vertical reels to commercial
            production and paid growth, we align every piece of your brand&apos;s
            digital presence into one plan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/free-consultation" className="site-button-primary">
              Talk about a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href={siteConfig.phoneHref} className="site-button-secondary">
              <Phone className="h-4 w-4 text-accent" />
              Call the studio
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-6 text-xs font-semibold text-foreground-soft">
            <span>Strategy</span>
            <span className="text-accent">/</span>
            <span>Creative production</span>
            <span className="text-accent">/</span>
            <span>Development</span>
            <span className="text-accent">/</span>
            <span>Marketing</span>
          </div>
        </div>
      </section>

      <ServicesClient />

      <InverseCtaBanner
        eyebrow="Have a project in mind?"
        headlinePrefix="Let's work out what your brand needs"
        headlineAccent="next."
        lead="Tell us what you're trying to achieve in Noida or Delhi NCR. We'll help you choose the right mix of creative, development and marketing."
        primaryLabel="Book a consultation"
        primaryHref="/free-consultation"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </main>
  );
}
