const stats = [
  { value: "57", label: "shell modules" },
  { value: "10", label: "protocol domains" },
  { value: "100%", label: "with --selftest" },
  { value: "~15k", label: "lines of C in the GUI" },
];

export function StatsStrip() {
  return (
    <section className="border-y border-ink-800 bg-ink-900/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-ink-800 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-8 text-center lg:py-10">
            <p className="font-mono text-3xl font-semibold text-signal-400 sm:text-4xl">{s.value}</p>
            <p className="mt-1.5 text-sm text-ink-300">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
