"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  Code2,
  Layers,
  Megaphone,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  TrendingUp,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { dropdownServiceLinks, type ServiceSlug } from "@/data/services";
import { siteConfig } from "@/data/site-config";

const mainLinks = [
  { href: "/about", label: "Studio" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const serviceIconMap: Record<ServiceSlug, typeof Code2> = {
  "website-development": Code2,
  "social-media-management": Megaphone,
  "photo-videography": Camera,
  "digital-marketing": TrendingUp,
  "wordpress-development": Layers,
  "shopify-development": ShoppingBag,
};

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen || !mounted) return;
    const prevFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      prevFocus?.focus();
    };
  }, [mobileOpen, mounted]);

  const isServicesActive =
    pathname.startsWith("/services") || pathname.startsWith("/delhi");

  return (
    <header className="site-nav fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="site-container flex h-[76px] items-center justify-between gap-5"
      >
        <Link
          href="/"
          aria-label="ClickRise Productions home"
          className="group inline-flex shrink-0 items-center justify-center"
        >
          <BrandLogo heightClass="h-10 sm:h-11 w-auto" priority />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                isServicesActive
                  ? "text-accent"
                  : "text-foreground-soft hover:text-accent"
              }`}
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 translate-y-1 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-2xl border border-border bg-surface p-3 shadow-2xl">
                <Link
                  href="/services"
                  className="mb-2 flex items-center justify-between rounded-xl bg-surface-soft px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  <span>Explore all services</span>
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </Link>
                <div className="grid grid-cols-2 gap-1">
                  {dropdownServiceLinks.map((item) => {
                    const Icon = serviceIconMap[item.slug];
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold leading-snug text-foreground-soft transition-colors hover:bg-accent-soft hover:text-accent"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {mainLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-accent"
                    : "text-foreground-soft hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="site-theme-icon h-4 w-4" />
            ) : (
              <Moon className="site-theme-icon h-4 w-4" />
            )}
          </button>

          <Link
            href="/free-consultation"
            className="site-button-primary !min-h-0 !px-5 !py-3 text-sm"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="site-theme-icon h-4 w-4" />
            ) : (
              <Moon className="site-theme-icon h-4 w-4" />
            )}
          </button>
          <button
            ref={openBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation-panel"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Accessible Portal Mobile Navigation Drawer */}
      {mobileOpen &&
        mounted &&
        createPortal(
          <div className="fixed inset-0 z-[1000] isolate lg:hidden">
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 z-0 bg-black/60 backdrop-blur-sm"
            />
            <aside
              id="mobile-navigation-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="animate-slideInRight absolute inset-y-0 right-0 z-10 flex h-screen w-[min(88vw,420px)] flex-col overflow-y-auto overscroll-contain border-l border-border bg-background p-6 shadow-2xl"
              style={{
                height: "100dvh",
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="mb-10 flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label="ClickRise Productions home"
                  className="inline-flex items-center"
                >
                  <BrandLogo heightClass="h-9 w-auto" />
                </Link>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1 border-b border-border pb-6">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-lg font-bold text-foreground transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  Services
                </Link>
                {mainLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-3 text-lg font-bold text-foreground transition-colors hover:bg-accent-soft hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="py-6">
                <p className="mb-3 px-3 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted">
                  Specialties · Delhi NCR
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {dropdownServiceLinks.map((item) => {
                    const Icon = serviceIconMap[item.slug];
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground-soft transition-colors hover:bg-accent-soft hover:text-accent"
                      >
                        <Icon className="h-4 w-4 text-accent" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto space-y-4 border-t border-border pt-6">
                <Link
                  href="/free-consultation"
                  onClick={() => setMobileOpen(false)}
                  className="site-button-primary w-full"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-col gap-2 text-xs text-muted">
                  <a
                    href={siteConfig.phoneHref}
                    className="font-semibold text-foreground-soft hover:text-accent"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-foreground-soft hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </header>
  );
}
