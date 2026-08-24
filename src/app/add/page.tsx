"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActivePortfolio } from "@/store/portfolio-store";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { AddHoldingForm } from "@/components/add/add-holding-form";
import { StagedTable } from "@/components/add/staged-table";

function AddPageContent() {
  const portfolio = useActivePortfolio();
  const searchParams = useSearchParams();
  const initialSym = searchParams.get("sym") ?? "";

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Add a holding"
        subtitle={
          <>
            Into <b className="text-foreground">{portfolio.name}</b> — stage as many as you like, then commit them
            together.
          </>
        }
        actions={
          <Button asChild size="sm" variant="ghost">
            <Link href="/import">Import a CSV instead</Link>
          </Button>
        }
      />
      <AddHoldingForm key={initialSym} initialSym={initialSym} />
      <StagedTable />
    </div>
  );
}

export default function AddPage() {
  return (
    <Suspense fallback={null}>
      <AddPageContent />
    </Suspense>
  );
}
