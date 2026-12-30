const features = [
  {
    title: "Frame-level jamming",
    body: "Not a deauth flood — reactive jamming, carrier-sense manipulation and FCS corruption through a modified Atheros driver ported to kernel 7.0. Jam one AP's beacons while the rest of the channel keeps working.",
    tag: "Wi-Fi",
  },
  {
    title: "SSID overflow",
    body: "Beacons whose SSID exceeds the 32-byte limit, carrying injection payloads in the same bytes. Frames built by hand so the length byte is independent of the content.",
    tag: "Wi-Fi",
  },
  {
    title: "Router Advertisement poisoning",
    body: "mitm6 does DHCPv6 and skips RAs. This does RA/SLAAC: one forged packet reconfigures every host's default route and resolver.",
    tag: "Network",
  },
  {
    title: "Client isolation bypass",
    body: "Gateway bouncing, port stealing, broadcast reflection, plus an inter-NIC relay to hold the bypass open. From the AirSnitch research (NDSS'26).",
    tag: "Wi-Fi",
  },
  {
    title: "Router recovery & console",
    body: "Recovery-mode TFTP, UART/U-Boot guidance, offline flash image parsing. Unusual to find in a wireless tool — the router-side work is first-class here.",
    tag: "Router",
  },
  {
    title: "Multi-node capture",
    body: "Drive a fleet of remote nodes — Pi, VM, laptop — and correlate what they see. Submit crack jobs, stream captures, manage honeypot mode from one panel.",
    tag: "Automation",
  },
  {
    title: "Full-spectrum coverage",
    body: "Zigbee, Thread, sub-GHz, LoRa, NFC/RFID, drone Remote ID, BLE mesh and tracker hunting. One toolkit across every layer you're likely to meet.",
    tag: "RF",
  },
  {
    title: "Honest failure reporting",
    body: "Every module has a --selftest. Hardware-gated modules name the hardware they're missing instead of returning an empty result. OK while untouched is treated as a bug.",
    tag: "Core",
  },
];

const tagColors: Record<string, string> = {
  "Wi-Fi": "text-wifi border-wifi/30 bg-wifi/10",
  Network: "text-network border-network/30 bg-network/10",
  Router: "text-automation border-automation/30 bg-automation/10",
  Automation: "text-automation border-automation/30 bg-automation/10",
  RF: "text-physical border-physical/30 bg-physical/10",
  Core: "text-signal-400 border-signal-500/30 bg-signal-500/10",
};

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-400">Why it exists</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Wide on purpose. Honest on purpose.
        </h2>
        <p className="mt-4 leading-relaxed text-ink-300">
          Most wireless tooling is deep in one lane: aircrack-ng is Wi-Fi, bettercap is MITM, BlueZ
          is Bluetooth. An assessment means five tools and five config formats. wifisting wraps the
          specialist tools instead of replacing them — and keeps them visible underneath.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <article
            key={f.title}
            className="group rounded-xl border border-ink-700 bg-ink-850 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ink-600 hover:bg-ink-800"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span
              className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tagColors[f.tag] ?? tagColors.Core}`}
            >
              {f.tag}
            </span>
            <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
