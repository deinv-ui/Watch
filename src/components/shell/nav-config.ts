import type { LucideIcon } from "lucide-react";
import { LineChart, PieChart, LayoutGrid, UploadCloud } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Portfolio", icon: LineChart },
  { href: "/analysis", label: "Analysis", icon: PieChart },
  { href: "/organize", label: "Organize", icon: LayoutGrid },
  { href: "/import", label: "Import", icon: UploadCloud },
];
