"use client";

import { Switch } from "@/components/ui/switch";
import { usePortfolioStore } from "@/store/portfolio-store";

export function ColorblindToggle() {
  const colorblindSafe = usePortfolioStore((s) => s.colorblindSafe);
  const toggle = usePortfolioStore((s) => s.toggleColorblindSafe);

  return (
    <label className="hidden items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1.5 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase sm:inline-flex">
      <span>Colorblind safe</span>
      <Switch checked={colorblindSafe} onCheckedChange={toggle} className="scale-90" aria-label="Colorblind-safe palette" />
    </label>
  );
}
