"use client";

import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ImportField } from "@/lib/types";
import { Button } from "@/components/ui/button";

const FIELD_OPTIONS: { value: ImportField; label: string }[] = [
  { value: "ignore", label: "Ignore this column" },
  { value: "sym", label: "Symbol" },
  { value: "shares", label: "Shares" },
  { value: "avgCost", label: "Average cost" },
  { value: "date", label: "Purchase date" },
];

const REQUIRED: ImportField[] = ["sym", "shares", "avgCost"];

export function MappingStep({
  fileName,
  rowCount,
  headers,
  sampleRow,
  mapping,
  onMappingChange,
  onBack,
  onNext,
}: {
  fileName: string;
  rowCount: number;
  headers: string[];
  sampleRow: Record<string, string>;
  mapping: Record<string, ImportField>;
  onMappingChange: (header: string, field: ImportField) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const assignedFields = new Set(Object.values(mapping));
  const missing = REQUIRED.filter((f) => !assignedFields.has(f));
  const isValid = missing.length === 0;

  return (
    <section className="rounded-md border border-border bg-card shadow-[var(--shadow-terminal)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-4.5 sm:px-5">
        <div>
          <h2 className="text-[0.9375rem] font-semibold">Match your columns</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">We guessed from the headers. Change anything we got wrong.</p>
        </div>
        <span className={cn("font-mono text-[0.625rem] tracking-wider uppercase", isValid ? "text-up-text" : "text-down-text")}>
          {isValid ? "Ready to preview" : `Missing: ${missing.map(labelFor).join(", ")}`}
        </span>
      </div>

      <div className="p-4.5 sm:px-5">
        <div className="mb-5 flex items-center gap-3.5 rounded-md border border-border bg-secondary p-4.5">
          <FileText className="size-5.5 flex-none text-brand" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <b className="block truncate text-sm font-semibold">{fileName}</b>
            <small className="font-mono text-xs text-muted-foreground">
              {rowCount} rows · {headers.length} columns
            </small>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            Change file
          </Button>
        </div>

        <div className="flex flex-col divide-y divide-grid">
          {headers.map((header) => (
            <div key={header} className="grid grid-cols-1 items-center gap-3.5 py-3 sm:grid-cols-[11rem_1.5rem_minmax(0,1fr)_minmax(0,1fr)]">
              <div className="flex flex-col gap-0.5">
                <b className="text-[0.8125rem] font-medium">{header}</b>
                <small className="truncate text-[0.6875rem] text-muted-foreground">sample: {sampleRow[header] || "—"}</small>
              </div>
              <span className="hidden justify-self-center text-muted-foreground sm:block">→</span>
              <select
                value={mapping[header]}
                onChange={(e) => onMappingChange(header, e.target.value as ImportField)}
                className={cn(
                  "w-full rounded-md border bg-secondary px-2.5 py-2 font-mono text-xs text-foreground focus:outline-none",
                  mapping[header] === "ignore" ? "border-baseline text-muted-foreground" : "border-up"
                )}
              >
                {FIELD_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <span className="truncate font-mono text-xs text-muted-foreground">{sampleRow[header] || ""}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border p-4.5 sm:px-5">
        <span className="text-xs text-muted-foreground">Symbol, shares and average cost are required.</span>
        <Button onClick={onNext} disabled={!isValid}>
          Preview {rowCount} rows
        </Button>
      </div>
    </section>
  );
}

function labelFor(field: ImportField): string {
  return FIELD_OPTIONS.find((o) => o.value === field)?.label ?? field;
}
