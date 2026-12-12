# RustSMF source distribution

The public application uses `run.ps1` or `run.bat`. Follow the
[setup guide](SETUP.md) to run it from source. Product builds and tests
must work without the private maintainer installation.

The local Gknome installation adds `run.cmd`, controller and context tools
under `.tools/`, local `.agents/` guidance, the adapters under `scripts/`,
and regression tests in `tests/foundation/`. The marked block in
`.gitignore` keeps these paths private. Keep generated state, local
credentials, adoption plans and reconciliation backups out of source.

Maintainers can check the staged source boundary from the repository root.

```powershell
pwsh -NoProfile -File ./.tools/source-distribution.ps1 -Mode Check -AsJson
```

RustSMF has no standalone Gknome tooling opt-ins. Keep product commands
in the public source tree. For synchronization, use the
[maintainer workflow](../dev/GIT_PUBLISH.md) with the existing remote and
reviewed scope. Gknome's generic publication options do not apply here.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
