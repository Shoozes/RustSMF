# RustSMF User Guide

Edit models, rigs, animation and skin weights in RustSMF. Your files stay local.

## Start in your browser

1. [Open RustSMF Web Edition](https://shoozes.github.io/RustSMF/) or [open Classic](https://shoozes.github.io/RustSMF/?theme=classic).
2. Open your model or download the [Signal Robot sample](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/rustsmf-demo.glb) and open it.
3. Use **Save Project** before closing the tab. **Open Project** reopens the
   downloaded `.rsproj`. **Export** downloads a model.

Classic uses the GameMaker-inspired tool shelves, four viewports and numbered
workspace tabs. In Modern, choose **More → Theme → Classic (Original SMF)**.
Use the **Theme** selector in Classic to return to Modern.

## Start with the Windows preview

1. [Download the installer](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/RustSMF_0.2.1_x64-setup.exe), install it, then launch **RustSMF**.
2. Download [Signal Robot](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/rustsmf-demo.glb). **Open** `rustsmf-demo.glb`.
3. Choose **Animate**, open **Tools**, select **Wave**, then **Play**.
4. **Save Project** keeps editable work. **Export** writes a model.

[Requirements and checksums](PREVIEW_0_2_1.md) · [Run from source](../../README.md#run-from-source)

## Supported Flow

### View and navigate

| Action | Control |
| --- | --- |
| Orbit | Drag |
| Pan | Right-drag |
| Zoom | Scroll |
| Camera or layout | Viewport controls |
| Grid, wireframe, textures or rig visibility | Display |
| Undo / Redo | Ctrl+Z / Ctrl+Y |
| Close a menu or Tools | Escape |

Display controls affect the view, not exported data. Reset refits the camera.

### Modern tools in current source

Choose a workspace, then open **Tools**. Hover symbols for labels. Use Tab to
reach controls and arrow keys to switch task tabs.

| Workspace | Tasks |
| --- | --- |
| Model | Objects, Surface, Details |
| Rig | Pose, Hierarchy, Setup |
| Skin | Brush, Weights, Display |
| Animate | Clips, Pose, Transfer |

The 0.2.1 installer uses the earlier drawer layout. Source builds have task tabs.

### Authoring and formats

- **Model:** select an object to rename, transform, duplicate or delete it. SMF source names and hierarchy stay protected.
- **Materials:** use **Repair materials** with the matching OBJ, MTL and textures. Ambiguous matches leave your model unchanged.
- **Rig:** select a bone to pose it. Hierarchy edits and rig metadata are under Tools. For an unrigged static FBX/OBJ, use **Prepare root skeleton** first.
- **Animate:** create a clip, set its duration, then add keys. Use **Branch** to key a selected limb. **Solve & bake IK keys** creates an undoable edit.
- **Skin:** choose **Pick (Q)**, select a bone, then drag to paint. In current source and Web Edition, the heat map appears on selection and updates during the stroke. Use **P** to paint, **E** to erase, **S** to smooth, and brackets to resize the brush.
- **Skin settings:** **Rest / Bind** is the default. Advanced offers frozen/live poses, exact vertices, normalization and auto-skin. Use **Hide Weights** in **Tools → Display** to see the original materials in Modern.
- **History:** Undo and Redo follow edit order. Unsaved changes and blocked exports stay visible.

Space activates a focused button. Outside controls, it toggles playback.
Viewport R/S/T shortcuts stay inactive while typing.

## Save and export

- **Save Project:** keep the model, clips, rig metadata and selection/playback in `.rsproj`.
- **Open Project:** continue editing. Undo history and editor preferences are not restored.
- **Export:** keep SMF, FBX or DAE sources in that format; other sources export as GLB. **More** selects a format.
- **Recover:** in the desktop app, restore available autosaved work from **More**.
  The hosted Web Edition uses explicit project downloads.

Source builds also offer **Export → Tools → Export queue**:

1. Choose a format and options.
2. Select **Add** to capture the current model.
3. Select **Export queued**.

Cancel stops pending work. Retry skips completed items. Browser results mean
the download was issued; check your Downloads folder. The 0.2.1 preview has no queue.

Default FBX/DAE export can fall back to GLB with a warning. Explicit format
actions and queue presets report failures without switching formats.

## Mixamo source files

Open DAE, FBX or GLB/GLTF with their related texture and buffer files. Select
those files together. Use GLB to export textures in one file.

Source builds can open one model ZIP. Choose a model if prompted. Cancel or
Escape keeps current work. Extract ZIPs first in the 0.2.1 preview. Transfer and
Append take model files, not ZIPs.

<details>
<summary>ZIP limits</summary>

64 entries; 256 MiB input/expanded total; 256 MiB per model; 64 MiB per sidecar.
Encrypted, nested, ZIP64 and unsafe archives are refused. Extract them first,
then select the model and related files.

</details>

## Preview an animation transfer

On source builds:

1. Open a skinned target. Choose **Animate → Tools → Transfer**.
2. Choose source animation files and required sidecars.
3. Review the preview. Select **Apply** to keep it or **Discard** to cancel.

Apply is one Undo step. **Mapping details** holds presets, corrections and
profile import/export. Numeric rigs need explicit mappings. Profile drafts last
for this session; export a profile file to keep one.

Closing Tools keeps the preview. Leaving Animate discards it. Saving/exporting
during preview uses your unchanged clips. Review motion on each target rig.

## Format Limits

| Format | Limits |
| --- | --- |
| SMF | No scale edits/animation, materials, morphs or multiple skeletons. Source submodel names/order stay unchanged. |
| GLB/GLTF | GLB embeds textures. GLTF needs selected relative buffers/images. Duplicate names may change to preserve animation bindings. |
| FBX | Select referenced texture files together. Other exporters and receiving apps may differ. |
| DAE export | One clip, linear transforms and one solid material per mesh. Use GLB for textures or multiple clips. |
| OBJ | Geometry and selected MTL/textures. No source rig or animation. |

Missing required sidecars, ambiguous selections and unsafe resource paths are
rejected. Lone FBX/DAE files can load without unavailable textures and show a
warning. Unsupported structures show an error before export.

For cubic rotation clips, trim at existing rotation keys or retarget to baked
keys first. New unsupported intervals are rejected without changing the clip.
Animated exports require valid position/rotation/scale transforms.

[Full format details](../dev/APP_STATE.md#current-limits)

## Game-ready CLI

For scripted batch jobs, see the [CLI reference](../dev/GAME_READY_CLI.md).

<!--
AI-edited: 2026-10-16 | agent=Codex/root | task=review-cleanup | change=clarified texture warnings and source-aware export defaults
-->
<!-- AI-edited: 2026-11-17 | agent=Codex/root | task=web-edition | change=document browser launch, Classic, and manual project saves -->
