"use client";

import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

function checkBusinessHoursIST(): boolean {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);

    if (["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday)) {
      return hour >= 9 && hour < 18;
    }
    if (weekday === "Sat") {
      return hour >= 10 && hour < 16;
    }
    return false;
  } catch {
    return false;
  }
}

export function FloatingContactHub() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [isBusinessHours, setIsBusinessHours] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 2000);
    setIsBusinessHours(checkBusinessHoursIST());
    const interval = window.setInterval(
      () => setIsBusinessHours(checkBusinessHoursIST()),
      60_000
    );
    return () => {
      window.clearTimeout(showTimer);
      window.clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 bg-foreground/15"
          />
          <div className="animate-fadeInUp absolute bottom-20 left-0 flex flex-col gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-4 pr-5 text-white shadow-xl transition-all hover:scale-105 hover:bg-[#20BA5A]"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-xs font-extrabold">WhatsApp</p>
                <p className="text-[0.68rem] opacity-90">Message our team</p>
              </div>
            </a>

            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-3 rounded-full bg-accent py-3 pl-4 pr-5 text-white shadow-xl transition-all hover:scale-105 hover:bg-accent-strong"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-xs font-extrabold">Call Us</p>
                <p className="text-[0.68rem] opacity-90">
                  {isBusinessHours
                    ? "Available now"
                    : "Call during business hours"}
                </p>
              </div>
            </a>
          </div>
        </>
      )}

      <div className="group relative">
        {!open && (
          <div className="pointer-events-none invisible absolute bottom-full left-0 mb-3 whitespace-nowrap rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
            Need help? Contact us!
            <span className="absolute -bottom-1 left-5 h-2 w-2 rotate-45 bg-foreground" />
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close contact menu" : "Open quick contact options"}
          aria-expanded={open}
          className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all duration-200 cursor-pointer ${
            open
              ? "rotate-90 border border-border bg-surface-raised text-foreground"
              : "bg-accent text-white hover:scale-110 hover:bg-accent-strong"
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Phone className="h-6 w-6" />}

          {!open && isBusinessHours && (
            <span
              title="Team available now"
              className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-background bg-green-500 animate-pulse"
            />
          )}
        </button>
      </div>
    </div>
  );
}
