# RustSMF

RustSMF is a local editor for SMF, GLB/GLTF, FBX, DAE/Collada and OBJ models, rigs and animation.

Paint weights and export in one app. No external 3D editor required.

RustSMF owns its editor, formats, retargeting and contact solver. Building, testing
and packaging need only this repository and its declared third-party dependencies.
Other applications can consume its exported models and animations independently.

[**Open Web Edition**](https://shoozes.github.io/RustSMF/) · [**Open Classic**](https://shoozes.github.io/RustSMF/?theme=classic) · [**Download for Windows x64**](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/RustSMF_0.2.1_x64-setup.exe) · [0.2.1 preview notes](https://github.com/Shoozes/RustSMF/releases/tag/v0.2.1-preview) · [Sample model](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/rustsmf-demo.glb)

![Our test dummy in RustSMF Modern, with animation controls and Tools closed](docs/images/rustsmf-modern-overview.png)

*Our test dummy playing Walk. Quickstart uses Signal Robot.*

<a id="windows-preview"></a>

## Try it

1. Open the **Web Edition** in your browser or install and launch the **Windows preview**.
2. Download [Signal Robot](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/rustsmf-demo.glb). **Open** `rustsmf-demo.glb`.
3. Choose **Animate**, open **Tools**, select **Wave**, then **Play**.
4. Use **Save Project** for editable `.rsproj` files. Use **Export** for models.

Drag to orbit · Right-drag to pan · Scroll to zoom. [User guide](docs/user/README.md).

In the Web Edition, models are processed in your browser. Use **Save Project** before closing the tab, then open the downloaded `.rsproj` to resume.

To try weight painting in the Web Edition, open Signal Robot, choose **Skin**,
and pick a bone such as **Wrist**. Its influence appears on the model and
updates as you paint. Use **Tools → Display → Hide Weights** to view the
original materials.

### Classic workspace

For the familiar GameMaker-inspired layout, use **Open Classic** above or choose **More → Theme → Classic (Original SMF)** in the Web Edition. The **Theme** selector in Classic returns you to Modern.

![RustSMF Web Edition in Classic mode with Signal Robot in four viewports and the animation timeline above them](docs/images/rustsmf-classic-web.png)

The Windows download above is the published `v0.2.1-preview`. A separate local
candidate based on `f099e37` includes the export cleanup repair and has installer
SHA-256 `ea27cd5d54beb35f9df81dd429b38afad40c69d53676174f9e3a138a18dcdd88` and
installed executable SHA-256
`c2f76eb3df38d780294ef64a211f9e85ff0780f03859e2181a51027639c9596f`. Its
installed queue write-failure/retry passed. A bounded attended installed
visual observation also passed on this executable. The local package does not
replace the published download. See
[current acceptance and limits](docs/dev/STANDALONE_ACCEPTANCE.md).

Browse the [sample catalog](examples/README.md) or try
[Sable, our original black cat](examples/black-cat/README.md), a self-contained
GLB with Idle, Walk and Run. The Windows preview download still includes
Signal Robot.

[![Sable playing Idle, Walk and Run](docs/images/sable-motion.gif)](docs/images/sable-idle.webm)

WebM · [Idle](docs/images/sable-idle.webm) · [Walk](docs/images/sable-walk.webm) · [Run](docs/images/sable-run.webm) · 2.4 seconds each.

<details>
<summary>Windows requirements and download verification</summary>

This is an **unsigned preview**, tested on Windows 11 Home x64. WebView2 is required; the installer includes its bootstrapper, which may need internet access.

Download the `.exe` to install. GitHub's source ZIP and tar.gz are for developers.

Use [SHA256SUMS.txt](https://github.com/Shoozes/RustSMF/releases/download/v0.2.1-preview/SHA256SUMS.txt) to check the downloaded file. For the default Downloads folder, PowerShell can calculate the installer hash:

```powershell
Get-FileHash "$env:USERPROFILE\Downloads\RustSMF_0.2.1_x64-setup.exe" -Algorithm SHA256
```

Compare the `Hash` value with the installer entry in `SHA256SUMS.txt`. The release also includes offline preview notes and the MIT license.

</details>

## Formats and practical limits

Current Windows source builds support `rustsmf.exe --profile-dir "D:\MyRustSMFProfile"`
for a separate WebView and native autosave profile. Select an absolute new/empty
directory, or reopen one already marked by RustSMF. A profile is locked to one
running app. Without the flag, existing data locations stay unchanged. This
option is newer than the public 0.2.1 preview; see the
[profile contract and installed proof](docs/dev/INSTALLED_TEST_SESSION.md).

| Action | Formats |
| --- | --- |
| Open | SMF, GLB/GLTF, FBX, DAE/Collada, OBJ |
| Export | SMF, GLB, FBX, DAE |

- **GLB:** includes textures in one file. Duplicate node names may change to keep animation bindings clear.
- **SMF:** cannot store scale animation.
- **DAE export:** one clip, linear transforms and one solid material per mesh. Use GLB for textures or multiple clips.

Missing required resources show an error. Lone FBX/DAE files can load without
unavailable textures and show a warning.

See the [user guide](docs/user/README.md) and [current format limits](docs/dev/APP_STATE.md#current-limits).

Source builds open model ZIPs; choose a model if prompted. Extract ZIPs first
when using the 0.2.1 preview.

## Run from source

Clone or unpack the source, then open PowerShell 7 in the repository root. Install the declared Node range (`^22.13.0 || >=24`), Rust and the [Tauri Windows prerequisites](https://v2.tauri.app/start/prerequisites/):

```powershell
rustup target add wasm32-unknown-unknown
pwsh -NoProfile -File .\run.ps1 -Task setup
pwsh -NoProfile -File .\run.ps1 -Task run
```

`run.ps1 -Task dev` opens the browser app. Setup installs local WASM tooling.

Normal browser checks run project-owned Playwright directly. GenEye enrichment
requires an explicit `-GenEyeRoot`; nearby repositories and ambient integration
variables do not select it. The skeletal export developer CLI additionally needs
a Git checkout for truthful source provenance. The installed editor needs neither
Git nor the development toolchains.

After setup, build the NSIS installer with `pwsh -NoProfile -File .\run.ps1 -Task package:windows`. The command reports its path and SHA-256.

[Standalone acceptance](docs/dev/STANDALONE_ACCEPTANCE.md) records the newer local
source candidate separately from the downloadable `0.2.1-preview`. That candidate
does not replace the public preview or imply that private consumer motion is qualified.

## Contribute and report problems

[Contributing](CONTRIBUTING.md) covers setup, local checks and a useful bug report. [Frontend evidence](source/frontend/tests/README.md#supported-feature-evidence-matrix) maps supported workflows to executable checks. Maintainer state, work records and verification history live in [developer docs](docs/dev/README.md).

## License

Project-owned code and the Signal Robot and Sable samples are [MIT licensed](LICENSE), copyright 2026 Shoozes. Third-party code, fixtures and reference assets retain their own terms. [Third-party notices](THIRD_PARTY_NOTICES.md) and [fixture provenance](source/frontend/tests/fixtures/PROVENANCE.md) describe that boundary; unidentified assets receive no new reuse grant.

<!--
AI-edited: 2026-10-26 | agent=Codex/root | task=standalone | change=clarified independent product and candidate boundaries

AI-edited: 2026-10-30 | agent=Codex/root | task=native-profile | change=document opt-in Windows data isolation and unchanged defaults
-->

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=sable-remove-sit | change=reflect three-clip sample and preview -->

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=sable-review-cleanup | change=align public scope and current verified continuation -->

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=installed-attended-observation | change=record completed selected visual criterion and remaining scope -->

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=sable-closeout-publish | change=polish candidate scope and account for retained owned cache -->
<!-- AI-edited: 2026-11-17 | agent=Codex/root | task=web-edition | change=add Web Edition and Classic launch links and screenshot -->
