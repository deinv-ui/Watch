import { Suspense } from "react";
import { PortfolioView } from "@/components/portfolio/portfolio-view";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <PortfolioView />
    </Suspense>
  );
}
