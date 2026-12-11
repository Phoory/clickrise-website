"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

/**
 * Branded Preloader & Route Transition Veil:
 * - Shows for 500ms on initial mount
 * - Shows for 800ms on every pathname navigation
 * - Honors prefers-reduced-motion automatically
 */
export function Preloader() {
  const pathname = usePathname();
  const [initialLoading, setInitialLoading] = useState(true);
  const [routeTransitioning, setRouteTransitioning] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setInitialLoading(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setInitialLoading(false);
    }, 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (initialLoading) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    setRouteTransitioning(true);
    const timer = window.setTimeout(() => {
      setRouteTransitioning(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [pathname, initialLoading]);

  if (!initialLoading && !routeTransitioning) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-100 flex items-center justify-center bg-background text-foreground"
    >
      <div className="text-center animate-fadeInUp">
        <div className="relative mx-auto mb-6 flex w-48 sm:w-56 items-center justify-center animate-pulse">
          <BrandLogo heightClass="h-14 sm:h-16 w-auto" priority />
        </div>
        <div className="flex justify-center space-x-2">
          <div
            className="h-3 w-3 rounded-full bg-[#FC872D] animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="h-3 w-3 rounded-full bg-[#FD4709] animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="h-3 w-3 rounded-full bg-foreground animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}
