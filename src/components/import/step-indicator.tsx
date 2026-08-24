import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Choose file", "Map columns", "Review"];

export function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {STEPS.map((label, i) => {
        const step = (i + 1) as 1 | 2 | 3;
        const isOn = step === current;
        const isDone = step < current;
        return (
          <div key={label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="h-px w-4 flex-none bg-border sm:w-6" />}
            <div className={cn("flex items-center gap-2 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase", isOn && "text-foreground")}>
              <span
                className={cn(
                  "flex size-5 flex-none items-center justify-center rounded-full border border-border bg-card text-[0.625rem] not-italic",
                  isOn && "border-brand bg-brand text-on-brand",
                  isDone && "border-up text-up-text"
                )}
              >
                {isDone ? <Check className="size-3" /> : step}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
