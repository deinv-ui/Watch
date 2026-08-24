"use client";

import { cn } from "@/lib/utils";
import type { ImportRow } from "@/lib/types";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function ReviewStep({
  rows,
  onBack,
  onConfirm,
}: {
  rows: ImportRow[];
  onBack: () => void;
  onConfirm: () => void;
}) {
  const okRows = rows.filter((r) => r.status === "ok");
  const badRows = rows.filter((r) => r.status === "bad");
  const totalCost = okRows.reduce((sum, r) => sum + (r.shares ?? 0) * (r.avgCost ?? 0), 0);

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="border-b border-border p-4.5 sm:px-5">
        <h2 className="text-[0.9375rem] font-semibold">Review before importing</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Rows that can&rsquo;t be read are excluded. Everything else comes in.
        </p>
      </div>

      <div className="flex flex-wrap gap-6 border-b border-border bg-secondary/60 p-4.5 sm:px-5">
        <SummaryItem label="Rows found" value={String(rows.length)} />
        <SummaryItem label="Will import" value={String(okRows.length)} tone="up" />
        <SummaryItem label="Excluded" value={String(badRows.length)} tone={badRows.length > 0 ? "down" : undefined} />
        <SummaryItem label="Cost basis" value={formatCurrency(totalCost)} />
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-[40rem]">
          <caption className="sr-only">Parsed rows with validation status</caption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-left">Symbol</TableHead>
              <TableHead className="text-right">Shares</TableHead>
              <TableHead className="text-right">Avg cost</TableHead>
              <TableHead className="text-right">Cost basis</TableHead>
              <TableHead className="text-left">Date</TableHead>
              <TableHead className="text-left">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i} className={cn(row.status === "bad" && "bg-down/[0.07] hover:bg-down/[0.11]")}>
                <TableCell className="text-left font-mono text-[0.8125rem] font-semibold">{row.sym ?? "—"}</TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">{row.shares ?? "—"}</TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {row.avgCost != null ? formatCurrency(row.avgCost) : "—"}
                </TableCell>
                <TableCell className="text-right font-mono text-[0.8125rem] font-mono-num">
                  {row.shares != null && row.avgCost != null ? formatCurrency(row.shares * row.avgCost) : "—"}
                </TableCell>
                <TableCell className="text-left font-mono text-xs text-muted-foreground">{row.date ?? "—"}</TableCell>
                <TableCell className="text-left">
                  <span
                    className={cn(
                      "font-mono text-[0.625rem] tracking-wider uppercase",
                      row.status === "ok" ? "text-up-text" : "text-down-text"
                    )}
                  >
                    {row.status === "ok" ? "Ready" : row.reason ?? "Skipped"}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border p-4.5 sm:px-5">
        <Button variant="ghost" onClick={onBack}>
          Back to mapping
        </Button>
        <Button onClick={onConfirm} disabled={okRows.length === 0}>
          Import {okRows.length} position{okRows.length === 1 ? "" : "s"}
        </Button>
      </div>
    </section>
  );
}

function SummaryItem({ label, value, tone }: { label: string; value: string; tone?: "up" | "down" }) {
  return (
    <span className="flex flex-col gap-0.5">
      <span className="label-caps">{label}</span>
      <b className={cn("font-mono text-lg font-medium font-mono-num", tone === "up" && "text-up-text", tone === "down" && "text-down-text")}>
        {value}
      </b>
    </span>
  );
}
