"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-config";

export function SidebarNav({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Sections"
      className={cn(
        "flex h-full flex-col gap-0.5 overflow-y-auto border-r border-border bg-rail p-2.5",
        collapsed && "items-center px-2"
      )}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            title={collapsed ? item.label : undefined}
            className={cn(
              "flex w-full items-center gap-3 rounded-md border border-transparent px-2.5 py-2 text-sm font-medium whitespace-nowrap text-ink-2 transition-colors hover:bg-brand-wash hover:text-foreground",
              collapsed && "w-auto justify-center px-2",
              isActive && "border-border bg-card font-semibold text-foreground shadow-[inset_2px_0_0_var(--brand)]"
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
