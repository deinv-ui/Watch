"use client";

import { X } from "lucide-react";
import { toast } from "sonner";
import { usePortfolioStore, useActivePortfolio } from "@/store/portfolio-store";
import { formatCurrency, formatShares } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function StagedTable() {
  const staged = usePortfolioStore((s) => s.staged);
  const removeStaged = usePortfolioStore((s) => s.removeStaged);
  const clearStaged = usePortfolioStore((s) => s.clearStaged);
  const commitStaged = usePortfolioStore((s) => s.commitStaged);
  const portfolio = useActivePortfolio();

  if (staged.length === 0) return null;

  const totalCost = staged.reduce((sum, s) => sum + s.shares * s.avgCost, 0);

  function onCommit() {
    const count = commitStaged();
    toast.success(`${count} position${count === 1 ? "" : "s"} added to ${portfolio.name}`);
  }

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-4.5 sm:px-5">
        <div>
          <h2 className="text-[0.9375rem] font-semibold">Staged</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">Nothing is written until you commit.</p>
        </div>
        <span className="label-caps">{formatCurrency(totalCost)} cost basis</span>
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-[36rem]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-left">Symbol</TableHead>
              <TableHead className="text-right">Shares</TableHead>
              <TableHead className="text-right">Avg cost</TableHead>
              <TableHead className="text-right">Cost basis</TableHead>
              <TableHead className="text-left">Tags</TableHead>
              <TableHead aria-label="Remove" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {staged.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="text-left font-mono text-[0.8125rem] font-semibold">{s.sym}</TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">{formatShares(s.shares)}</TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">{formatCurrency(s.avgCost)}</TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {formatCurrency(s.shares * s.avgCost)}
                </TableCell>
                <TableCell className="text-left text-xs text-muted-foreground">{s.tags.join(", ") || "—"}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => removeStaged(s.id)}
                    aria-label={`Remove ${s.sym} from staged positions`}
                  >
                    <X className="size-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border p-4.5 sm:px-5">
        <Button variant="ghost" onClick={clearStaged}>
          Discard all
        </Button>
        <Button onClick={onCommit}>Commit</Button>
      </div>
    </section>
  );
}
