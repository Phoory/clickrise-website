"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fixed bottom-right circular scroll-to-top button:
 * - Appears past 300px scroll
 * - Draws dynamic SVG progress ring (#FC872D -> #FD4709) with orbiting tip dot
 * - Plays animate-arrowBounce on hover
 */
export function ScrollProgressButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const arrowRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
      setVisible(y > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const angle = (progress / 100) * 2 * Math.PI;
  const dotX = 28 + radius * Math.cos(angle);
  const dotY = 28 + radius * Math.sin(angle);

  // Interpolate dot color from amber #FC872D (252,135,45) -> vermilion #FD4709 (253,71,9)
  const ratio = progress / 100;
  const r = Math.round(252 + ratio * (253 - 252));
  const g = Math.round(135 + ratio * (71 - 135));
  const b = Math.round(45 + ratio * (9 - 45));
  const dotColor = `rgb(${r}, ${g}, ${b})`;

  const triggerArrowBounce = () => {
    const svg = arrowRef.current;
    if (!svg) return;
    svg.classList.remove("animate-arrowBounce");
    void svg.getBoundingClientRect();
    svg.classList.add("animate-arrowBounce");
  };

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      onMouseEnter={triggerArrowBounce}
      aria-label="Scroll to top"
      style={{ width: 56, height: 56 }}
      className="fixed bottom-6 right-6 z-40 transition-transform duration-200 hover:scale-105 cursor-pointer"
    >
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        className="absolute inset-0"
        style={{ transform: "rotate(-90deg)" }}
      >
        <defs>
          <linearGradient id="clickriseRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FC872D" />
            <stop offset="100%" stopColor="#FD4709" />
          </linearGradient>
        </defs>
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="rgba(128, 128, 128, 0.18)"
          strokeWidth="2.2"
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="url(#clickriseRingGrad)"
          strokeWidth="2.2"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (progress / 100) * circumference}
          strokeLinecap="round"
          className="transition-all duration-150"
        />
        {progress > 3 && <circle cx={dotX} cy={dotY} r="3" fill={dotColor} />}
      </svg>

      <div
        className="absolute rounded-full bg-[#111113] shadow-lg transition-shadow duration-300"
        style={{ width: 46, height: 46, top: 5, left: 5 }}
      />

      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <svg
          ref={arrowRef}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="8"
            y1="13"
            x2="8"
            y2="3"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polyline
            points="4.5,7 8,3 11.5,7"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </button>
  );
}
