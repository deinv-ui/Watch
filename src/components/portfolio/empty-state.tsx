"use client";

import Link from "next/link";
import { UploadCloud, PlusSquare, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { usePortfolioStore } from "@/store/portfolio-store";

export function EmptyState({ portfolioId, portfolioName }: { portfolioId: string; portfolioName: string }) {
  const fillSampleData = usePortfolioStore((s) => s.fillSampleData);

  return (
    <div className="rounded-md border border-border bg-card p-8 text-center shadow-[var(--shadow-terminal)] sm:p-12">
      <span className="mx-auto mb-5 flex size-13 items-center justify-center rounded-lg bg-brand-wash text-brand">
        <UploadCloud className="size-6" />
      </span>
      <h2 className="text-[clamp(1.375rem,3vw,1.875rem)] font-semibold tracking-tight">
        Nothing in {portfolioName} yet
      </h2>
      <p className="mx-auto mt-2 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-2">
        Bring in what you already hold, or build it up position by position. Either way you can start with a handful
        and add the rest later.
      </p>

      <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
        <Link
          href="/import"
          className="flex flex-col gap-2 rounded-md border border-border bg-secondary p-4.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[var(--shadow-terminal)]"
        >
          <UploadCloud className="size-5 text-brand" />
          <b className="text-[0.9375rem] font-semibold">Import a CSV</b>
          <small className="text-xs leading-relaxed text-muted-foreground">
            Export from your broker and drop the file in. You&rsquo;ll map the columns yourself, so any format works.
          </small>
        </Link>

        <Link
          href="/add"
          className="flex flex-col gap-2 rounded-md border border-border bg-secondary p-4.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[var(--shadow-terminal)]"
        >
          <PlusSquare className="size-5 text-brand" />
          <b className="text-[0.9375rem] font-semibold">Add positions by hand</b>
          <small className="text-xs leading-relaxed text-muted-foreground">
            Symbol, shares, what you paid. Quickest route for a first portfolio of five or ten names.
          </small>
        </Link>

        <button
          type="button"
          onClick={() => {
            fillSampleData(portfolioId);
            toast.success(`Sample holdings added to ${portfolioName}`);
          }}
          className="flex flex-col gap-2 rounded-md border border-border bg-secondary p-4.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[var(--shadow-terminal)]"
        >
          <Sparkles className="size-5 text-brand" />
          <b className="text-[0.9375rem] font-semibold">Fill it with sample data</b>
          <small className="text-xs leading-relaxed text-muted-foreground">
            Three ETFs and some cash, so you can see what the analysis looks like before committing anything real.
          </small>
        </button>
      </div>
    </div>
  );
}
