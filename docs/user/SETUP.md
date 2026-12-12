# Getting started

For the Web Edition or the Windows preview, start with the
[quickstart](../../README.md#try-it) and [user guide](README.md).

For source builds, follow the prerequisites in [the README](../../README.md)
and [contributing guide](../../CONTRIBUTING.md). Run these commands from the
repository root in PowerShell 7.

```powershell
pwsh -NoProfile -File ./run.ps1 -Task setup
pwsh -NoProfile -File ./run.ps1 -Task dev
```

Use `-Task tauri-dev` for desktop development. Local Gknome maintenance
tools are optional.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
