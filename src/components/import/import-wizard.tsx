"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { buildImportRows, guessMapping, parseCsv } from "@/lib/csv";
import type { ImportField, ImportRow } from "@/lib/types";
import { usePortfolioStore } from "@/store/portfolio-store";
import { StepIndicator } from "./step-indicator";
import { Dropzone } from "./dropzone";
import { MappingStep } from "./mapping-step";
import { ReviewStep } from "./review-step";

type Step = 1 | 2 | 3;

export function ImportWizard() {
  const [step, setStep] = useState<Step>(1);
  const [file, setFile] = useState<File | null>(null);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [mapping, setMapping] = useState<Record<string, ImportField>>({});
  const [reviewed, setReviewed] = useState<ImportRow[]>([]);

  const importRows = usePortfolioStore((s) => s.importRows);
  const router = useRouter();

  async function handleFile(f: File) {
    const text = await f.text();
    const parsed = parseCsv(text);
    setFile(f);
    setHeaders(parsed.headers);
    setRows(parsed.rows);
    setMapping(guessMapping(parsed.headers));
    setStep(2);
  }

  function handleMappingChange(header: string, field: ImportField) {
    setMapping((prev) => ({ ...prev, [header]: field }));
  }

  function toReview() {
    setReviewed(buildImportRows(rows, mapping));
    setStep(3);
  }

  function confirmImport() {
    const count = importRows(reviewed);
    toast.success(`${count} position${count === 1 ? "" : "s"} imported`);
    router.push("/");
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <StepIndicator current={step} />
      </div>

      {step === 1 && <Dropzone onFile={handleFile} />}

      {step === 2 && file && (
        <MappingStep
          fileName={file.name}
          rowCount={rows.length}
          headers={headers}
          sampleRow={rows[0] ?? {}}
          mapping={mapping}
          onMappingChange={handleMappingChange}
          onBack={() => setStep(1)}
          onNext={toReview}
        />
      )}

      {step === 3 && <ReviewStep rows={reviewed} onBack={() => setStep(2)} onConfirm={confirmImport} />}
    </div>
  );
}
