"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { dropdownServiceLinks } from "@/data/services";
import { siteConfig } from "@/data/site-config";

const exploreLinks = [
  { href: "/about", label: "Studio" },
  { href: "/work", label: "Selected work" },
  { href: "/blog", label: "Insights" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy policy" },
];

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent("clickrise:open-cookie-settings"));
  };

  const socialItems = [
    {
      label: "Instagram",
      href: siteConfig.socials.instagram,
      icon: Instagram,
    },
    {
      label: "Facebook",
      href: siteConfig.socials.facebook,
      icon: Facebook,
    },
    {
      label: "LinkedIn",
      href: siteConfig.socials.linkedin,
      icon: Linkedin,
    },
  ];

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_.7fr_.9fr]">
          {/* Brand Column */}
          <div className="max-w-md">
            <Link href="/" aria-label="ClickRise Productions home" className="inline-flex">
              <BrandLogo heightClass="h-11 w-auto" />
            </Link>
            <p className="mt-5 text-sm leading-7 text-foreground-soft">
              A creative and digital growth partner in Noida for ambitious brands
              ready to show up with clarity, consistency and character across Delhi NCR.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>{siteConfig.regionLabel}</span>
            </div>
            <address className="mt-2 not-italic text-xs leading-6 text-muted">
              {siteConfig.address}
            </address>

            <div className="mt-6 flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                const hasUrl = Boolean(item.href && item.href.trim().length > 0);
                if (hasUrl) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-soft transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href="/contact"
                    title={`${item.label} profile coming soon — connect with us directly`}
                    aria-label={`${item.label} (coming soon)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground-soft transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <p className="site-eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-foreground-soft transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-sm font-medium text-foreground-soft transition-colors hover:text-accent cursor-pointer"
                >
                  Cookie settings
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <p className="site-eyebrow mb-5">Services</p>
            <ul className="space-y-3">
              {dropdownServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-foreground-soft transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Contact Strip */}
        <div className="mt-16 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-muted">
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-xs font-semibold text-foreground-soft transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-foreground-soft transition-colors hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5 text-accent" />
              {siteConfig.email}
            </a>
            <Link
              href="/free-consultation"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-accent transition-colors hover:text-accent-strong"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
