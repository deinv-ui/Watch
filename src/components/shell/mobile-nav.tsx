"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-config";

/** Horizontal nav strip shown once the sidebar hides below the 900px breakpoint. */
export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Sections"
      className="flex items-center gap-1 overflow-x-auto border-b border-border bg-rail px-3 py-1.5 lg:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-none items-center gap-1.5 rounded-full border border-transparent px-3 py-1.5 text-xs font-medium whitespace-nowrap text-ink-2 hover:bg-brand-wash hover:text-foreground",
              isActive && "border-border bg-card font-semibold text-foreground"
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
