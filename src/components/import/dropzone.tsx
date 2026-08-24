"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export function Dropzone({ onFile }: { onFile: (file: File) => void }) {
  const [isOver, setIsOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (file) onFile(file);
  }

  return (
    <section className="rounded-md border border-border bg-card p-4.5 shadow-[var(--shadow-terminal)] sm:p-5">
      <div
        role="button"
        tabIndex={0}
        aria-label="Choose a CSV file to import"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "cursor-pointer rounded-lg border-[1.5px] border-dashed border-baseline bg-secondary px-6 py-10 text-center transition-colors sm:py-14",
          isOver && "border-brand bg-brand-wash"
        )}
      >
        <UploadCloud className="mx-auto mb-3 size-8 text-muted-foreground" aria-hidden="true" />
        <b className="block text-[0.9375rem]">Drop a CSV here, or click to choose one</b>
        <small className="mt-1 block text-xs text-muted-foreground">
          Up to 5 MB. Nothing leaves your browser — parsing happens on this device.
        </small>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Exported from Schwab, IBKR, Trading212, Wise or a spreadsheet? All fine — you map the columns in the next
        step.
      </p>
    </section>
  );
}
