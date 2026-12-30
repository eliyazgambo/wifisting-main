# Project memory

## Product intent & audience

- User uploaded a zip containing **wifisting**: a native Linux desktop app (GTK4 GUI in C + shell scripts) for wireless security testing; requires root and real Wi‑Fi/Bluetooth hardware.
- User attempted deployment on this platform, which only builds/publishes browser-based web apps.

## Brand personality & voice

- Not yet established; app itself appears to be a technical/security-testing tool (developer-oriented audience).

## Visual design & UX direction

- GTK4 desktop GUI with VTE terminal component (from extracted project structure); not directly portable to web without redesign.
- No web UI exists yet; any web version would be a companion (docs, module browser, screenshots) or a wrapper around the shell modules.

## Decisions, constraints & rationale

- Deployment error root cause: no `package.json` — not a missing file, but a project-type mismatch (native C/GTK4 app vs. web app).
- Concluded the deployment cannot succeed here; communicated options (GitHub for the code, or build a web-based companion).
- Platform constraint: environment can only compile/serve web apps; no GTK4/VTE/C toolchain for native builds.

## Open questions & assumptions

- Does the user want a web-based version (docs site or web UI around the shell modules)?
- Assumption: the zip extraction is complete and code is intact in the project directory.
- Unconfirmed whether user will publish to GitHub or pursue a web variant.