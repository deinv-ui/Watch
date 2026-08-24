"use client";

import { useActivePortfolio } from "@/store/portfolio-store";
import { PageHeader } from "@/components/common/page-header";
import { ImportWizard } from "@/components/import/import-wizard";

export default function ImportPage() {
  const portfolio = useActivePortfolio();

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Import holdings"
        subtitle={
          <>
            Into <b className="text-foreground">{portfolio.name}</b> — a CSV from any broker works.
          </>
        }
      />
      <ImportWizard />
    </div>
  );
}
