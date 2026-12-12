# RustSMF samples

Start here for RustSMF examples and editable sample sources.

| Sample | Open in RustSMF | Editable source and instructions |
| --- | --- | --- |
| Sable | [sable.glb](black-cat/sable.glb) | [Blender master, retarget profile and rebuild guide](black-cat/README.md) |
| Signal Robot | [rustsmf-demo.glb](rustsmf-demo.glb) | [Preview demo generator](../source/frontend/scripts/generate-preview-demo.ts) |

Test fixtures are indexed in [fixture provenance](../source/frontend/tests/fixtures/PROVENANCE.md).
Keep personal `.rsproj` files in your own project folder. See the
[evidence and cleanup guide](../docs/dev/README.md#samples-evidence-and-cleanup)
before removing generated files.

## Sable black cat

[Sable](black-cat/README.md) has Idle, Walk and Run. One GLB includes
the model, texture and clips.

## Signal Robot

`rustsmf-demo.glb` is a small, self-contained RustSMF sample generated from project-owned geometry and animation code. Copyright 2026 Shoozes; MIT licensed under the root LICENSE.

- Five bones: Base, Shoulder, Elbow, Wrist and Head.
- Two two-second clips: Wave and Turn.
- 2,400 indexed vertices across ten skinned parts, plus three named materials: Ceramic, Graphite and Brass.
- No textures, third-party models or external resource files.

Open the GLB. Choose **Animate → Tools**, select **Wave**, then **Play**.
The Windows preview includes this sample under `examples`.

<details>
<summary>Regenerate the sample</summary>

From the repository root:

```powershell
npm.cmd --prefix source/frontend run demo:generate
```

The generator uses the pinned Three.js exporter.

</details>

<!-- AI-edited: 2026-12-11T21:46:21-05:00 | agent=Codex/root | task=docs | change=point cleanup guidance to its current owner -->
