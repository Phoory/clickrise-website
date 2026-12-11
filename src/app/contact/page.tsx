import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ContactFormClient } from "@/components/ContactFormClient";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach ClickRise Productions in Noida & Delhi NCR for websites, social media management, photo & video shoots, and performance marketing.",
};

export default function ContactPage() {
  const socials = [
    { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
    { label: "Facebook", href: siteConfig.socials.facebook, icon: Facebook },
    { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  ];

  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Header */}
      <section className="border-b border-border py-16 sm:py-20">
        <div className="site-container">
          <p className="site-eyebrow mb-6">
            Contact · {siteConfig.brandName}
          </p>
          <h1 className="site-display max-w-4xl">
            Let&apos;s make the next move{" "}
            <span className="text-accent">count.</span>
          </h1>
          <p className="site-lead mt-6 max-w-2xl">
            Tell us a little about your business in Noida or Delhi NCR and what
            you are looking to create. We&apos;ll take it from there.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold text-foreground-soft">
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-accent"
            >
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="hover:text-accent">
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Split Contact Details + Floating-Label Form */}
      <section className="site-container py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
              Let&apos;s Work Together
            </h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-foreground-soft">
              Whether you need a high-converting website, consistent social
              media reels, or performance ads — our Noida team is ready to help
              bring your brand to life.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                  <Mail className="h-4 w-4 text-accent" />
                  Email Us
                </div>
                <p className="mt-2 break-all text-xs font-medium text-foreground-soft">
                  {siteConfig.email}
                </p>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                  <Phone className="h-4 w-4 text-accent" />
                  Call Us
                </div>
                <p className="mt-2 text-xs font-medium text-foreground-soft">
                  {siteConfig.phoneDisplay}
                </p>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </div>
                <p className="mt-2 text-xs font-medium text-foreground-soft">
                  {siteConfig.phoneDisplay}
                </p>
              </a>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-foreground">
                  <Clock className="h-4 w-4 text-accent" />
                  Business Hours
                </div>
                <p className="mt-2 text-xs leading-5 text-foreground-soft">
                  Mon – Fri: 9AM – 6PM
                  <br />
                  Sat: 10AM – 4PM
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
                Follow Us
              </p>
              <div className="flex items-center gap-2.5">
                {socials.map((s) => {
                  const Icon = s.icon;
                  if (s.href) {
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground-soft transition-colors hover:border-accent hover:text-accent"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={s.label}
                      href="/free-consultation"
                      title={`${s.label} coming soon`}
                      aria-label={`${s.label} (coming soon)`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground-soft transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <ContactFormClient />
        </div>
      </section>
    </main>
  );
}
