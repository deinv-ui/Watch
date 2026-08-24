"use client";

import { useEffect } from "react";
import { usePortfolioStore } from "@/store/portfolio-store";

/** Mirrors the colorblind-safe preference onto <html> so the CSS in
 * globals.css (`.colorblind-safe`) can retint --up/--series globally. */
export function ThemeSync() {
  const colorblindSafe = usePortfolioStore((s) => s.colorblindSafe);

  useEffect(() => {
    document.documentElement.classList.toggle("colorblind-safe", colorblindSafe);
  }, [colorblindSafe]);

  return null;
}
