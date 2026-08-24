"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_TAGS, PORTFOLIOS } from "@/lib/data";
import { buildHolding } from "@/lib/securities";
import type { Holding, ImportRow, Portfolio, StagedHolding } from "@/lib/types";

interface PortfolioState {
  portfolios: Portfolio[];
  activePortfolioId: string;
  tags: string[];
  staged: StagedHolding[];
  colorblindSafe: boolean;

  setActivePortfolio: (id: string) => void;
  addPortfolio: (name: string) => string;

  addTag: (tag: string) => void;
  toggleHoldingTag: (portfolioId: string, holdingId: string, tag: string) => void;

  stageHolding: (input: { sym: string; shares: number; avgCost: number; purchaseDate: string | null; tags: string[] }) => void;
  removeStaged: (id: string) => void;
  clearStaged: () => void;
  commitStaged: () => number;

  importRows: (rows: ImportRow[]) => number;

  fillSampleData: (portfolioId: string) => void;

  toggleColorblindSafe: () => void;
}

const SAMPLE_FILL: { sym: string; shares: number; avgCost: number }[] = [
  { sym: "VTI", shares: 40, avgCost: 260.0 },
  { sym: "VXUS", shares: 60, avgCost: 64.5 },
  { sym: "BND", shares: 80, avgCost: 72.4 },
];
const SAMPLE_CASH = 5000;

let stagedSeq = 0;

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      portfolios: PORTFOLIOS,
      activePortfolioId: PORTFOLIOS[0].id,
      tags: DEFAULT_TAGS,
      staged: [],
      colorblindSafe: false,

      setActivePortfolio: (id) => set({ activePortfolioId: id }),

      addPortfolio: (name) => {
        const id = `pf-${Date.now().toString(36)}`;
        set((state) => ({
          portfolios: [...state.portfolios, { id, name, cash: 0, holdings: [] }],
          activePortfolioId: id,
        }));
        return id;
      },

      addTag: (tag) => {
        const clean = tag.trim();
        if (!clean) return;
        set((state) => (state.tags.includes(clean) ? state : { tags: [...state.tags, clean] }));
      },

      toggleHoldingTag: (portfolioId, holdingId, tag) => {
        set((state) => ({
          portfolios: state.portfolios.map((p) => {
            if (p.id !== portfolioId) return p;
            return {
              ...p,
              holdings: p.holdings.map((h) => {
                if (h.id !== holdingId) return h;
                const has = h.tags.includes(tag);
                return { ...h, tags: has ? h.tags.filter((t) => t !== tag) : [...h.tags, tag] };
              }),
            };
          }),
        }));
      },

      stageHolding: ({ sym, shares, avgCost, purchaseDate, tags }) => {
        stagedSeq += 1;
        const staged: StagedHolding = {
          id: `stage-${stagedSeq}`,
          sym: sym.trim().toUpperCase(),
          shares,
          avgCost,
          purchaseDate,
          tags,
        };
        set((state) => ({ staged: [...state.staged, staged] }));
      },

      removeStaged: (id) => set((state) => ({ staged: state.staged.filter((s) => s.id !== id) })),

      clearStaged: () => set({ staged: [] }),

      commitStaged: () => {
        const { staged, activePortfolioId } = get();
        if (staged.length === 0) return 0;
        const newHoldings: Holding[] = staged.map((s) => buildHolding(s.sym, s.shares, s.avgCost, s.tags));
        set((state) => ({
          portfolios: state.portfolios.map((p) =>
            p.id === activePortfolioId ? { ...p, holdings: [...p.holdings, ...newHoldings] } : p
          ),
          staged: [],
        }));
        return newHoldings.length;
      },

      importRows: (rows) => {
        const ok = rows.filter((r) => r.status === "ok" && r.sym && r.shares != null && r.avgCost != null);
        if (ok.length === 0) return 0;
        const { activePortfolioId } = get();
        const newHoldings: Holding[] = ok.map((r) => buildHolding(r.sym as string, r.shares as number, r.avgCost as number, []));
        set((state) => ({
          portfolios: state.portfolios.map((p) =>
            p.id === activePortfolioId ? { ...p, holdings: [...p.holdings, ...newHoldings] } : p
          ),
        }));
        return newHoldings.length;
      },

      fillSampleData: (portfolioId) => {
        const newHoldings: Holding[] = SAMPLE_FILL.map((s) => buildHolding(s.sym, s.shares, s.avgCost, ["core"]));
        set((state) => ({
          portfolios: state.portfolios.map((p) =>
            p.id === portfolioId ? { ...p, cash: p.cash + SAMPLE_CASH, holdings: [...p.holdings, ...newHoldings] } : p
          ),
        }));
      },

      toggleColorblindSafe: () => set((state) => ({ colorblindSafe: !state.colorblindSafe })),
    }),
    {
      name: "watch-portfolio-store",
      partialize: (state) => ({
        portfolios: state.portfolios,
        activePortfolioId: state.activePortfolioId,
        tags: state.tags,
        colorblindSafe: state.colorblindSafe,
      }),
    }
  )
);

export function useActivePortfolio(): Portfolio {
  const portfolios = usePortfolioStore((s) => s.portfolios);
  const activeId = usePortfolioStore((s) => s.activePortfolioId);
  return portfolios.find((p) => p.id === activeId) ?? portfolios[0];
}
