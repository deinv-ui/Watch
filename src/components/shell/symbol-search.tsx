"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ALL_SECURITIES } from "@/lib/securities";
import { cn } from "@/lib/utils";

export function SymbolSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toUpperCase();
    if (!q) return [];
    return ALL_SECURITIES.filter((s) => s.sym.includes(q) || s.name.toUpperCase().includes(q)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function goTo(sym: string) {
    setOpen(false);
    setQuery("");
    router.push(`/?focus=${sym}`);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-xs min-w-0 flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <label htmlFor="symbol-search" className="sr-only">
        Search a stock symbol
      </label>
      <input
        id="symbol-search"
        type="search"
        autoComplete="off"
        placeholder="Search symbol — AAPL, MSFT…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        role="combobox"
        aria-expanded={open && matches.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        className="w-full rounded-md border border-border bg-card py-2 pr-2.5 pl-8 font-mono text-[0.8125rem] text-foreground placeholder:text-muted-foreground placeholder:tracking-wide focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none"
      />
      {open && matches.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute top-[calc(100%+4px)] left-0 z-20 w-full min-w-56 overflow-hidden rounded-md border border-border bg-popover py-1 shadow-lg"
        >
          {matches.map((s) => (
            <li key={s.sym}>
              <button
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => goTo(s.sym)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-sm hover:bg-brand-wash",
                  "text-foreground"
                )}
              >
                <span className="font-mono font-semibold">{s.sym}</span>
                <span className="truncate text-xs text-muted-foreground">{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
