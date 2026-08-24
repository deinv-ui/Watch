import type { Finding } from "@/lib/types";
import { cn } from "@/lib/utils";

const LEVEL_BORDER: Record<Finding["level"], string> = {
  critical: "border-l-down",
  watch: "border-l-baseline",
  healthy: "border-l-up",
};

const LEVEL_ICON_BG: Record<Finding["level"], string> = {
  critical: "bg-down/20 text-down-text",
  watch: "bg-track text-ink-2",
  healthy: "bg-up/20 text-up-text",
};

export function FindingsList({ findings }: { findings: Finding[] }) {
  return (
    <section aria-labelledby="findings-heading">
      <h2 id="findings-heading" className="label-caps mb-3">
        What stands out
      </h2>
      <div className="flex flex-col gap-3">
        {findings.map((finding) => (
          <article
            key={finding.id}
            className={cn(
              "grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3.5 rounded-md border border-l-[3px] border-border bg-card p-4",
              LEVEL_BORDER[finding.level]
            )}
          >
            <span
              aria-hidden="true"
              className={cn("flex size-7 flex-none items-center justify-center rounded-full text-sm font-bold", LEVEL_ICON_BG[finding.level])}
            >
              {finding.icon}
            </span>
            <div>
              <div className="mb-1 flex flex-wrap items-baseline gap-2.5">
                <b className="text-[0.9375rem] font-semibold">{finding.title}</b>
                <span className="label-caps">{finding.level}</span>
              </div>
              <p className="max-w-[72ch] text-sm leading-relaxed text-ink-2">{finding.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
