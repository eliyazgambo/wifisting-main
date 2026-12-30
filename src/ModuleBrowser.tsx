import { ModuleCard } from "./ModuleCard";
import type { WifistingModule } from "./data/modules";
import { dotClass, chipActiveClass } from "./accent";

interface Props {
  grouped: Map<string, WifistingModule[]>;
  query: string;
  onQuery: (q: string) => void;
  category: string;
  onCategory: (c: string) => void;
  categoryOrder: string[];
  categoryCounts: Record<string, number>;
  totalCount: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  "WI-FI": "Wi-Fi",
  BLUETOOTH: "Bluetooth",
  NETWORK: "Network & MITM",
  PHYSICAL: "Physical & RF",
  SCANNERS: "Scanners",
  ANALYSIS: "Analysis",
  AUTOMATION: "Automation",
  SYSTEM: "System",
  WIRELESS: "Wireless",
  UNCATEGORISED: "Other",
};

const ACCENTS: Record<string, string> = {
  "WI-FI": "wifi",
  BLUETOOTH: "bluetooth",
  NETWORK: "network",
  PHYSICAL: "physical",
  SCANNERS: "scanners",
  ANALYSIS: "analysis",
  AUTOMATION: "automation",
  SYSTEM: "system",
  WIRELESS: "wireless",
  UNCATEGORISED: "other",
};

export default function ModuleBrowser({
  grouped,
  query,
  onQuery,
  category,
  onCategory,
  categoryOrder,
  categoryCounts,
  totalCount,
}: Props) {
  const shown = [...grouped.values()].reduce((n, rows) => n + rows.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-400">Modules</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            57 shells, one view
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-300">
            Every module is a standalone script you can run without the GUI. Browse them by
            category or search by name and command-line verb.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search modules or verbs — try pmkid, deauth, zigbee"
              className="w-full rounded-lg border border-ink-700 bg-ink-850 py-2.5 pl-10 pr-4 text-sm text-ink-200 placeholder-ink-400 outline-none transition-colors focus:border-signal-500 focus:ring-1 focus:ring-signal-500"
            />
          </div>
          <p className="font-mono text-xs text-ink-400">
            {shown} / {totalCount} modules
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterChip label="All" count={totalCount} active={category === "ALL"} onClick={() => onCategory("ALL")} accentName="signal" />
          {categoryOrder.map((cat) => (
            <FilterChip
              key={cat}
              label={CATEGORY_LABELS[cat] ?? cat}
              count={categoryCounts[cat] ?? 0}
              active={category === cat}
              onClick={() => onCategory(cat)}
              accentName={ACCENTS[cat] ?? "other"}
            />
          ))}
        </div>
      </div>

      {shown === 0 ? (
        <div className="rounded-xl border border-dashed border-ink-600 bg-ink-900 p-12 text-center">
          <p className="text-ink-300">No modules match that search.</p>
          <button
            onClick={() => {
              onQuery("");
              onCategory("ALL");
            }}
            className="mt-4 rounded-lg border border-ink-600 px-4 py-2 font-mono text-xs text-ink-200 transition-colors hover:border-signal-500 hover:text-signal-400"
          >
            clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {[...grouped.entries()].map(([cat, rows]) => (
            <div key={cat}>
              <div className="mb-4 flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${dotClass(ACCENTS[cat] ?? "other")}`} />
                <h3 className="text-lg font-semibold text-white">{CATEGORY_LABELS[cat] ?? cat}</h3>
                <span className="font-mono text-xs text-ink-400">{rows.length}</span>
                <div className="h-px flex-1 bg-ink-700" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rows.map((mod) => (
                  <ModuleCard key={mod.id} mod={mod} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  count,
  active,
  onClick,
  accentName,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  accentName: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-150 ${
        active
          ? chipActiveClass(accentName)
          : "border-ink-700 bg-ink-850 text-ink-300 hover:border-ink-600 hover:text-ink-200"
      }`}
    >
      {active && <span className={`h-1.5 w-1.5 rounded-full ${dotClass(accentName)}`} />}
      {label}
      <span className={active ? "opacity-70" : "text-ink-400"}>{count}</span>
    </button>
  );
}
