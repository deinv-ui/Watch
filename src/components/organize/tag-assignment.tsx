"use client";

import { usePortfolioStore, useActivePortfolio } from "@/store/portfolio-store";
import { cn } from "@/lib/utils";

export function TagAssignment() {
  const portfolio = useActivePortfolio();
  const tags = usePortfolioStore((s) => s.tags);
  const toggleHoldingTag = usePortfolioStore((s) => s.toggleHoldingTag);

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5">
        <h2 className="text-[0.9375rem] font-semibold">Tag your holdings</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Click a tag to attach or detach it, for {portfolio.name}.
        </p>
      </div>
      <div className="flex flex-col p-4.5">
        {portfolio.holdings.map((holding) => (
          <div key={holding.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-grid py-3 last:border-b-0">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.8125rem] font-semibold">{holding.sym}</span>
              <span className="text-[0.6875rem] text-muted-foreground">{holding.name}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => {
                const active = holding.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleHoldingTag(portfolio.id, holding.id, tag)}
                    className={cn(
                      "rounded-[3px] border border-border bg-secondary px-2 py-1 font-mono text-[0.5625rem] tracking-wider text-muted-foreground uppercase transition-colors",
                      active && "border-brand bg-brand-wash text-foreground"
                    )}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {portfolio.holdings.length === 0 && (
          <p className="py-4 text-center text-sm text-muted-foreground">No holdings in {portfolio.name} yet.</p>
        )}
      </div>
    </section>
  );
}
