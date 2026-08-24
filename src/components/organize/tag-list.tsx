"use client";

import { useState } from "react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DOT_PALETTE = ["var(--series)", "var(--cat1)", "var(--cat2)", "var(--cat3)", "var(--cat-cash)"];

export function TagList() {
  const [draft, setDraft] = useState("");
  const tags = usePortfolioStore((s) => s.tags);
  const portfolios = usePortfolioStore((s) => s.portfolios);
  const addTag = usePortfolioStore((s) => s.addTag);

  const counts = new Map<string, number>();
  portfolios.forEach((p) => p.holdings.forEach((h) => h.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))));

  function onAdd() {
    const clean = draft.trim();
    if (!clean) return;
    addTag(clean);
    setDraft("");
  }

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5">
        <h2 className="text-[0.9375rem] font-semibold">Tags</h2>
      </div>
      <div className="p-4.5">
        <div className="flex flex-col">
          {tags.map((tag, i) => (
            <div key={tag} className="grid grid-cols-[0.625rem_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-grid py-2.5 last:border-b-0">
              <span aria-hidden="true" className="block size-2.5 rounded-[2px]" style={{ background: DOT_PALETTE[i % DOT_PALETTE.length] }} />
              <span className="truncate text-[0.8125rem] font-medium">{tag}</span>
              <span className="font-mono text-[0.6875rem] text-muted-foreground font-mono-num">{counts.get(tag) ?? 0}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <Input
            placeholder="New tag"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onAdd();
            }}
            className="font-mono text-xs"
          />
          <Button size="sm" onClick={onAdd} disabled={!draft.trim()}>
            Add
          </Button>
        </div>
      </div>
    </section>
  );
}
