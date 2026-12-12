# RustSMF product scope

Artists can import a model, inspect the rig, edit bone influences, animate
and export the result on the web or in the Windows desktop editor. Save
Project retains editable state in a local `.rsproj` file. Export writes
a model for another application.

The [user guide](user/README.md) describes supported actions and formats.
The [frontend evidence matrix](../source/frontend/tests/README.md#supported-feature-evidence-matrix)
maps them to checks. Keep format-specific limitations visible.

The React and Three.js editor lives in `source/frontend`. Tauri owns native
desktop and file integration in `source/src-tauri`. Shared Rust code and
workspace commands live under `source`. Use [developer guidance](dev/README.md)
for the relevant implementation and verification path.

The local Gknome adoption covers development tools. It leaves the product
version, release criteria and existing work priorities with RustSMF.

---
AI-edited: 2026-12-11 | agent=Codex/root | task=gknome-adoption | change=connect foundation guidance to RustSMF
