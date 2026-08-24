"use client";

import { Briefcase } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePortfolioStore } from "@/store/portfolio-store";

export function PortfolioSwitcher() {
  const portfolios = usePortfolioStore((s) => s.portfolios);
  const activeId = usePortfolioStore((s) => s.activePortfolioId);
  const setActive = usePortfolioStore((s) => s.setActivePortfolio);

  return (
    <Select value={activeId} onValueChange={setActive}>
      <SelectTrigger
        size="sm"
        className="w-auto gap-1.5 border-border bg-card font-mono text-xs text-foreground shadow-none"
      >
        <Briefcase className="size-3.5 text-muted-foreground" aria-hidden="true" />
        <SelectValue placeholder="Portfolio" />
      </SelectTrigger>
      <SelectContent>
        {portfolios.map((p) => (
          <SelectItem key={p.id} value={p.id} className="font-mono text-xs">
            {p.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
