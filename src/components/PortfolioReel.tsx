"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface PortfolioReelProps {
  src: string;
  poster?: string;
  title: string;
  category: string;
  description: string;
  showCaption?: boolean;
}

/**
 * Custom 9:16 video reel player:
 * - IntersectionObserver auto-plays muted when >= 50% visible
 * - Tap-to-unmute directly on video or glassmorphic buttons
 * - Honors prefers-reduced-motion with explicit Play overlay
 */
export function PortfolioReel({
  src,
  poster,
  title,
  category,
  description,
  showCaption = true,
}: PortfolioReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = video?.parentElement;
    if (!video || !container) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    if (!("IntersectionObserver" in window)) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return () => video.pause();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: [0, 0.5, 1] }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-border bg-[#111113] shadow-[0_16px_44px_rgba(0,0,0,0.12)]">
        {hasError ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center text-white">
            <p className="text-sm font-semibold text-white/85">
              This reel could not be loaded.
            </p>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-xs font-bold text-accent underline"
            >
              Open video directly
            </a>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              muted
              playsInline
              loop
              preload="metadata"
              onClick={toggleMute}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setHasError(true)}
              className="h-full w-full cursor-pointer object-cover"
            />

            {/* Bottom Scrim & Glass Controls */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-3.5 py-3.5">
              <span className="text-[0.68rem] font-semibold text-white/90">
                {isMuted ? "Tap video for sound" : "Sound on"}
              </span>
              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
                  aria-pressed={!isMuted}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Reduced Motion Play Overlay */}
            {reducedMotion && !isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={`Play ${title}`}
                className="absolute inset-0 flex items-center justify-center bg-black/20 text-white cursor-pointer"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70">
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </span>
              </button>
            )}
          </>
        )}
      </div>

      {showCaption && (
        <div className="pt-4">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-accent">
            {category}
          </p>
          <h3 className="mt-2 text-base font-bold leading-snug text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        </div>
      )}
    </article>
  );
}
