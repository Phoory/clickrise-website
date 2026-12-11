"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

const SESSION_KEY = "clickrise-exit-intent-shown";

/**
 * Exit-Intent Strategy Session Modal:
 * - Arms 5000ms after mount
 * - Triggers once per session when cursor leaves the top viewport edge
 */
export function ExitIntentModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "true") return;
    } catch {
      // Ignore storage access restrictions
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 12) {
        setOpen(true);
        try {
          window.sessionStorage.setItem(SESSION_KEY, "true");
        } catch {
          // Ignore storage error
        }
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    const armTimer = window.setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 5000);

    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
      className="animate-fadeIn fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="animate-scaleIn relative w-full max-w-lg rounded-2xl border border-accent/35 bg-gradient-to-br from-[#161619] to-[#0B0B0D] p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 text-gray-400 transition-colors hover:text-white cursor-pointer"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <Sparkles className="h-14 w-14 text-accent animate-pulse" />
          </div>
          <h2
            id="exit-intent-title"
            className="mb-4 text-3xl font-bold tracking-tight text-white"
          >
            Wait! Before You Go...
          </h2>
          <p className="mb-5 text-xl text-gray-200">
            Get a{" "}
            <span className="font-bold text-accent">FREE Strategy Session</span>{" "}
            for your Delhi NCR business!
          </p>
          <p className="mb-8 text-sm leading-6 text-gray-400">
            Whether you need social media reels, a fast new website, or paid
            growth campaigns — let&apos;s map out a practical plan from our
            Noida studio.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/free-consultation"
              onClick={() => setOpen(false)}
              className="site-button-primary"
            >
              Schedule Free Consultation
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="site-button-secondary border-white/25 text-white hover:border-accent hover:text-white"
            >
              Maybe Later
            </button>
          </div>

          <p className="mt-6 text-xs text-gray-500">
            Free 30-minute audit · Noida & Delhi NCR · No obligation
          </p>
        </div>
      </div>
    </div>
  );
}
