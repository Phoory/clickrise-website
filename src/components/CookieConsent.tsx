"use client";

import { useEffect, useState } from "react";
import { Cookie, Settings, X } from "lucide-react";

interface ConsentState {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const CONSENT_KEY = "cookie-consent";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [consent, setConsent] = useState<ConsentState>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setConsent({
            necessary: true,
            analytics: Boolean(parsed.analytics),
            marketing: Boolean(parsed.marketing),
          });
          return;
        }
      }
      const timer = window.setTimeout(() => setShowBanner(true), 700);
      return () => window.clearTimeout(timer);
    } catch {
      const timer = window.setTimeout(() => setShowBanner(true), 700);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleOpenSettings = () => {
      setShowBanner(false);
      setShowModal(true);
    };
    window.addEventListener("clickrise:open-cookie-settings", handleOpenSettings);
    return () =>
      window.removeEventListener(
        "clickrise:open-cookie-settings",
        handleOpenSettings
      );
  }, []);

  const persistConsent = (next: ConsentState) => {
    setConsent(next);
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
    setShowBanner(false);
    setShowModal(false);
  };

  return (
    <>
      {showBanner && !showModal && (
        <div className="animate-fadeInUp fixed bottom-4 left-1/2 z-[90] w-[min(94vw,640px)] -translate-x-1/2 rounded-2xl border border-border bg-surface p-5 shadow-2xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Cookie className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  Cookie preferences
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  We use essential storage and optional analytics to improve your
                  experience on ClickRise Productions.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-foreground-soft transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <Settings className="h-3.5 w-3.5" />
                Manage
              </button>
              <button
                type="button"
                onClick={() =>
                  persistConsent({
                    necessary: true,
                    analytics: false,
                    marketing: false,
                  })
                }
                className="rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-foreground-soft transition-colors hover:border-border-strong cursor-pointer"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() =>
                  persistConsent({
                    necessary: true,
                    analytics: true,
                    marketing: true,
                  })
                }
                className="rounded-full bg-accent px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-accent-strong cursor-pointer"
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-dialog-title"
          className="animate-fadeIn fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="animate-scaleIn relative w-full max-w-lg rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              aria-label="Close cookie preferences"
              className="absolute right-4 top-4 rounded-full p-1 text-muted transition-colors hover:text-foreground cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="cookie-dialog-title"
              className="text-xl font-bold text-foreground"
            >
              Cookie Preferences
            </h2>
            <p className="mt-2 text-sm text-muted">
              Choose which optional storage categories you want active while
              browsing ClickRise Productions.
            </p>

            <div className="mt-6 space-y-4">
              {/* Necessary */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-raised p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Necessary Storage &amp; Security
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    Required for theme preference and essential navigation.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-border bg-surface px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                  Always active
                </span>
              </div>

              {/* Analytics */}
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">Analytics</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Helps us understand which pages and reels are most helpful.
                  </p>
                </div>
                <div className="relative inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={consent.analytics}
                    onChange={(e) =>
                      setConsent((c) => ({ ...c, analytics: e.target.checked }))
                    }
                    className="peer sr-only"
                  />
                  <div className="h-6 w-11 rounded-full bg-border-strong transition-colors peer-checked:bg-accent after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
                </div>
              </label>

              {/* Marketing */}
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">Marketing</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Used to measure ad campaign performance across channels.
                  </p>
                </div>
                <div className="relative inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={consent.marketing}
                    onChange={(e) =>
                      setConsent((c) => ({ ...c, marketing: e.target.checked }))
                    }
                    className="peer sr-only"
                  />
                  <div className="h-6 w-11 rounded-full bg-border-strong transition-colors peer-checked:bg-accent after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
                </div>
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => persistConsent(consent)}
                className="site-button-secondary !min-h-0 !py-2.5 !px-5 text-xs"
              >
                Save preferences
              </button>
              <button
                type="button"
                onClick={() =>
                  persistConsent({
                    necessary: true,
                    analytics: true,
                    marketing: true,
                  })
                }
                className="site-button-primary !min-h-0 !py-2.5 !px-5 text-xs"
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
