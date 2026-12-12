# Verification

Run application checks from the repository root in PowerShell 7.

- `pwsh -NoProfile -File ./run.ps1 -Task context` checks project integrity and the public Summary Bank.
- `pwsh -NoProfile -File ./run.ps1 -Task verify` adds the application build, lint, types, unit tests, process and Git safeguards, and Rust checks.
- [The frontend matrix](../source/frontend/tests/README.md) and [Windows acceptance](dev/STANDALONE_ACCEPTANCE.md) define separate product checks.

Maintainers with Gknome can run `run.cmd doctor`, `run.cmd context-audit`
and `run.cmd verify`. The last dispatches the public verification task.
The foundation regression in `tests/foundation/Test-Template.ps1` includes
a Windows permission test. Use a fresh disposable fixture and explicit
approval for its exact paths. Keep approval bound to that run.

Keep generated results in their owning ignored output locations. Use the
shared proof-storage standard for compact receipts. Include the checkout,
command, result and scope of any limitation. Keep release decisions separate
from local maintenance proof.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
