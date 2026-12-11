"use client";

import Image from "next/image";
import { useTheme } from "./ThemeProvider";

interface BrandLogoProps {
  className?: string;
  heightClass?: string;
  priority?: boolean;
  /** Force light-text or dark-text variant (e.g., on inverse dark cards) */
  forceVariant?: "light" | "dark";
}

/**
 * Theme-aware ClickRise Productions wordmark using the cleaned local logo assets.
 */
export function BrandLogo({
  className = "",
  heightClass = "h-10 sm:h-11 w-auto",
  priority = false,
  forceVariant,
}: BrandLogoProps) {
  const { theme } = useTheme();
  const variant = forceVariant ?? theme;
  const src =
    variant === "dark"
      ? "/logo/clickrise-dark.png"
      : "/logo/clickrise-light.png";

  return (
    <Image
      src={src}
      alt="ClickRise Productions"
      width={320}
      height={110}
      priority={priority}
      className={`${heightClass} object-contain select-none ${className}`}
    />
  );
}
