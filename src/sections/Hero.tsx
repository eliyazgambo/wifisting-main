export function Hero({ moduleCount, onNavigate }: { moduleCount: number; onNavigate: (p: "home" | "modules" | "hardware") => void }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal-500/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        <div className="fade-up max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-ink-700 bg-ink-900/80 px-4 py-1.5">
            <span className="pulse-dot h-2 w-2 rounded-full bg-signal-400" />
            <span className="font-mono text-xs text-ink-300">
              Linux · GTK4 · {moduleCount} modules · open source
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            The wireless security toolkit that tells you{" "}
            <span className="bg-gradient-to-r from-signal-400 to-signal-600 bg-clip-text text-transparent">
              when it failed
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">
            Wi-Fi, Bluetooth, RF, router-side and network MITM work behind one interface — 57
            standalone shell modules you can run with or without the GUI. Most tools tell you they
            worked. This one is built to tell you when they didn't.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate("hardware")}
              className="rounded-lg bg-signal-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-signal-900/50 transition-all hover:bg-signal-400 hover:shadow-signal-900"
            >
              Run it on Linux
            </button>
            <button
              onClick={() => onNavigate("modules")}
              className="rounded-lg border border-ink-600 bg-ink-850/60 px-6 py-3 text-sm font-semibold text-ink-200 transition-colors hover:border-signal-500/60 hover:text-signal-400"
            >
              Browse the modules
            </button>
          </div>

          <div className="mt-10 max-w-xl rounded-xl border border-ink-700 bg-ink-900/80 p-1 font-mono text-xs shadow-2xl">
            <div className="flex items-center gap-1.5 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="ml-2 text-ink-400">terminal</span>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-ink-950 px-4 py-3 leading-relaxed">
              <code>
                <span className="text-signal-400">$</span>{" "}
                <span className="text-ink-200">sudo bash wifisting.sh</span>
                {"\n"}
                <span className="text-ink-400">[&gt;]</span>{" "}
                <span className="text-ink-300">57 modules · pick a lane</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
