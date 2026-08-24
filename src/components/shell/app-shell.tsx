"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { BrandBar } from "./brand-bar";
import { SidebarNav } from "./sidebar-nav";
import { TopBar } from "./top-bar";
import { MobileNav } from "./mobile-nav";
import { ThemeSync } from "@/components/theme-sync";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn("shell", collapsed && "rail-collapsed")}>
      <ThemeSync />

      <div className="shell-brand">
        <BrandBar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </div>

      <div className="shell-top">
        <TopBar />
      </div>

      <div className="shell-rail">
        <SidebarNav collapsed={collapsed} />
      </div>

      <div className="shell-main flex flex-col">
        <MobileNav />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-7">{children}</main>
      </div>
    </div>
  );
}
