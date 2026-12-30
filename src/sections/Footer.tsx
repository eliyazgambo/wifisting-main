import { LogoMark } from "./Header";
import type { Page } from "../App";

export function Footer({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5">
              <LogoMark />
              <span className="font-mono text-lg font-semibold text-white">wifisting</span>
            </button>
            <p className="mt-3 text-sm leading-relaxed text-ink-300">
              A GTK4 wireless security toolkit for Linux. Early development — tested thoroughly on
              one machine with one adapter, and honest about it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-400">Sections</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><button onClick={() => onNavigate("home")} className="text-ink-300 transition-colors hover:text-signal-400">Home</button></li>
                <li><button onClick={() => onNavigate("modules")} className="text-ink-300 transition-colors hover:text-signal-400">Modules</button></li>
                <li><button onClick={() => onNavigate("hardware")} className="text-ink-300 transition-colors hover:text-signal-400">Hardware</button></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-400">Built on</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-300">
                <li>aircrack-ng</li>
                <li>mdk4 · hcxdumptool</li>
                <li>Responder · mitm6</li>
                <li>modwifi · scapy</li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-400">Status</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-300">
                <li>v1.2.0</li>
                <li>Early development</li>
                <li>Wi-Fi stack: tested</li>
                <li>Bluetooth / SDR: untested</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-ink-400">
            For authorized security testing only. Use on networks you own or have permission to test.
          </p>
          <p className="font-mono text-xs text-ink-400">GPL — see LICENSE</p>
        </div>
      </div>
    </footer>
  );
}
