import type { WifistingModule } from "./data/modules";
import { dotClass, textClass } from "./accent";

export function ModuleCard({ mod }: { mod: WifistingModule }) {
  return (
    <article className="group relative rounded-xl border border-ink-700 bg-ink-850 p-5 transition-all duration-200 hover:border-ink-600 hover:bg-ink-800">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 shrink-0 rounded-full ${dotClass(mod.accent)}`} />
            <h3 className="truncate font-semibold text-ink-200">{mod.name}</h3>
          </div>
          <code className="mt-1 block font-mono text-xs text-ink-400">{mod.id}</code>
        </div>
        {mod.selftest && (
          <span className="shrink-0 rounded-md border border-signal-600/40 bg-signal-900/40 px-1.5 py-0.5 font-mono text-[10px] font-medium text-signal-400">
            selftest
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-300">{mod.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className={`font-mono text-[11px] uppercase tracking-wider ${textClass(mod.accent)}`}>
          {mod.categoryLabel}
        </span>
        <span className="font-mono text-[11px] text-ink-400">
          {mod.verbs.length > 0 ? `${mod.verbs.length} verbs` : "menu-driven"}
        </span>
      </div>
    </article>
  );
}
