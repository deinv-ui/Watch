# Watch

A portfolio and watchlist terminal — track holdings across multiple portfolios, import positions from a broker CSV, tag and organize them, and see allocation/concentration analysis.

Built with:

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com) primitives
- [Zustand](https://github.com/pmndrs/zustand) for client state (persisted to `localStorage`)
- [Papa Parse](https://www.papaparse.com) for CSV import

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app` — routes: `/` (portfolio), `/analysis`, `/organize`, `/import`, `/add`
- `src/components/shell` — app frame: collapsible rail nav, top bar, theme/colorblind toggles
- `src/components/{portfolio,analysis,import,add,organize}` — per-view feature components
- `src/lib` — types, mock data, portfolio math (`calculations.ts`), CSV parsing/mapping, formatting
- `src/store` — the Zustand store (portfolios, staged holdings, tags, preferences)

All prices are a frozen demo snapshot, not live market data — this is a UI/UX reference implementation, not a trading tool.

## Notes

- Dark/light theme via `next-themes`; a separate "colorblind safe" toggle retints the up/down and chart-series colors independently of theme.
- Portfolio state persists to `localStorage` under the `watch-portfolio-store` key, so changes (staged holdings, new portfolios, tags) survive a refresh.
