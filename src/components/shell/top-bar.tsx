import { SNAPSHOT_LABEL } from "@/lib/data";
import { PortfolioSwitcher } from "./portfolio-switcher";
import { SymbolSearch } from "./symbol-search";
import { ColorblindToggle } from "./colorblind-toggle";
import { ThemeToggle } from "./theme-toggle";

export function TopBar() {
  return (
    <header className="flex h-full items-center gap-4 border-b border-border bg-rail px-3.5 sm:px-6">
      <PortfolioSwitcher />
      <SymbolSearch />
      <div className="ml-auto flex flex-none items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-1.5 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
          <span aria-hidden="true" className="block size-1.5 rounded-full bg-brand" />
          Demo data
        </span>
        <span className="hidden rounded-full border border-border bg-card px-2 py-1.5 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase min-[820px]:inline-flex">
          {SNAPSHOT_LABEL}
        </span>
        <ColorblindToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
