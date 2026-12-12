# RustSMF source

- [The workspace manifest](package.json) owns shared build and verification commands.
- [The frontend](frontend/package.json) contains the React and Three.js editor and browser tests.
- [The Tauri application](src-tauri/Cargo.toml) provides desktop integration and native file commands.

Start in the repository root with `pwsh -NoProfile -File ./run.ps1 -Task help`.
See [developer docs](../docs/dev/README.md) for the source map and checks.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
