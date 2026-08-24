import Papa from "papaparse";
import type { ImportField, ImportRow } from "./types";

export interface ParsedCsv {
  headers: string[];
  rows: Record<string, string>[];
}

export function parseCsv(text: string): ParsedCsv {
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });
  const headers = result.meta.fields ?? [];
  return { headers, rows: result.data };
}

const FIELD_HINTS: { field: ImportField; patterns: RegExp[] }[] = [
  { field: "sym", patterns: [/^sym(bol)?$/i, /^ticker$/i, /^security$/i] },
  { field: "shares", patterns: [/^shares?$/i, /^qty$/i, /^quantity$/i, /^units?$/i] },
  { field: "avgCost", patterns: [/avg.*cost/i, /cost.*share/i, /^price$/i, /^cost.?basis$/i, /price.*paid/i] },
  { field: "date", patterns: [/date/i, /^opened$/i, /^acquired$/i] },
];

export function guessMapping(headers: string[]): Record<string, ImportField> {
  const mapping: Record<string, ImportField> = {};
  const used = new Set<ImportField>();

  headers.forEach((header) => {
    const hit = FIELD_HINTS.find(({ field, patterns }) => !used.has(field) && patterns.some((p) => p.test(header)));
    if (hit) {
      mapping[header] = hit.field;
      used.add(hit.field);
    } else {
      mapping[header] = "ignore";
    }
  });

  return mapping;
}

function findColumn(mapping: Record<string, ImportField>, field: ImportField): string | null {
  return Object.entries(mapping).find(([, v]) => v === field)?.[0] ?? null;
}

export function buildImportRows(rows: Record<string, string>[], mapping: Record<string, ImportField>): ImportRow[] {
  const symCol = findColumn(mapping, "sym");
  const sharesCol = findColumn(mapping, "shares");
  const avgCol = findColumn(mapping, "avgCost");
  const dateCol = findColumn(mapping, "date");

  return rows.map((raw) => {
    const symRaw = symCol ? raw[symCol]?.trim() : "";
    const sharesRaw = sharesCol ? raw[sharesCol]?.replace(/,/g, "").trim() : "";
    const avgRaw = avgCol ? raw[avgCol]?.replace(/[$,]/g, "").trim() : "";
    const dateRaw = dateCol ? raw[dateCol]?.trim() : "";

    const sym = symRaw ? symRaw.toUpperCase() : null;
    const shares = sharesRaw && Number.isFinite(Number(sharesRaw)) && Number(sharesRaw) > 0 ? Number(sharesRaw) : null;
    const avgCost = avgRaw && Number.isFinite(Number(avgRaw)) && Number(avgRaw) > 0 ? Number(avgRaw) : null;

    let status: ImportRow["status"] = "ok";
    let reason: string | undefined;
    if (!sym) {
      status = "bad";
      reason = "Missing symbol";
    } else if (shares == null) {
      status = "bad";
      reason = "Missing or invalid shares";
    } else if (avgCost == null) {
      status = "bad";
      reason = "Missing or invalid average cost";
    }

    return { raw, sym, shares, avgCost, date: dateRaw || null, status, reason };
  });
}
