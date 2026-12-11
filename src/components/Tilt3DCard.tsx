"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scale?: number;
}

/**
 * Interactive GPU-composited 3D perspective tilt wrapper.
 * Supports preserve-3d child depth layers (.depth-sm / .depth-md / .depth-lg)
 * and disables automatically on touch devices or prefers-reduced-motion.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 7,
  glare = true,
  scale = 1.015,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [styleState, setStyleState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) {
      setEnabled(false);
    }
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);
    const gx = Math.round(px * 100);
    const gy = Math.round(py * 100);

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setStyleState({ rx, ry, gx, gy });
    });
  };

  const handleMouseEnter = () => {
    if (!enabled) return;
    setHovered(true);
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    setHovered(false);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setStyleState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1100px",
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: enabled
            ? `rotateX(${styleState.rx.toFixed(2)}deg) rotateY(${styleState.ry.toFixed(
                2
              )}deg) scale3d(${hovered ? scale : 1}, ${hovered ? scale : 1}, 1)`
            : undefined,
          transition: hovered
            ? "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: enabled ? "transform" : undefined,
        }}
        className="relative h-full w-full"
      >
        {children}

        {glare && enabled && (
          <div
            aria-hidden="true"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(circle at ${styleState.gx}% ${styleState.gy}%, rgba(253, 71, 9, 0.14), transparent 62%)`,
              transition: "opacity 220ms ease",
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        )}
      </div>
    </div>
  );
}
