# Reviewing RustSMF

Start from the [product scope](PROJECT_SPEC.md) and the relevant entry in
[application state](dev/APP_STATE.md). Trace the affected command from the
[developer guide](dev/README.md) to the implementation and its tests.

Check the affected import, edit, save and export boundaries against the
[feature evidence matrix](../source/frontend/tests/README.md#supported-feature-evidence-matrix).
For Windows claims, use [standalone acceptance](dev/STANDALONE_ACCEPTANCE.md).
Record open issues in the [backlog](dev/TODO.md). Foundation status tracks
the tooling separately from product release decisions.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
