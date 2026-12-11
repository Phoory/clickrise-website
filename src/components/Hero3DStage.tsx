"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import { PortfolioReel } from "./PortfolioReel";
import type { PortfolioReelItem } from "@/data/work";

export function Hero3DStage({ reel }: { reel: PortfolioReelItem }) {
  return (
    <div className="stage-3d relative mx-auto w-full max-w-[370px] lg:ml-auto">
      {/* Ambient 3D Orbital Halo */}
      <div
        aria-hidden="true"
        className="animate-orbit3d pointer-events-none absolute -inset-8 -z-10 rounded-full border border-accent/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-[#FC872D]/15 blur-2xl"
      />

      <Tilt3DCard maxTilt={8} scale={1.02} className="preserve-3d">
        <div className="preserve-3d relative">
          {/* Floating 3D ClickRise Cursor Emblem */}
          <div
            aria-hidden="true"
            className="animate-float3d depth-lg pointer-events-none absolute -right-5 -top-5 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-[#141417]/95 p-3 shadow-[0_18px_40px_rgba(253,71,9,0.28)] backdrop-blur-md"
          >
            <Image
              src="/logo/clickrise-cursor.png"
              alt=""
              width={48}
              height={48}
              className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(253,71,9,0.5)]"
            />
          </div>

          {/* Floating 3D Top-Left Pill */}
          <div
            aria-hidden="true"
            className="depth-md pointer-events-none absolute -left-4 top-6 z-20 hidden items-center gap-1.5 rounded-full border border-border bg-surface/95 px-3.5 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-foreground shadow-xl backdrop-blur-md sm:inline-flex"
          >
            <Sparkles className="h-3 w-3 text-accent" />
            <span>Noida Studio</span>
          </div>

          <PortfolioReel
            src={reel.src}
            title={reel.title}
            category={reel.category}
            description={reel.description}
            showCaption={false}
          />
        </div>
      </Tilt3DCard>

      <Link
        href="/work"
        className="group mt-5 flex items-center justify-between gap-4 border-b border-border pb-4"
      >
        <div>
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-muted">
            {reel.category}
          </p>
          <p className="mt-1 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {reel.title}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </div>
  );
}
