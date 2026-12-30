const accentClasses: Record<string, { dot: string; text: string; border: string; chip: string; chipActive: string }> = {
  wifi: {
    dot: "bg-wifi",
    text: "text-wifi",
    border: "border-wifi/60",
    chip: "bg-wifi/10",
    chipActive: "border-wifi/60 bg-wifi/10 text-wifi",
  },
  bluetooth: {
    dot: "bg-bluetooth",
    text: "text-bluetooth",
    border: "border-bluetooth/60",
    chip: "bg-bluetooth/10",
    chipActive: "border-bluetooth/60 bg-bluetooth/10 text-bluetooth",
  },
  network: {
    dot: "bg-network",
    text: "text-network",
    border: "border-network/60",
    chip: "bg-network/10",
    chipActive: "border-network/60 bg-network/10 text-network",
  },
  physical: {
    dot: "bg-physical",
    text: "text-physical",
    border: "border-physical/60",
    chip: "bg-physical/10",
    chipActive: "border-physical/60 bg-physical/10 text-physical",
  },
  scanners: {
    dot: "bg-scanners",
    text: "text-scanners",
    border: "border-scanners/60",
    chip: "bg-scanners/10",
    chipActive: "border-scanners/60 bg-scanners/10 text-scanners",
  },
  analysis: {
    dot: "bg-analysis",
    text: "text-analysis",
    border: "border-analysis/60",
    chip: "bg-analysis/10",
    chipActive: "border-analysis/60 bg-analysis/10 text-analysis",
  },
  automation: {
    dot: "bg-automation",
    text: "text-automation",
    border: "border-automation/60",
    chip: "bg-automation/10",
    chipActive: "border-automation/60 bg-automation/10 text-automation",
  },
  system: {
    dot: "bg-system",
    text: "text-system",
    border: "border-system/60",
    chip: "bg-system/10",
    chipActive: "border-system/60 bg-system/10 text-system",
  },
  wireless: {
    dot: "bg-wireless",
    text: "text-wireless",
    border: "border-wireless/60",
    chip: "bg-wireless/10",
    chipActive: "border-wireless/60 bg-wireless/10 text-wireless",
  },
  other: {
    dot: "bg-other",
    text: "text-other",
    border: "border-other/60",
    chip: "bg-other/10",
    chipActive: "border-other/60 bg-other/10 text-other",
  },
  signal: {
    dot: "bg-signal-400",
    text: "text-signal-400",
    border: "border-signal-500/60",
    chip: "bg-signal-500/10",
    chipActive: "border-signal-500/60 bg-signal-500/10 text-signal-400",
  },
};

export function accent(name: string) {
  return accentClasses[name] ?? accentClasses.other;
}

export const dotClass = (name: string) => accent(name).dot;
export const textClass = (name: string) => accent(name).text;
export const chipActiveClass = (name: string) => accent(name).chipActive;
