import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const tsv = readFileSync("wifisting-main/module_index.tsv", "utf8").trim().split("\n");
const lines = tsv.slice(1); // drop header row

const descriptions = {
  "00_deps": "Inspect installed tools and install missing packages",
  "01_iface": "Discover wireless interfaces and control monitor mode",
  "02_recon": "Live scan, target selection, CSV parsing",
  "03_attack": "Deauth, WPA/WPA2 handshake capture and PMKID",
  "04_eviltwin": "Rogue AP with captive portal and credential capture",
  "05_bt_recon": "Bluetooth device enumeration and fingerprinting",
  "06_bt_attack": "BLE spoofing and Bluetooth attack primitives",
  "07_arp": "ARP spoofing and MITM capture",
  "08_pmkid_offline": "Offline PMKID extraction and hashcat conversion",
  "09_wardrive": "GPS-tagged scanning for coverage mapping",
  "10_rogue_dhcp": "Malicious DHCP server for interception",
  "11_krack_kr00k": "KRACK and Kr00k key reinstallation",
  "12_hid_injection": "Bluetooth HID keystroke injection",
  "13_802.1x_relay": "RADIUS relay for 802.1X",
  "14_wifi_ids": "Passive monitoring and wireless intrusion detection",
  "15_wifi_cve_scan": "Probe networks for known Wi-Fi CVE exposure",
  "16_bt_cve_scan": "Probe Bluetooth devices for known CVE exposure",
  "17_wps_attack": "Pixie Dust and WPS PIN",
  "18_capture_analysis": "pcap browsing, hash extraction, hashcat driving",
  "19_wordlist_manager": "Download, compose and manage wordlists and rules",
  "20_karma": "Answer every probe request to ensnare clients",
  "21_beacon_flood": "Beacon and auth floods, WIDS confusion, Michael countermeasures",
  "22_wifi_direct": "P2P devices, services and group owner negotiation",
  "23_captive_portal_builder": "Render captive portal HTML from templates",
  "24_bt_mesh": "BLE Mesh sniffing and attacks",
  "25_rf_spectrum": "SDR spectrum sweeps, IQ capture, channel occupancy",
  "26_zigbee": "Zigbee sniffing and attacks (CC2531 / nRF52840)",
  "27_firmware_iot": "Firmware extraction, credential harvesting, CVE scan",
  "27b_fw_update_audit": "Firmware update audit",
  "28_live_traffic": "Live traffic view",
  "29_killchain": "Chain multi-step attacks into reusable runs",
  "30_fingerprint": "Client identification, random MAC detection, correlation",
  "31_remote_node": "Manage a fleet of remote nodes (Pi / VM / PC)",
  "32_resolver_poison": "LLMNR/NBT-NS/mDNS poisoning, NTLM relay, mitm6, Router Advertisement",
  "34_pmf_bypass": "802.11w management frame protection posture per AP",
  "35_wifi6_attacks": "HE elements, BSS colour collisions, TWT, spatial reuse",
  "36_ble_tracker_hunt": "AirTag/SmartTag/Tile detection and following detection",
  "37_bt_classic_ssp": "Secure Simple Pairing models and HCI log reconstruction",
  "38_ble_adv_forge": "iBeacon, Eddystone and Fast Pair payload building",
  "39_ble_fuzz": "Malformed BLE payload corpus generation",
  "40_wifi_csi": "Channel state information parsing and motion analysis",
  "41_wifi_geolocate": "Position estimate from BSSID and RSSI",
  "42_subghz": "Sub-GHz OOK pulse train decoding and band reference",
  "43_nfc_rfid": "NDEF codec and MIFARE tag structure analysis",
  "44_lora_loraWAN": "LoRa and LoRaWAN",
  "45_drone_remote_id": "ASTM F3411 Remote ID decode and build",
  "46_public_wifi_audit": "Grade APs for open, WEP, downgrade and evil-twin risk",
  "47_wpa3_attack": "Transition downgrade, Dragonblood, SAE capture and dictionary",
  "48_wep_attack": "Fake auth, ARP replay, ChopChop, fragmentation, key recovery",
  "49_usb_mitm": "USB Ethernet MITM over RNDIS",
  "50_router_lan": "TR-064, HNAP, UPnP/SSDP, SNMP, DNS rebinding, CSRF",
  "51_router_web": "Diagnostic-page injection, rom-0 disclosure, default credentials",
  "52_router_console": "Recovery-mode TFTP, UART/U-Boot guidance, offline flash parsing",
  "53_jamming": "Frame-level jamming via the modwifi driver",
  "54_client_isolation": "Gateway bounce, port stealing, broadcast reflection, inter-NIC relay",
  "55_ssid_overflow": "Oversized SSID past the 32-byte limit, with injection in the same bytes",
  "57_thread": "Thread mesh analysis and border router discovery",
  "58_proximity": "Proximity awareness",
  "59_wmbus": "Wireless M-Bus meter analysis",
};

const categoryMeta = {
  WI: { label: "Wi-Fi", accent: "wifi" },
  BLUETOOTH: { label: "Bluetooth", accent: "bluetooth" },
  NETWORK: { label: "Network & MITM", accent: "network" },
  PHYSICAL: { label: "Physical & RF", accent: "physical" },
  SCANNERS: { label: "Scanners", accent: "scanners" },
  ANALYSIS: { label: "Analysis", accent: "analysis" },
  SYSTEM: { label: "System", accent: "system" },
  AUTOMATION: { label: "Automation", accent: "automation" },
  WIRELESS: { label: "Wireless", accent: "wireless" },
  UNCATEGORISED: { label: "Other", accent: "other" },
};

const modules = lines.map((line) => {
  const cols = line.split("\t");
  const verbsRaw = cols[3] ?? "";
  const verbs = verbsRaw.includes("(no usage text)")
    ? []
    : verbsRaw.trim().split(/\s+/).filter(Boolean);
  const category = (cols[2] ?? "UNCATEGORISED").trim();
  const meta = categoryMeta[category] ?? categoryMeta.UNCATEGORISED;
  const id = cols[0].trim();
  return {
    id,
    name: id === "28_live_traffic" ? "Live Traffic" : (cols[1] ?? id).trim(),
    description: descriptions[id] ?? "",
    category,
    categoryLabel: meta.label,
    accent: meta.accent,
    verbs,
    selftest: cols[4]?.trim() === "1",
    hasInfo: cols[5]?.trim() === "1",
  };
});

const counts = {};
for (const m of modules) counts[m.category] = (counts[m.category] ?? 0) + 1;

mkdirSync("src/data", { recursive: true });
writeFileSync(
  "src/data/modules.ts",
  `export interface WifistingModule {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryLabel: string;
  accent: string;
  verbs: string[];
  selftest: boolean;
  hasInfo: boolean;
}

export const categoryCounts: Record<string, number> = ${JSON.stringify(counts, null, 2)};

export const modules: WifistingModule[] = ${JSON.stringify(modules, null, 2)};
`,
);

console.log(`Generated ${modules.length} modules across ${Object.keys(counts).length} categories`);
