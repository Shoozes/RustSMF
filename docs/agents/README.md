# Working on RustSMF

Start with [AGENTS.md](../../AGENTS.md) and [developer guidance](../dev/README.md).
Use `node scripts/generate-context.mjs --group <group> --out -` for a product
route. Validate the public bank with `pwsh -NoProfile -File ./run.ps1 -Task context`.

On an adopted maintainer checkout, `run.cmd doctor` checks the local
foundation. `run.cmd context-audit` covers its private routes.
`run.cmd rustsmf-context-check` checks the public bank.
[Verification](../PROOF.md) and [publication](../dev/GIT_PUBLISH.md)
are separate steps.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
