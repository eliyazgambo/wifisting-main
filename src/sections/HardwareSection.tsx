const tiers = [
  {
    name: "Injection-capable Wi-Fi",
    badge: "Essential",
    tone: "essential",
    body: "Atheros AR9271 is what wifisting was built and tested against: TP-Link WN722N v1, Alfa AWUS036NHA, Technoethical N150. Intel adapters (iwlwifi) will not inject — the app detects them and refuses rather than failing quietly.",
  },
  {
    name: "Second Wi-Fi adapter",
    badge: "Client isolation",
    tone: "default",
    body: "Client isolation testing needs two interfaces associated at once — one victim, one attacker. Any managed-capable card works as the second; it doesn't need to inject.",
  },
  {
    name: "Bluetooth adapter",
    badge: "8 modules",
    tone: "default",
    body: "Classic and BLE recon, SSP, advertising forgery, fuzzing, mesh, tracker hunting, HID injection. A recent adapter is preferable; some older CSR dongles won't pass BLE advertising through.",
  },
  {
    name: "802.15.4 radio",
    badge: "Zigbee + Thread",
    tone: "default",
    body: "CC2531, CC2652 or nRF52840 dongle flashed with sniffing firmware. One radio covers both — Zigbee and Thread share the same physical layer. This is also the road to Matter.",
  },
  {
    name: "SDR",
    badge: "RF spectrum",
    tone: "default",
    body: "An RTL-SDR is the cheap entry point and covers sub-GHz receive. A HackRF adds 2.4 GHz and transmit — required for anything beyond passive listening, including replay attacks.",
  },
  {
    name: "Peripherals",
    badge: "NFC · UART · GPS",
    tone: "default",
    body: "PN532 or ACR122U for NDEF and MIFARE (Proxmark3 for deeper card work). CP2102 / CH340 / FTDI for a U-Boot prompt on a router's serial header. Any gpsd-supported receiver for wardriving.",
  },
];

const toneClasses: Record<string, string> = {
  essential: "text-signal-400 border-signal-500/40 bg-signal-500/10",
  default: "text-ink-300 border-ink-600 bg-ink-800",
};

export function HardwareSection() {
  return (
    <section id="hardware" className="scroll-mt-20 border-t border-ink-800 bg-ink-900/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-400">Hardware</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You need an adapter that can inject.
          </h2>
          <p className="mt-4 leading-relaxed text-ink-300">
            None of this is needed to build or launch the app — but most of it won't do anything
            without the right radio. Monitor mode alone isn't enough.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className="rounded-xl border border-ink-700 bg-ink-850 p-6 transition-colors hover:border-ink-600"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">{t.name}</h3>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${toneClasses[t.tone]}`}
                >
                  {t.badge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">{t.body}</p>
            </article>
          ))}
        </div>

        <div id="run" className="mt-16 scroll-mt-24 overflow-hidden rounded-2xl border border-ink-700 bg-ink-850">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-white">Run it</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                Linux only (Arch-family and Ubuntu derivatives). Windows is not supported natively —
                it doesn't expose raw 802.11 frames to userspace — but WSL2 with a passed-through USB
                adapter works, with the GUI through WSLg.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-300">
                <li className="flex gap-2.5">
                  <Check /> GTK4 (4.14+), meson, ninja, a C compiler, python3 with scapy
                </li>
                <li className="flex gap-2.5">
                  <Check /> Root actions prompt per action via pkexec — not once at startup
                </li>
                <li className="flex gap-2.5">
                  <Check /> CLI and GUI share state: select a target in one, the other sees it
                </li>
              </ul>
            </div>
            <div className="border-t border-ink-700 bg-ink-950 p-6 font-mono text-xs leading-relaxed lg:border-l lg:border-t-0 sm:p-8">
              <p className="text-ink-400"># build the GUI</p>
              <p className="text-ink-200">
                <span className="text-signal-400">$</span> cd native
              </p>
              <p className="text-ink-200">
                <span className="text-signal-400">$</span> meson setup builddir &amp;&amp; meson compile -C builddir
              </p>
              <p className="mt-4 text-ink-400"># launch</p>
              <p className="text-ink-200">
                <span className="text-signal-400">$</span> sudo bash wifisting.sh
              </p>
              <p className="mt-4 text-ink-400"># every module runs standalone</p>
              <p className="text-ink-200">
                <span className="text-signal-400">$</span> ./modules/02_recon.sh --help
              </p>
              <p className="text-ink-200">
                <span className="text-signal-400">$</span> ./modules/02_recon.sh --selftest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0 text-signal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
