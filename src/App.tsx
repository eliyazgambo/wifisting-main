import { useMemo, useState } from "react";
import { modules, categoryCounts } from "./data/modules";
import { Header, Hero, StatsStrip, FeatureGrid, HardwareSection, Footer } from "./sections";
import ModuleBrowser from "./ModuleBrowser";

export type Page = "home" | "modules" | "hardware";

const CATEGORY_ORDER = ["WI-FI", "BLUETOOTH", "NETWORK", "PHYSICAL", "SCANNERS", "ANALYSIS", "AUTOMATION", "SYSTEM", "WIRELESS", "UNCATEGORISED"];

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules.filter((m) => {
      if (category !== "ALL" && m.category !== category) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.verbs.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const cat of CATEGORY_ORDER) {
      const rows = filtered.filter((m) => m.category === cat);
      if (rows.length > 0) map.set(cat, rows);
    }
    return map;
  }, [filtered]);

  const go = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return (
    <div className="min-h-screen bg-ink-950">
      <Header page={page} onNavigate={go} />
      {page === "home" && (
        <main>
          <Hero moduleCount={modules.length} onNavigate={go} />
          <StatsStrip />
          <FeatureGrid />
        </main>
      )}
      {page === "modules" && (
        <main>
          <ModuleBrowser
            grouped={grouped}
            query={query}
            onQuery={setQuery}
            category={category}
            onCategory={setCategory}
            categoryOrder={CATEGORY_ORDER}
            categoryCounts={categoryCounts}
            totalCount={modules.length}
          />
        </main>
      )}
      {page === "hardware" && (
        <main>
          <HardwareSection />
        </main>
      )}
      <Footer onNavigate={go} />
    </div>
  );
}
