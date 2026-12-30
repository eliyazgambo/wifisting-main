import { useState } from "react";
import type { Page } from "../App";

export function Header({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  const [open, setOpen] = useState(false);

  const links: { id: Page; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "modules", label: "Modules" },
    { id: "hardware", label: "Hardware" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800 bg-ink-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-mono text-lg font-semibold tracking-tight text-white">
            wifisting
          </span>
          <span className="hidden rounded border border-ink-600 px-1.5 py-0.5 font-mono text-[10px] text-ink-400 sm:inline">
            v1.2.0
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                page === l.id
                  ? "bg-ink-800 text-signal-400"
                  : "text-ink-300 hover:bg-ink-850 hover:text-ink-200"
              }`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => onNavigate("hardware")}
            className="ml-3 rounded-lg bg-signal-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-signal-400"
          >
            Get started
          </button>
        </nav>

        <button
          className="rounded-md p-2 text-ink-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink-800 bg-ink-950 px-4 py-3 md:hidden">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                onNavigate(l.id);
                setOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                page === l.id
                  ? "bg-ink-850 text-signal-400"
                  : "text-ink-300 hover:bg-ink-850 hover:text-signal-400"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

export function LogoMark() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-signal-500/15 ring-1 ring-signal-500/40">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-signal-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
        <path d="M2 8.5C4.5 6 8 4.5 12 4.5s7.5 1.5 10 4" />
        <path d="M5 12c2-2 4.3-3 7-3s5 1 7 3" />
        <path d="M8.5 15.5c1-1 2.2-1.5 3.5-1.5s2.5.5 3.5 1.5" />
        <circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}
