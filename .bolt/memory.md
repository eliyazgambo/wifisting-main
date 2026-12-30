# Project memory

## Product intent & audience

- Origin: user uploaded a zip of **wifisting**, a native Linux GTK4 (C + shell scripts) wireless security-testing app requiring root and real Wi‑Fi/Bluetooth hardware. It cannot run or deploy here (web-only platform).
- Current direction: a **web companion site** (vite-react) presenting the project — Home, Modules, Hardware pages. Audience is technical/developer-oriented (security-testing tool users).

## Brand personality & voice

- Not explicitly defined; treat as technical, direct, utility-focused. Copy leans instructional ("Run it on Linux", "Get started", "Browse the modules").

## Visual design & UX direction

- Multi-page layout with header tab navigation (Home / Modules / Hardware) and a footer with navigational links; mobile menu mirrors the same navigation.
- Pattern to keep: real page/route switching with a persistent active-tab highlight — avoid anchor scroll-to-section links, which failed in preview (including dead footer anchors).
- All CTAs must route to actual pages: Linux/hardware CTAs → Hardware page; module browsing CTAs → Modules page.
- A module browser exists on the Modules page presenting the shell modules.

## Decisions, constraints & rationale

- Original native app is non-deployable here: no `package.json` and no GTK4/VTE/C toolchain; platform compiles/serves web apps only. This drove the pivot to a web companion.
- Converted the site from single-page anchor links to a working multi-page app because tabs/links were unreliable in preview; build passes cleanly.

## Open questions & assumptions

- Original GTK4 source assumed intact in the project directory from the zip extraction; unconfirmed if user still wants it published to GitHub.
- Whether the user wants deeper web functionality (e.g., web UI wrapping the shell modules) vs. a docs/showcase site remains open.
- No `.bolt/prompt` exists; no explicit global user instructions recorded.