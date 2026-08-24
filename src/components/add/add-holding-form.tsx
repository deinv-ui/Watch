"use client";

import { useState } from "react";
import { toast } from "sonner";
import { lookupSecurity } from "@/lib/securities";
import { formatCurrency, formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";
import { usePortfolioStore } from "@/store/portfolio-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function parseDecimal(raw: string): number | null {
  if (!raw.trim()) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function AddHoldingForm({ initialSym = "" }: { initialSym?: string }) {
  const [sym, setSym] = useState(initialSym);
  const [sharesRaw, setSharesRaw] = useState("");
  const [avgRaw, setAvgRaw] = useState("");
  const [date, setDate] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const tags = usePortfolioStore((s) => s.tags);
  const stageHolding = usePortfolioStore((s) => s.stageHolding);

  const shares = parseDecimal(sharesRaw);
  const avgCost = parseDecimal(avgRaw);
  const symClean = sym.trim().toUpperCase();
  const known = symClean ? lookupSecurity(symClean) : null;
  const lastPrice = known ? known.last : avgCost;

  const costBasis = shares != null && avgCost != null ? shares * avgCost : null;
  const marketValue = shares != null && lastPrice != null ? shares * lastPrice : null;
  const unrealized = costBasis != null && marketValue != null ? marketValue - costBasis : null;

  const symError = sym.length > 0 && symClean.length === 0;
  const sharesError = sharesRaw.length > 0 && shares == null;
  const avgError = avgRaw.length > 0 && avgCost == null;

  const canStage = symClean.length > 0 && shares != null && avgCost != null;

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  function onStage() {
    if (!canStage || shares == null || avgCost == null) return;
    stageHolding({ sym: symClean, shares, avgCost, purchaseDate: date || null, tags: selectedTags });
    toast.success(`${symClean} staged`);
    setSym("");
    setSharesRaw("");
    setAvgRaw("");
    setDate("");
    setSelectedTags([]);
  }

  function onClear() {
    setSym("");
    setSharesRaw("");
    setAvgRaw("");
    setDate("");
    setSelectedTags([]);
  }

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="flex flex-col gap-5 p-4.5 sm:p-5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-4">
          <Field label="Symbol" htmlFor="f-sym" hint={symError ? "Enter a ticker symbol" : known ? known.name : sym ? "Unknown symbol — will use cost as price" : ""} hintBad={symError}>
            <Input
              id="f-sym"
              placeholder="AAPL"
              autoComplete="off"
              spellCheck={false}
              value={sym}
              onChange={(e) => setSym(e.target.value)}
              aria-invalid={symError}
              className="font-mono"
            />
          </Field>
          <Field label="Shares" htmlFor="f-shares" hint={sharesError ? "Enter a positive number" : ""} hintBad={sharesError}>
            <Input
              id="f-shares"
              inputMode="decimal"
              placeholder="120"
              value={sharesRaw}
              onChange={(e) => setSharesRaw(e.target.value)}
              aria-invalid={sharesError}
              className="font-mono"
            />
          </Field>
          <Field label="Average cost" htmlFor="f-avg" hint={avgError ? "Enter a positive number" : ""} hintBad={avgError}>
            <Input
              id="f-avg"
              inputMode="decimal"
              placeholder="268.10"
              value={avgRaw}
              onChange={(e) => setAvgRaw(e.target.value)}
              aria-invalid={avgError}
              className="font-mono"
            />
          </Field>
          <Field label={<>Purchase date <span className="normal-case">(optional)</span></>} htmlFor="f-date">
            <Input id="f-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="font-mono" />
          </Field>
        </div>

        <div className="flex flex-col gap-1.5">
          <span id="tag-label" className="label-caps">
            Tags
          </span>
          <div role="group" aria-labelledby="tag-label" className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={selectedTags.includes(tag)}
                onClick={() => toggleTag(tag)}
                className={cn(
                  "rounded-[3px] border border-border bg-secondary px-2 py-1.5 font-mono text-[0.5625rem] tracking-wider text-muted-foreground uppercase transition-colors",
                  selectedTags.includes(tag) && "border-brand bg-brand-wash text-foreground"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-6 rounded-md border border-border bg-secondary p-4.5" aria-live="polite">
          <PreviewItem label="Cost basis" value={costBasis != null ? formatCurrency(costBasis) : "—"} />
          <PreviewItem label="Last price" value={lastPrice != null ? formatCurrency(lastPrice) : "—"} />
          <PreviewItem label="Market value" value={marketValue != null ? formatCurrency(marketValue) : "—"} />
          <PreviewItem
            label="Unrealised"
            value={unrealized != null ? formatSigned(unrealized, formatCurrency) : "—"}
            tone={unrealized == null ? undefined : unrealized >= 0 ? "up" : "down"}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={onStage} disabled={!canStage}>
            Stage this position
          </Button>
          <Button variant="ghost" onClick={onClear}>
            Clear
          </Button>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  hintBad,
  children,
}: {
  label: React.ReactNode;
  htmlFor: string;
  hint?: string;
  hintBad?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor} className="label-caps">
        {label}
      </Label>
      {children}
      <span className={cn("min-h-[1em] text-[0.6875rem]", hintBad ? "text-down-text" : "text-muted-foreground")}>{hint}</span>
    </div>
  );
}

function PreviewItem({ label, value, tone }: { label: string; value: string; tone?: "up" | "down" }) {
  return (
    <span className="flex min-w-24 flex-col gap-0.5">
      <span className="label-caps">{label}</span>
      <b
        className={cn(
          "font-mono text-base font-medium font-mono-num",
          tone === "up" && "text-up-text",
          tone === "down" && "text-down-text"
        )}
      >
        {value}
      </b>
    </span>
  );
}
