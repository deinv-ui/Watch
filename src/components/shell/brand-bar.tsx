"use client";

import Link from "next/link";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BrandBar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <div className="flex h-full items-center justify-between gap-2 border-r border-b border-border bg-rail px-3 pl-4.5">
      <Link
        href="/"
        className={cn("flex items-center gap-2 text-[1.0625rem] font-bold tracking-tight text-foreground", collapsed && "gap-0")}
      >
        <span aria-hidden="true" className="block size-2 shrink-0 rounded-[1px] bg-brand" />
        {!collapsed && <span>Watch</span>}
      </Link>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className="text-ink-2 hover:text-foreground"
      >
        {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
      </Button>
    </div>
  );
}
