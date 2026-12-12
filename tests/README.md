# RustSMF checks

Run `pwsh -NoProfile -File ./run.ps1 -Task verify` from the repository root.
The [frontend matrix](../source/frontend/tests/README.md) covers editor
workflows. Script tests stay next to their owners in `scripts/` and Rust
tests stay with their crates.

Adopted maintainer checkouts also have local controller tests in
`tests/foundation/`. The [verification guide](../docs/PROOF.md) separates
foundation evidence from application acceptance.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
