# RustSMF History

<a id="installed-receipt-checks-20261211"></a>
## 2026-12-11 - Installed proof requires complete recovery records

The [queue and Sable checks](INSTALLED_TEST_SESSION.md) compared two
missing recovery snapshots or two missing process IDs as equal. The
[shared verifier](../../scripts/installed-session-proof.mjs) now requires
valid recovery metadata, matching process IDs and input desktop samples.
It checks the retained private autosave lengths and hashes.

Five incomplete copies of the [December receipt](#installed-sable-20261211)
passed the old Sable session check. All five now fail. The intact receipt
passed independent replay with four clips and 635,925 skin samples.
We did not launch the installed app or repeat the November observation.

On local `main` based on `9ebc307`, `pwsh -NoProfile -File ./run.ps1 -Task verify`
included the Sable tests and passed all 18 installed-session and proof tests,
760 frontend tests and 14 Rust checks. The run log and input hashes are in
`receipt-cleanup-20261211-9ebc307-5a74fb`.

<!-- AI-edited: 2026-12-11T21:51:34-05:00 | agent=Codex/root | task=docs | change=record installed receipt checks and verification -->

<a id="sable-partial-recovery-20261211"></a>
## 2026-12-11 - Partial recovery of the November 8 Sable evidence

Local run `sable-recovery-20261211-274f802-ec8e970` preserves four original
PNGs with capture metadata, the playback review sheet, three fixture GLBs
and excerpts of the attended run's results. All 17 listed checksums passed.
The November 2 installer and its executable matched the recorded hashes.
The three-clip target matched `5d609d4`. Regenerating the motion and ambiguous
fixtures reproduced both hashes. All four PNGs matched their capture records.

The excerpts report zero active job processes and unchanged default recovery.
The full native receipt, session inventory, control records, source profile,
complete input manifest, original MP4, four exported GLBs and saved project
remain unavailable. We could not replay the original output comparison.
The [November 8 observation](#installed-attended-observation-20261108)
remains historical. [Recovery](TODO.md) is required only for release reuse.
The [December installed run](#installed-sable-20261211) and
[live demo](#live-sable-20261211) have separate evidence.

<!-- AI-edited: 2026-12-11T21:46:21-05:00 | agent=Codex/root | task=docs | change=record recovered Sable artifacts and missing originals -->

<a id="live-sable-20261211"></a>
## 2026-12-11 - Themed scrollbars and Sable playback on GitHub Pages

The [Pages deployment](https://github.com/Shoozes/RustSMF/actions/runs/48919377801)
published `dc53d0a` with the themed scrollbars. The live stylesheet matched
the local build byte for byte. All 11 [web tests](WEB_EDITION.md) passed
locally and again on the live demo.

In desktop Chromium, we opened [Sable](../../examples/black-cat/README.md) in
[Modern](https://shoozes.github.io/RustSMF/) and
[Classic](https://shoozes.github.io/RustSMF/?theme=classic). Idle, Run and
Walk visibly animated in both themes. Pausing held each pose and scrubbing
to the midpoint changed it.

The rounded scrollbar thumbs moved as we scrolled the panels down and back
to the top. Modern scrolled 153 pixels and Classic scrolled 924 pixels,
one pixel short of its 925-pixel limit. Playback continued and the viewport
stayed in place. Both themes respected forced colors. Neither run logged
browser errors.

Local run `web-sable-20261211-dc53d0a-738ddc` retains the test logs,
screenshots, MP4 recordings and per-theme results. The browser checks are
separate from the [November 8 installed observation](#installed-attended-observation-20261108).

<!-- AI-edited: 2026-12-11T21:37:52-05:00 | agent=Codex/root | task=docs | change=record Pages deployment and live Sable checks in both themes -->

<a id="sable-export-cleanup-20261211"></a>
## 2026-12-11 - Sable verification export moved to the Recycle Bin

After publishing `8f426df`, we verified the 1,453 source files and five
generated WASM files in the temporary `staged-source` export. We moved the
32,945,081-byte folder to the Windows Recycle Bin and confirmed it was absent
from the [Sable run](#installed-sable-20261211). The folder remained recoverable.

All 301 other files kept their paths, sizes and timestamps. All 95 entries
in the evidence ZIP passed checksum verification. The independent Sable
check passed again with four clips and 635,925 skinned vertex samples.
The run records the cleanup in `publication-f8ab9a/temporary-cleanup-20261211.json`.

<!-- AI-edited: 2026-12-11T21:21:24-05:00 | agent=Codex/root | task=docs | change=record recoverable Sable export cleanup and evidence verification -->

<a id="installed-sable-20261211"></a>
## 2026-12-11 - Installed Sable verification and themed scrollbars

We ran the [installed Sable workflow](INSTALLED_TEST_SESSION.md#installed-sable-transfer-and-animal-assistance)
on RustSMF 0.2.1 built from `274f802` with the scrollbar changes.
The installer SHA-256 is
`53c8517804e7701a367220a9f8268d24ce0bc431353eda70aec59458899c6a4c`.
The installed executable matched the NSIS payload at
`bcc686b5489c3401768a529d9ca84639506ed52adf4be3c01dab7c7ca7a539bb`.
The November 8 attended observation remains a separate historical result.

We reviewed 24 mappings and corrected the front leg through Profile JSON.
The preview GLB matched the baseline byte for byte. After applying the
transfer, we paused at 0.50 seconds and saved. The project reopened at that
time with all four clips. Five ambiguous tail bones stayed unresolved.
The GLBs exported after Apply, reopen and Discard matched byte for byte.
The [independent verifier](../../scripts/installed-sable-proof.mjs) checked
635,925 skinned vertex samples at 61 times. The file dialogs stayed on the
isolated desktop. All test processes exited and default recovery was unchanged.

Local run `sable-installed-20261211-274f802-029826` retains the native receipt,
five GLBs, saved project, mappings, screenshots and a five-second MP4 of Walk
at 1× in the installed WebView. Its capture adapter kept the editor at the
same time for all three exports after Apply.

Modern and Original use themed tracks and rounded thumbs. A Sable browser
test exercises scrolling in both directions and the forced-colors override.

<!-- AI-edited: 2026-12-11T21:05:46-05:00 | agent=Codex/root | task=docs | change=link Sable verification and identify local evidence -->

<a id="verification-cleanup-20261211"></a>
## 2026-12-11 - Verification export and caches removed

After publication of `eff293e`, we removed the temporary `staged-source`
export and the three caches in `qa-err6gpl` (`node-compile-cache`,
`playwright-transform-cache` and `tsx-jc816`). All four directories were
verified absent. They contained 3,627 files totaling 51,647,146 logical bytes.

The export matched 1,453 published files and five generated WASM files.
All 26 retained hashes matched after cleanup. The rollback plan, backups,
project dependencies and verification receipts remain available. The
RustSMF run `publish-gknome-exports-20261211-f088d28-d68b1bf` records the
checks in `temporary-cleanup-20261211.json`.

[Sable evidence recovery](TODO.md) remains conditional on reusing the
November 8 observation for a release.

<!-- AI-edited: 2026-12-11T20:20:22-05:00 | agent=Codex/root | task=docs | change=record verified export and cache removal -->

<a id="export-staging-20261211"></a>
## 2026-12-11 - Windows export and cleanup review

The Windows rename failure reproduced both through the local Gknome
controller and directly on `main` at `f088d28`. The
`windows-export-rename-20261211-f088d28-3ad24d6` result binds eight changed
files to a full pass. All 752 original tests and four new ones passed.
A Windows handle held the staged manifest open and the initial rename
returned `EPERM`. Releasing the handle allowed one completed generation
and one pointer update. This supersedes the application failure in the
[adoption record](../work/done/PROJECT-SPEC-SPRINT-001.md) for that source.

Cancellation exposed a separate failure. With the handle held throughout
cleanup, the old error claimed removal while the staging folder remained.
The same probe after repair reported the original cancellation, affected
path and `EBUSY`. Both runs kept the old pointer. The test released the
handle and removed the fixture afterward. The 19 export checks cover
locked cleanup, filename collisions, retry bounds and existing generations.
The full `run.cmd verify` passed all 760 frontend tests and 14 Rust checks.
Comparing test names confirmed all 752 original cases and eight new
regressions. See `export-cleanup-20261211-f088d28-8661dab` under the RustSMF
evidence runs. The CLI proof is independent of Windows installer acceptance.

<!-- AI-edited: 2026-12-11T20:01:58-05:00 | agent=Codex/root | task=closeout | change=record verified export regressions and original test coverage -->

<a id="queue-recheck-20261211"></a>
## 2026-12-11 - Work queue and retained evidence

The [November visual review](#installed-attended-observation-20261108) and
[three-clip Sable change](#sable-removal-review-20261108) retain their original
build and fixture identities. The attended archive could not be located at
either standard evidence root. The November 29 installer still matches
the digest in [live weight paint](#live-weight-paint-20261129).
The [P7C coupled motion](#p7c-coupled-body-height-20261029) and
[imported idle](#private-idle-root-body-20261026) records preserve the
producer limits. Further receiving belongs to GaimEngine.

Earlier queue records reported the following outcomes.

- In the ordinary GLB pilot, Blender 5.2.1 reimported the Model export
  during autoplay. The 65-joint hierarchy, rest pose, inverse binds,
  geometry, appearance and eight clip timings matched. Over 180 samples of
  SuppliedIdle and Mixamo.Walk, measured vertex and root deltas were zero.
  The [morph-default follow-up](#glb-morph-defaults-20261117) has its own proof.
- [Classic deployment 44191668484](https://github.com/Shoozes/RustSMF/actions/runs/44191668484)
  deployed `9c9f7d0133c01f807a33b1f8f9fd8da1d05a5209` with five hosted
  Chromium checks covering project, GLB, toolbar, theme, Help and WASM behavior.
  [Mobile deployment 44381829510](https://github.com/Shoozes/RustSMF/actions/runs/44381829510)
  deployed `678975dfcd845eef5d7b70540ffcd916a6cee83c` with ten checks
  including pinned scenes and panel scrolling in both themes.
- The October debug cache and November 2 verification clone were recorded
  absent. The nine-path review covered three debug trees, two snapshots and
  four passing logs. Its old record was `runtime-data/storage-retirement-review-20261116/`.
  See the [storage record](#storage-workflow-20261115) for the three compressed
  files, their identity checks and the 10,456,200-byte saving.

The Pages task recorded a 33,100,196-byte copy under
`runtime-data/web-edition-mobile-gestures-publish-20261118/candidate/`.
The earlier check recorded this status before the December 11 recheck.

> A subsequent user-authorized removal attempt for this exact directory was
> rejected by automatic policy review before execution. The directory, publish
> allowlist, and hosted receipts are still present. The Pages cleanup remains
> open until the maintainer can remove this directory through a permitted route.

On December 11 that candidate was absent. The P7C records candidate and
ZIP under `runtime-data/p7c-records-publish-20261025/`, the pelvis-layer
candidate, the [native-profile caches](INSTALLED_TEST_SESSION.md#owned-closeout-resources)
and the [hip-Y run root](#p7c-hip-y-loop-endpoint-20261028) were also absent
at their recorded locations. No removal was attempted in this review.
Absence establishes neither a cleanup method nor the safety of sibling
receipts. Historical size estimates for HipEndpoint, RootBody and Coupled
builds are not a current inventory.

Automatic review initially blocked recursive removal of the three caches
under `qa-err6gpl`. The [verified cleanup](#verification-cleanup-20261211)
later closed that item.

<!-- AI-edited: 2026-12-11T19:51:44-05:00 | agent=Codex/root | task=review | change=bind export cleanup and archive queue evidence -->

<a id="live-weight-paint-20261129"></a>
## 2026-11-29 - Live skin weights and large-brush timing

Skin shows the selected bone's influence on pick, during a stroke, and on undo
and redo. The draw-only preview reads live skin attributes and preserves the
source geometry colors and material assignments used for export. Dirty vertex
sets merge once per dab or batch edit. Each stroke keeps one history entry.

The browser benchmark on the 39,200-triangle plane measured 493.8 ms before
and 84.4 ms after for the largest brush, with 14,752 vertices edited in both
runs. The installed WebView2 build measured 37.8 ms for the largest brush in
that case, with 14,761 vertices edited. These are median times to the next
animation frame across three runs per setting. The installed timings have no
matched pre-fix desktop run.

The local Windows installer SHA-256 is
`95112766e6c3cb216d8d63be83b806d0f3cd236a02dc9c4a30368ab7ef8d85f6`.
The installed executable matched the installer payload. The isolated test
opened the bundled Signal Robot through the native picker, verified the
2,160-vertex stroke before pointer-up, and restored the original materials
after hiding weights. The installation and test registration were removed.
Default recovery was unchanged.

The full browser Hand Wave journey passed, including torso and sleeve weight
repair, GLB export, and project reopen with 24 joints and 13 clips. The ordered
rerun logged a Windows libuv teardown assertion and exited zero. Its 73.12-second
recording decoded in full. The `weight-paint-installer-20261129-ad49eb8` evidence
run retains source hashes, exact installer and execution receipts, timing
samples, captures, and the recording. The existing public Windows preview
retains its own installer and release evidence.

<!-- AI-edited: 2026-11-29 | agent=Codex/root | task=weight-paint-closeout | change=record renderer, brush, hand-wave and release evidence -->

<a id="glb-morph-defaults-20261117"></a>
## 2026-11-17 - Direct GLB morph defaults during playback

Working-tree batch based on `865eaff`, including the preceding local Export
workspace transform repair. A generated GLB with two nodes sharing one mesh
reproduced the defect. The animated node's exported default was `0.625` at
the clip midpoint in place of its authored `0.25`.

Direct Model and Export downloads kept one shared mesh and preserved the
distinct `0.25` and `0.75` node defaults while playback advanced. The exported
mesh fallback also kept `0.25`. Reimport restored both defaults without
animation. The animated weight replayed `0.25`, `0.4375`, `0.625`, and `1`
at 0, 5, 10, and 20 seconds. The other node stayed at `0.75`.

The focused `tsx --test` run covered the GLB loader, workspace playback, and
export snapshots with 34 passing tests. The production-build Playwright run
passed four Chrome tests covering both morph export controls, skeletal rest
transforms, and sibling order. The fixture is original and generated by the
tests. This is local browser and GLB reimport proof for the selected batch.

<!-- AI-edited: 2026-11-17 | agent=Codex/root | task=glb-morph-defaults | change=record shared-mesh defaults and reimported curve proof -->

<a id="storage-workflow-20261115"></a>
## 2026-11-15 - Sample catalog and storage workflow

The shared local game-projects index links to the RustSMF sample catalog.
RustSMF kept its installer and test paths and corrected the catalog's stale
Sit listing. The cleanup selected three generated reference JSON files in
`output/skeletal-export-priority7a-20261021/generations/`. NTFS file compression
reduced stored bytes by 10,456,200. All three files retained exact SHA-256,
logical size and modification time and matched their generation manifests.
The member receipt is `runtime-data/storage-compaction-20261115.json`.

Automatic review blocked the native October cache deletion before execution.
A later read-only check found the exact debug directory absent, with the
sibling WASM debug cache and review receipts still present. The command that
ultimately removed it was not observed. Other cleanup candidates remain in TODO.

<!-- AI-edited: 2026-11-15 | agent=Codex/root | task=workflow-proof | change=record sample and storage cleanup observations -->

<a id="installed-attended-observation-20261108"></a>
## 2026-11-08 - Selected installed visual observation completed

After explicit operator authorization for an attended visible session, the
retained follow-up executable `c2f76eb3df38d780294ef64a211f9e85ff0780f03859e2181a51027639c9596f`
ran with a fresh attested native/WebView profile and task-owned kill-on-close
job. The new three-clip Sable fixture is separately hash-bound; no old receipt
was relabelled. The task adapter reuses the existing native/UIA/dialog helpers.
No physical pointer input or product runtime hook was used.

Reviewed compositor PNGs show the loaded model, paused retarget preview at
0.50 s, applied result and saved/reopened result. GenEye 0.5.1 supervised
`record-smooth --window-hwnd` retained five seconds of normal 1x Walk playback
at 30 fps (150 frames). The supervisor badge and taskbar are recorded occluders
outside the model body. This is bounded playback evidence, not all-clip or
all-view visual qualification. The earlier compositor-selector recording
attempt was rejected by the supervised target match; the matching window-handle
selector succeeded under the same valid supervision grant.

Independent inspection confirms preview export equals canonical baseline,
Apply retains Idle/Walk/Run and adds Installed Sable Motion, and project/reopen
preserve the paused 0.50 s state and exact independent asset values. Across
635,925 sampled world-skin points, maximum difference is 0.000001348663 m under
0.00002 m. Normal playback, framing, texture, deformation and visible controls
were reviewed without a new rendering defect. Preview and canonical timelines
have different heights; their framing changes are not pose differences.

The app job and process handles closed with zero active processes. Canonical
default recovery bytes and timestamps stayed exact. The bounded supervisor
expired and revoked permission. Required images, MP4, native control responses,
profile, fixtures, adapter source and independent proof are retained under
`D:/Compact_Evidence/RustSMF/runs/installed-observation-attended-20261108/`.
The selected TODO observation Done When is met. Quiet isolated capture, broader
mapping selection, old matrices and public release are not newly qualified.
No commit, push or release was performed.

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=installed-attended-observation | change=close selected observation with source-bound visual and cleanup proof -->


<a id="sable-removal-review-20261108"></a>
## 2026-11-08 - Remove rejected Sable Sit animation

Removed Sit from the distributed GLB, editable Blender actions and rebuild recipe.
Idle, Walk and Run descriptors and the entire GLB BIN chunk remain byte-identical
to `b9fd67f`; mesh, skin, texture and remaining motion were preserved. Updated
asset hashes, sample guides and clip consumers. The README GIF was re-encoded
from the three existing labelled playback WebMs; the Sit WebM was removed.
Reviewed GIF frames show only Idle/Walk/Run. Existing installed receipts keep
their prior asset epoch; this change does not renew installed acceptance.

Local checks: seven asset units, five installed-proof controls, test typecheck,
three Sable browser cases and the project/queued-export continuation journey
passed. Blender 5.2.1 saved exactly three retained actions; recipe syntax passed.
The subsequent review rebuilt the three-clip recipe in Blender 5.2.1;
independent geometry, skin, texture, dense motion and loop-seam checks passed.
The new clip-inventory control accepts a historical four-clip fixture only
when its original inventory is supplied, while refusing extra clips for the
current three-clip pack. Both public READMEs now use generic consumer ownership.
The review rechecked that the approved debug cache and temporary candidate
clone are absent; no deletion was performed during this review. Earlier
cleanup edits in APP_STATE were preserved. Source hashes, exact commands and
rebuild output are retained in the `sable-review-20261108` compact-evidence run.
No commit, push or release is included.

<!-- AI-edited: 2026-11-08 | agent=Codex/root | task=sable-remove-sit | change=remove unsuitable motion and refresh sample preview -->

This file is the canonical home for completed repo/app work and its durable verification record. Current behavior belongs in `APP_STATE.md`; tracked scope and acceptance outcomes belong in `TODO.md`; recurring hazards belong in `PITFALL_LEDGER.md`.

<a id="export-cleanup-recheck-2026-11-02"></a>
## 2026-11-02 - Export cleanup review, recheck and selected candidate

Complete with verified limitations. Candidate tree
`6c132fe58095d853ffa4474cc94cb3bd5a61b9dd` is based on
`f099e37ed1d0c855412d67766507359b4fe029d6` and includes the preserved earlier
export-cleanup batch. The supplied review's narrow producer-side lifecycle scope was
confirmed; no new architecture, format, retarget engine, consumer integration or
public-preview change was warranted.

Read-only recheck matched all 533 tracked source inputs and eight changed-source
snapshots of the prior candidate to its prior manifest, installer, installed
queue receipt and independent output proof. Two additional defects were
reproduced and repaired: empty cleanup exceptions hid the retry action, and a
failed capture could lose partially copied geometry/canvas ownership when
cleanup also failed. Capture owners now travel with the cleanup error; the queue
retains a failed cleanup-only row and its byte estimate until confirmed release.
Clone ownership is registered immediately after allocation and before fallible
metadata/image copying. The cleanup retry clears the associated top-level queue
error while keeping the row's original capture failure visible.

Focused units pass 39/39, including empty error, partial geometry and canvas
failure/release cases. The queue browser suite passes 15/15. Product and test
typechecks pass. Closeout reran canonical
`pwsh -NoProfile -File .\run.ps1 -Task verify` after the canvas regression; it
passed across 131 frontend unit-test files and 14 Rust checks, including the
repository, Summary Bank/context, and Git safety gates.

`pwsh -NoProfile -File .\run.ps1 -Task package:windows` produced installer
SHA-256
`ea27cd5d54beb35f9df81dd429b38afad40c69d53676174f9e3a138a18dcdd88` (3,029,379
bytes); installed executable SHA-256 is
`c2f76eb3df38d780294ef64a211f9e85ff0780f03859e2181a51027639c9596f`. The
package manifest binds 533 tracked product inputs and nine changed-source
snapshots. Final recheck matches 532/533 tracked inputs; the only later change is
the test documentation in `source/frontend/tests/README.md`, which is absent
from the installed payload and was followed by passing focused tests and test
typecheck. All nine retained snapshots match their manifest. The prior installer was preserved separately. A fresh
task-owned installation restored both existing per-user registration exports
byte-for-byte.

The new installed `QueueWriteRetry` case and independent verifier pass: ten
primitives, Wave/Turn clips, 12,960 sampled world-skin points with maximum
difference zero at 1e-5, unchanged completed output A and default recovery, dirty
refusal before/after failure, zero input-desktop pickers and zero active owned
processes. Eleven installed-session/proof controls pass. The current queue and
prior Sable evidence retain their separate candidate identities.

Closeout confirmed all task-owned app/job/desktop handles released and zero
active job processes. The candidate installation, isolated profile and receipts
remain retained as acceptance evidence and for the open visual gate. The
pre-existing 2.29 GB project `output/retarget-core` Cargo cache was reused and
retained under its shared build-cache owner; no cache deletion was run.
The isolated staged-candidate clone passed test typecheck and 39 focused units.
Its browser/context reruns lacked ignored WASM/toolchain outputs, while those
gates passed in the main checkout. The clone remains inactive with two
task-created dependency junctions because execution policy rejected their
scoped removal; exact path, targets and cleanup owner are in the run summary.

One installed-preview observation remains open: the prior isolated Graphics
Capture attempt failed with `0x80070057`, and the supported supervisor refused
the hidden/minimized target. Neither produced pixels; no capture retry or
attended session was attempted. One dropdown route remains qualified and broader
mapping selection remains unclaimed. The public `v0.2.1-preview` is unchanged;
no public release or consumer-engine execution is included.

Current source, package, receipts and output are retained under
`D:/Compact_Evidence/RustSMF/runs/export-cleanup-recheck-20261102/`; the journal
binds package and installed execution. The updated [review](review.md),
[installed record](INSTALLED_TEST_SESSION.md#export-cleanup-recheck-candidate-2026-11-02),
[acceptance summary](STANDALONE_ACCEPTANCE.md) and [remaining TODO](TODO.md)
retain the scope and next gate.

AI-edited: 2026-11-02 | agent=Codex/root | task=export-cleanup-review-recheck | change=record repaired capture cleanup ownership and renew one local candidate

<a id="export-cleanup-lifecycle-2026-11-02"></a>
## 2026-11-02 - Export cleanup lifecycle and installed queue renewal

Complete with verified limitations, local and uncommitted on `main` above
`f099e37ed1d0c855412d67766507359b4fe029d6`. Export results keep their truthful
`saved`/`downloaded` state when capture release fails. Failed cleanup retains
the resource owner and byte charge, attempts independent releases exhaustively,
and exposes a cleanup-only retry separate from output preparation/save retry.
Queue removal and disposal retain unresolved ownership. The panel and App
integration expose the cleanup state without changing the eight-item/128-MiB
limits or ordinary save ordering.

Focused tests pass 35/35; the queue browser suite passes 15/15, including a
cleanup retry that does not issue a second download and preserves dirty model
state. Product/test typechecks pass. Canonical
`pwsh -NoProfile -File .\run.ps1 -Task verify` passes, including the frontend
gates and 14 Rust checks. `pwsh -NoProfile -File .\run.ps1 -Task package:windows`
passes. Installer SHA-256 is
`ddd352930781de5e2a3e7d34aab948cab0db66f2e4ad0513146f43b8ac44cb18`; it was
silently installed to the task-owned evidence folder and the two existing
per-user registration exports were restored byte-for-byte.

The newly installed executable passes the isolated queue write-failure/retry
journey. Independent inspection verifies five joints, ten primitives, Wave/Turn
clips and 12,960 sampled world-skin points with maximum difference zero at
1e-5. Existing output A remains byte- and tick-identical; dirty refusal remains
true before/after failure; default recovery is unchanged; all owned job and
desktop resources are released. The visual gate remains open: the compatible
installed capture environment is still unavailable. This focused renewal does
not rerun Sable or the historical full installed matrix. The public
`v0.2.1-preview` remains unchanged; no release, commit or push is included.

The [run summary](D:/Compact_Evidence/RustSMF/runs/export-cleanup-20261102/summary.json),
installer, installed files, source manifest, receipts and focused command
results are retained under `D:/Compact_Evidence/RustSMF/runs/export-cleanup-20261102/`. See the
[installed procedure and limits](INSTALLED_TEST_SESSION.md#export-cleanup-candidate-2026-11-02).

AI-edited: 2026-11-02 | agent=Codex/root | task=export-cleanup | change=implement cleanup ownership repair, complete local verify/package and renew installed queue proof

<a id="installed-sable-workflows-20261101"></a>
## 2026-11-01 - Installed Sable workflows and local candidate reconciliation

Complete with verified limitations, published on `main` in `0b0b57e` above
`10a1f3c`. The supplied review's final installed workflow batch is implemented through the existing
isolated desktop and native-profile route. No application source changed.
All 532 product inputs match the selected native-profile source manifest.
Installer SHA-256 `284e44fb22c36b8458643db924463dd29d5301606eb70dea5a0cf1beabfe4a81`
and executable `fccee3478f3afb11bf6140c3666702e93a59ddcfece5f3b044de3fd94aba2ac0`
are unchanged. Seven installed files retain their hashes; the five resources/
notices and uninstaller also match earlier installation A. The historical full
standalone matrix remains dated: 474 of 486 application inputs are unchanged,
and 12 optional-producer/native-profile paths have later proof. No full matrix
renewal or public preview replacement is claimed.

Original Sable and a generated compatible motion fixture exercise actual native
Open, 24 animal-chain suggestions, explicit mapping correction through Profile
JSON, invalidation and paused midpoint preview, Apply, project Save/reopen and
ambiguous-tail refusal. The incorrect mapping draft is never applied. The preview
export stays identical to the canonical baseline. The ambiguous fixture leaves
all five tail bones unresolved, and its discard preserves the committed model.
Save retains authoring history; the driver explicitly confirms replacement with
its own saved snapshot when the unsaved-change warning appears.

Independent accessor/material/skin/bind/motion inspection preserves the original
Idle/Walk/Run/Sit clips and the transferred fifth clip. Committed, embedded-project,
reopened and post-discard assets agree. At 61 times, 635,925 world-skin samples
have maximum difference 0.0000013486628225260908 m under the existing 0.00002
tolerance. Committed/reopened/post-discard GLB SHA-256 is
`5573a69257f445055cec5ceaa036af45804163775926a9233ca8de8b4dc6e915`.
No app parser, consumer engine or private producer pose is the output oracle.

The driver handles owned WebView-child native dialogs and bounded stale UIA
snapshot retries. More-menu retries affect reversible disclosure only; Save,
Apply and native submissions are never blindly retried. Fifteen focused
control/proof tests pass, including stale-input, foreign-target, false-transfer,
ambiguous-map and incomplete/unsafe receipt refusals. The default installed
picker/cancel regression passes again. Seventeen standalone guard tests and
the scan of 467 owned files pass. Final repository/context checks are retained
in the candidate summary. Earlier driver attempts remain failed evidence.

Native profiles attest exact PID/paths and contain real private autosave.
Default recovery hashes, lengths and modification ticks remain unchanged; owned
jobs reach zero processes and close worker/job/desktop/input handles. Retained
profiles, fixtures, failed witnesses and useful outputs are test-owned proof,
with no retained service. The earlier shared-recovery incident is not reversed
or hidden; old policy-blocked cleanup is outside this batch. GaimEngine's three
Rust overlays remain unchanged and its standalone proof remains separate.

GenEye could not resolve the isolated preview target. No new native pixels or
attended preview review is claimed. Quiet HTML mapping-dropdown selection remains
unverified; correction uses the existing public Profile JSON path. The candidate
is ready for review of these limits. This verified task batch is saved through
the guarded main helper; replacing the public preview remains a separate release
decision. Private P7C generation remains stopped.

All current proof is under
`D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/`:
[candidate summary](D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/summary.json),
[native receipt](D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/qualified-8/receipt.json),
[independent outputs](D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/qualified-8/independent.json),
[source/resource equivalence](D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/candidate-equivalence.json),
[final tool sources](D:/Compact_Evidence/RustSMF/runs/installed-sable-workflows-20261101/tool-source-final.json).
The [runbook](INSTALLED_TEST_SESSION.md#qualified-sable-workflows--2026-11-01)
owns reproduction and observation limits.

AI-edited: 2026-11-01 | agent=Codex/root | task=installed-sable-workflows | change=close functional installed acceptance with source-bound independent proof and explicit observation limits

<a id="installed-native-queue-20261030"></a>
## 2026-10-30 - Published picker review and actual native queue failure/retry

Complete with verified limitations, locally above published `ad6b943`. Fixed a
timeout-verdict race by returning a distinct failure object while late UIA work
settles, and removed the worker's unchecked final historical-HWND close message.
The owned job remains the shutdown authority. A dedicated regression proves that
late completion cannot turn timeout into success.

Filename/Open succeeds using ValuePattern, exact native readback and BN_CLICKED.
The observed parent equals the top-level dialog: this qualifies the whole
sequence, not a claim that parent selection alone caused the old failure. Native
Windows Button.Invoke tried focus/input and failed on the non-input desktop;
that path is excluded. Toggle controls and disclosure counts are handled through
their real UIA patterns. No active-desktop/pointer fallback was used.

The real installed queue case saves A, blocks deletion of B's actual native
staged output, observes the native publication error32 in the installed failed
item, then releases the obstruction and retries only B. A's SHA-256 and exact
modification ticks are unchanged; B equals its failed-stage captured bytes.
The live model is renamed after capture. Dirty replacement refusal survives both
before/after the failure, and the edited live export remains distinct from the
retained pre-edit queue captures.

Independent raw accessor/index/material/skin/bind/track checks and 12,960 sampled
world-skin points pass, with maximum world-skin difference zero and unchanged
1e-5 tolerance. Playback is explicitly paused/reset to zero before capture.
An earlier source-bind comparison against a playing snapshot is retained as a
reference-state mismatch; its default-pose difference is not relabeled as a
queue corruption or hidden by looser limits. Earlier readiness, label/pattern and
overwrite-dialog attempts remain failed evidence. The final case uses only fresh
destinations and an owned staged-file sharing obstruction.

After functional queue success, review discovered that WebView isolation did not
isolate native autosave. Earlier model runs touched/rotated default recovery
files. Launches stopped; three discovered generations were preserved with hashes.
No pre-task copy is known, so original recovery restoration is not claimed.
The user approved the bounded public opt-in Windows `--profile-dir` contract and
a fresh installer. Native profile/schema/lock/path refusals and unchanged
no-flag behavior have 19 passing native tests and warning-free Clippy. The launcher
now refuses unsupported binaries before UIA and verifies protected recovery.
Ten focused control/refusal tests pass.

Fresh installer `284e44fb22c36b8458643db924463dd29d5301606eb70dea5a0cf1beabfe4a81`,
installed executable `fccee3478f3afb11bf6140c3666702e93a59ddcfece5f3b044de3fd94aba2ac0`,
passes the actual queue and independent output proof described above, plus the
default picker regression. Native profile attestation, real private autosave,
unchanged canonical recovery hashes/times and zero-process cleanup all pass.
The two installer registration keys were restored from exact backups with
equal before/after exports; existing install B remains intact.
[Procedure, source manifest and exact receipts](INSTALLED_TEST_SESSION.md).
All proof is retained under
`D:/Compact_Evidence/RustSMF/runs/installed-native-queue-20261030/`.

Sable installed retarget/animal assistance comes next, then candidate evidence
closure. Both apps, their sources and proof epochs remain separate. Producer
pose generation stays stopped. No commit, push or public release is included.

AI-edited: 2026-10-30 | agent=Codex/root | task=native-profile | change=qualify opt-in native isolation and retain earlier shared recovery impact explicitly

Local renewal verification: `npm.cmd --prefix source run verify` passes: 739 frontend units, dependency guard/refusal controls, lint, typechecks, production-any policy, build/chunk limits and 14 Rust gate steps (including 19 Tauri tests). Serialization uses one Cargo build job, incremental disabled and offline dependencies. This is a current checkout verification and fresh installer proof; it does not repeat the historical source-only isolated/browser/visual matrices.


Closeout/publication is separately authorized for this exact batch. The reviewed
staged tree and confirmed remote commit belong to the retained publication
receipt in the same run. Application/runner inputs retain their native proof;
record polish, isolated staged-candidate checks, guarded publication and owned
build-cache cleanup do not renew Sable or optional consumer acceptance.

AI-edited: 2026-10-30 | agent=Codex/root | task=native-profile-closeout | change=record separate publication phase and preserve qualification boundaries

<a id="installed-isolated-picker-20261030"></a>
## 2026-10-30 - Isolated installed picker and review disposition

Complete with verified limitations. The supplied RustSMF-only review matches
base `e46446dc8843dfd50813686760e53eb51bfa7288`. Its independent synthetic guard
claims are attributed review evidence, not a new full verification here.
Existing standalone implementations remain intact. Two stale records are fixed:
installation/profile B is already observed, and native destination save/cancel
plus incomplete-only retry are already observed. Actual native write-failure
and retry, Sable retarget/animal assistance and final candidate closure stay open.

The new test-only `scripts/installed-test-session.ps1` launches the selected
installed executable and controller on a non-input desktop, owns descendants in
a kill-on-close job, validates HWND/desktop/job membership (including the separate
WebView renderer PID), and uses a dedicated non-window-owning MTA UIA thread.
The final real Open/cancel probe passes at executable SHA-256
`2688ecb8cf5093be700b8101149f94f160e388c0b10ad21ab85c9b581aaa7f13`,
installer SHA-256 `01e10593ec5d62d39cd65ac7c2ecca267df9fa2c333d92ac75f70d61a16c79d2`.
The input desktop remains unchanged in sampled checks; no owned picker appears
there. Job count is zero and all recorded handles close. Four focused regressions
pass, including actual rendererless refusal and cancellation. `verify` includes
them; application code, installer, runtime dependencies and public release do not
change. [Procedure and exact proof](INSTALLED_TEST_SESSION.md).
The neighboring launcher/process/publication/dependency lane passes 36 tests;
the dependency guard covers 461 owned source/configuration files. Summary Bank
validation passes 76 groups with zero warnings. This focused test-tool closeout
does not rerun or renew the complete application build/package gate.

Initial probe errors exposed a parent-PID assumption for WebView children and
renderer/control readiness gaps; those are corrected with exact job membership
and bounded waits. A separate queue prototype still failed native filename/Open
submission within 15 seconds, including its bounded synchronous fallback. It
never reached an export or obstruction and proves no queue write failure/retry.
The unqualified prototype remains only in the retained evidence, with each
failed attempt and verified zero-process cleanup. No active-desktop fallback or
additional identical attempt is authorized by this completion record.

The selected source/package is the existing 2026-10-26 installer B, not a renewal
of every later producer revision or the public preview. Both apps and their
proofs remain separate. GaimEngine's checkout and protected Rust overlays are
untouched by this RustSMF batch. TODO prioritizes quiet native filename submission,
the real queue case, then separate Sable workflows and final candidate freeze.

AI-edited: 2026-10-30 | agent=Codex/root | task=installed-isolated-picker | change=bind completed picker capability, review dispositions and unresolved queue-control boundary

<a id="p7c-coupled-body-height-20261029"></a>
## 2026-10-29 - Opt-in walkSlow coupled body-height producer

The approved private specimen's exact float32 correction profile was frozen
as `walkSlow-coupled-body-height.v1`, profile SHA-256 `dacbc358`. The explicit
`rustsmf.skeletal-export-job.v5` accepts only canonical v4 source GLB
`32837faf`, report `883011dd` and original source `e37f63b0`; it refuses
foreign source, stale lineage, extra recipe parameters and unsupported layout
before publication. V1–v4 jobs and omission retain their prior paths.

The public conditioned GLB `6edb68ea` has BIN SHA-256 `5e157a57`, byte-exact
to the passing private candidate's BIN. The only JSON difference from that
candidate is incidental preserved root-node metadata; no motion, mesh or bind
field differs. Stored maxima are 0.1999999285 m hip drop, 24.364902° left
and 18.618425° right, within 0.20 m/65°/25°. The declared authoring is hip-Y
51–56, left three rotations46–56 and right three rotations51–56. The latter
overlaps the accepted 48–65 span; the export boundary preserves the right
key50 and all unselected components while composing the new selected keys.
Independent GLB reload found 45 exact other clips, 1,227 exact unselected
tracks, 495 exact unselected quaternion keys, three exact p50 source clips/78
tracks, 92 exact root tracks, hip X/Z and endpoint90. The earlier private
physical and V6 source-root results remain in
`D:/Compact_Evidence/RustSMF/runs/p7c-coupled-body-height-20261029/` and
`D:/Compact_Evidence/RustSMF/runs/p7c-coupled-body-height-v6-floor-20261029/`.

The final normal producer graph is
`D:/Compact_Evidence/RustSMF/runs/p7c-coupled-public-20261029/graph-verified/`,
bundle SHA-256 `8e8221ad6b8e6ad63f640814becfc84bb0d3de1afd739ff8d4958eae19d7b58b`,
conditioned report SHA-256 `7cf4b3f74c6c54a3f32061a42f12ebce0cdfa1b0daa79ff5cee72751025accbc`.
All 46 packets/590 references regenerate through the v5 CLI. Thirteen
`walkSlow` source clip occurrences and thirteen affected phase-45.25 source
references changed; 105 other selected clip occurrences and 577 references
are exact. All 46 asset hashes changed because asset identity includes the
new source digest. Mesh/joints/sockets, support patches/spans and mappings
apart from source identity are exact. The inherited `conditioning-recipe`
manifest role matches the report recipe hash `01f1e0be`. A focused
regression now guards that inherited role and refuses a wrong recipe digest.
The preliminary `graph/` epoch lacked the role and was rejected by receiving
before runtime. The intermediate `graph-final/` epoch was admitted by
GaimEngine, then superseded when the role regression changed producer identity.
All 46 asset, mapping and reference payload hashes in `graph-verified/` are
byte-equal to `graph-final/`; their producer manifests and bundle identities
remain distinct. Neither earlier graph was overwritten.

Focused profile/job/endpoint tests passed 13/13, and the inherited-recipe
regression passed. At final producer source identity `e4f5d035`, the workspace
`pwsh -NoProfile -File ./run.ps1 -Task verify` passed in 138.0 s: 739
frontend tests, 14 Rust checks, lint, both typechecks, build, integrity and
76 Summary Bank groups with zero warnings. The separate source-only copy
contains 1,405 Git-visible files byte-exact to the workspace at base
`4e25461` before this final record update. It acquired locked npm dependencies
offline, copied the pinned WASM tool as private bytes, and has no GaimEngine
or GenEye sibling. Its final ordinary verify passed in 118.8 s with the same
739 frontend/14 Rust checks. Its ordinary walkSlow CLI reproduced the final
graph's conditioned model, asset, mapping and reference hashes with producer
source identity `e4f5d035`. No task-owned process remains. Receipts and logs are in
`D:/Compact_Evidence/RustSMF/runs/p7c-coupled-public-20261029/`.

Consumer-owned GaimEngine admission passed actual native/WASM 46/590 receiving
on the byte-equal intermediate graph. It subsequently passed fresh 46/590
receiving on final bundle `8e8221ad` at its own producer identity, including
independent source comparison, instance isolation, six-tick restore replay and
owned release. The consumer receipt is
`D:/Compact_Evidence/GaimEngine/runs/coupled-public-receiving-20261029/source-verified/receiving.json`
(SHA-256 `02cad5ce`). Its 637-pose pilot retains one later right-sole planted
drift failure (308.010 mm against 42.026 mm); affected committed
floor/environment, broader replay and full visual acceptance remain separately
source-bound. This producer integration does not close P7C or authorize a
release.
The initial local-retention decision was superseded by the operator's explicit
closeout-and-publish request for verified scoped progress. Full P7C qualification
and installed-product acceptance remain separate from that publication.

<!-- AI-edited: 2026-10-29 | agent=Codex/root | task=p7c-coupled-public | change=record source-bound opt-in graph and explicit consumer boundary -->

<a id="p7c-later-stance-private-20261029"></a>
## 2026-10-29 - Private later-stance sole-constrained trial refused

The endpoint producer remains source-bound to revision `76bc40f`, source identity
`08e53891` and exporter identity `8e7d7229`. Its immutable conditioned GLB
`32837faf` and 46-packet/590-reference bundle `81bc8d68` were held fixed.
This separate private trial authored only left UpLeg/Leg/Foot keys 46–56 under
65 degrees or right UpLeg/Leg/Foot keys 68–86 under 25 degrees. Root, pelvis,
hip-Y endpoint, surrounding keys, other channels, supports and limits were
fixed. No ordinary producer recipe or public graph adopted either candidate.

The preceding private ankle-target family also refused all 45 left fixed-length
targets and all 108 second-screen right targets under the same caps. Its
diagnostic and serialized refusals remain at
`D:/Compact_Evidence/RustSMF/runs/p7c-later-stance-private-20261029/`.

Focused then full-span coordinate searches evaluated 432+990 left and
432+1,368 right candidates against the recorded consumer trajectory, 70 sole
vertices, floor, whole skin and knee-sign guards. The serialized/reloaded
left specimen reduced maximum planted drift from 229.779 to 180.590 mm,
still above the unchanged 42.026 mm limit. Its maximum gap was 27.795 mm
and skin penetration 24.338 mm, both above 21.013 mm. The right specimen
reduced drift from 308.010 to 284.008 mm, with 31.265 mm gap/skin and one
old calibrated knee-sign inversion. Four regenerated p75 endpoint seams
passed; the 60.690 mm start/stop floor failure was inherited from the
baseline. The left 84–89 overlap failure remained exactly unchanged.

Independent GLB reload, unrelated tracks, mesh and bind, and unselected
stored values passed preservation checks. No candidate met the physical
entry criteria, so native/WASM renewal, 46/590 receiving/replay, the
637-pose pilot and a new build were not run for these specimens. This finite
search is a refusal of the measured candidates, not proof that every
correction within the caps is infeasible. Scripts, receipts, specimens and
the compact summary remain in
`D:/Compact_Evidence/RustSMF/runs/p7c-sole-constrained-20261029/`.

<!-- AI-edited: 2026-10-29 | agent=Codex/root | task=p7c-review-recheck-cleanup | change=retain source-bound private refusal without claiming producer adoption -->

<a id="p7c-hip-y-loop-endpoint-20261028"></a>
## 2026-10-28 - Public walkSlow hip-Y loop endpoint producer

At base `76bc40f`, the explicit `rustsmf.skeletal-export-job.v4` recipe
`walkSlow-hip-y-loop-endpoint.v1` admits the already qualified root/body GLB,
its original GLB and source-bound report as three separate inputs. It changes
only the stored walkSlow hip-Y tick-90 float32 value from
`2.3758182525634766` to its tick-0 value `2.137423276901245`, a
`0.23839497566223145 m` correction under the approved `0.24 m` cap.
The source GLB SHA-256 is `255b6353`; the derivative is `32837faf` and
matches the retained private specimen byte for byte. The public baker renews
the accessor bounds, conditioning report and immutable source/recipe/producer
lineage. Older v1-v3 and omitted-option jobs remain on their prior paths.

Independent reload checked all 361 walkSlow quarter poses. Through tick 89,
joint matrices and skin positions are exact. The changed 89-90 interval has
zero root/linear-joint/XZ difference, at most `9.9911e-9 m` skin prediction
error, at most `1.943e-16 m` segment-length difference and minimum skin Y
`0.00024634 m`. The root-relative loop seam is `2.2579e-7 m` skin and
`4.7022e-7` joint-matrix difference. All 20 six-tick transition seams pass;
maximum skin difference is `2.9357e-7 m` and angle `0.027992°`. A real
0.1 m cap refuses before creating publication roots. Focused endpoint, job,
boundary and CLI tests pass 21/21.

The ordinary v4 CLI produced 46 immutable packets and 590 references under
bundle SHA-256 `81bc8d68c96d734e4e635c7ddad1b1de23e67a4bd775a59f6970cf966dc22a9d`.
All 13 walkSlow selected endpoints changed; 577 other references, 36
transition and 69 other selected clip occurrences remain exact. Mesh, bind,
socket, mapping apart from source identity, and support patches/spans are
unchanged. The GaimEngine test-owned bundle reader admits all 46 packets
read-only. Producer source identity is `08e53891` and exporter identity
`8e7d7229`. A separate correction record clarifies that the prior private
decision's `baselineGraphSha256` field actually named the conditioned GLB;
the true baseline bundle is `679c238b`. Original evidence was not edited.

The source-only RustSMF copy contains 1,401 Git-visible source files, no
GaimEngine or GenEye sibling, offline lockfile dependencies and the pinned
WASM tool. Its ordinary CLI independently reproduced the final graph's
walkSlow model, asset, mapping and reference hashes. The first isolated
`pwsh -NoProfile -File ./run.ps1 -Task verify` passed code/Rust checks but
exited 1 because eight Summary Bank groups exceeded byte budgets. Narrowing
their routes and raising only the self-containing bank group to 130 KiB made
`node scripts/verify-context-bank.mjs` pass with 75 groups and zero warnings.
Two full retries using one global `CARGO_TARGET_DIR` then encountered a
cache-sensitive Rust trait failure: `BakeRequestV1` and `AnalysisInputV1`
appeared to lack their source-declared serde traits. The same source passed
the standalone Rust gate in a fresh target before frontend tests ran. Using
Cargo's normal separate target per crate resolved the conflict without a
source or dependency change. The final isolated
`pwsh -NoProfile -File ./run.ps1 -Task verify` passed, exit 0 in 225.9 s:
735 frontend tests, 14 Rust checks, project integrity, 75 context groups,
lint, both typechecks and build. The isolated source is byte-exact to all
1,401 Git-visible workspace files; pinned offline dependencies and no sibling
checkout were confirmed. No task-owned process remained after the run.
Records and artifacts are in
`D:/Compact_Evidence/RustSMF/runs/p7c-loop-seam-public-20261028/`.

Current-source GaimEngine V4 receiving, native/WASM replay, the complete
637-pose P7C pilot and visual acceptance remain consumer-owned and open.
GaimEngine v1, all Rust overlays, shared dependencies, prior controls and
retained evidence were preserved. No commit, push or release was performed.

<!-- AI-edited: 2026-10-28 | agent=Codex/root | task=p7c-hip-y-loop-endpoint | change=record bounded public recipe, immutable graph, isolated proof and consumer boundary -->

<a id="p7c-walk-root-body-20261028"></a>
## 2026-10-28 - Optional walkSlow root/body vertical derivative

At RustSMF `main` revision `76bc40f`, final producer source identity `dd7fa6cf07b4c1aae2d5c0d786db28bf8ee596229efe50c38dcc53630abadef3`
and exporter identity `14eb4a6a609882da3a186858eaa4d8707ea8b95f7c2f4cf639f796f16452371f`,
the separate opt-in source CLI derived the immutable composed bundle `eb6006aa`.
It flattened only walkSlow locomotion-root Y on 91 integer keys and transferred
the complete original vertical component into the existing direct hip carrier.
It made the same transfer in twelve walkSlow start/stop/reversal transitions
with seven or two keys, preserving root XZ/yaw, all rotations, support, skin,
mesh and other clips. The final conditioned GLB SHA-256 is `255b6353`.

Independent reload compared 661 quarter-tick source/world poses across the
gait and all twelve transitions. Maximum joint-matrix and skinned-vertex
differences were both about `1.1921e-7` against existing `1e-4` and `5e-5 m`
limits. This includes fixed ticks 1/25 and the 23-frame left stance. Twenty
entry/exit seams passed, peaking at `2.936e-7 m` skin and `0.028°` against
`0.021012886 m`/`5°`. The first immutable export refused stale pelvis-layer
provenance; the producer renewed it from the transformed clip before final
publication. The first complete graph then failed the GaimEngine test-owned
bundle reader on a stale top-level vertex-order fingerprint. The final graph
recomputes that source-bound fingerprint from every new packet mapping and
passes the same reader with all 46 packets. Its SHA-256 is
`679c238b4702c653db3d675a269eae286293cca37a45bac7a236d8ed2e356e69`:
46 packets, 590 independent references, 13 affected packet selections, and 93
unrelated selected clip payloads and references exact. Emitted transfer
residual peaks at `1.1921e-7 m`; all support patches, sockets, mesh and binds
remain exact. Focused tests, both TypeScript checks, lint and
`pwsh -NoProfile -File ./run.ps1 -Task verify` passed, including the frontend
build and 14 Rust checks. The current RustSMF app needs no GaimEngine checkout
or process for these tests. The bounded contract and retained proof are in
[SKELETAL_WALK_ROOT_BODY.md](SKELETAL_WALK_ROOT_BODY.md) and
`D:/Compact_Evidence/RustSMF/runs/p7c-walk-root-body-20261028/`.

GaimEngine V4 receiving, native/WASM replay, the 637-pose pilot, committed
collision/physical/visual checks and LTS acceptance remain separate and open.
No GaimEngine file, Rust overlay, prior evidence, commit or remote was changed.

<!-- AI-edited: 2026-10-28 | agent=Codex/root | task=p7c-walk-root-body | change=record verified private derivative, graph and consumer boundary -->

<a id="p7c-stance-producer-20261028"></a>
## 2026-10-28 - Versioned left-stance recipe and composed producer graph

At base `76bc40f`, producer source identity `c49c3118ff79c86e2be8a1f9ab287ca28665d2dc9543cd3c4513cccbad42ca6f`
and exporter identity `501a4177cea4ef0c98c810750317e4be0de8a325082f0a3c48dd3634aa0d3a0d`,
the opt-in `walkSlow-left-sole-23-key-trajectory.v1` recipe admitted the selected
private zero-shift/lift/pole correction through the ordinary v3 export CLI.
Exactly 23 keys at ticks 2–24 for left UpLeg/Leg/Foot were authored under the
65-degree stored cap. Start/stop/reversal walkSlow-p25 were regenerated from
corrected phase 22.5; start/stop retained their existing floor recipe and caps.
Existing three two-key recipes, span, pelvis layer, supports, root travel,
GaimEngine v1 and all Rust overlays were unchanged. Omission produced the
prior conditioned model `53a1fd08`, asset `21a32871` and reference `f325008c`
bytes exactly. Strict parser, overlap, floor-cap, source-fidelity, stored-bound,
cancel and forged-provenance regressions passed.

The final-source CLI completed all 46 packets and 590 references. Its conditioned
GLB SHA-256 is `a300a50bde25ab899f45c9cf757f25d14c21f426f279c4a9792627a93d9b322e`;
the first strict-v1-admitted stance-only bundle SHA-256 is
`b57f54d756c061d2ae152c21d822f850328fabf4035173fb4675ee531e4bd156`.
Authored support patches, intervals, modes, spans and anchor were exact to the
previous graph, with source/generation bindings renewed. Independent GLB reload
found 42 unchanged clips, 1,220 unchanged tracks, exact root/pelvis/right-leg
channels, and zero difference across 266 outside-interval samples. The selected
gait rotations matched the private passing specimen exactly. Maximum planted
drift was `0.021273063 m` against `0.042025772 m`; sole gap was
`0.006881490 m` and whole-skin penetration `0.017258070 m` against
`0.021012886 m`. Four p25 seams and dense transition skin passed. The private
finite trial established the same selected 69 rotations under `59.062582`
degrees with 27 segment and knee-sign guards passing.

The captured qualified GaimEngine v1 native and actual-WASM runtimes agreed
exactly at 436 samples per host over the changed four clips. Fifty independent
source references and six-step serialized replay/sibling isolation passed.
The first graph, model and receipts remain at
`D:/Compact_Evidence/RustSMF/runs/p7c-stance-producer-final-20261028/`.

Independent consumer inspection then caught a material integration gap: that
first graph retained the older idle root-Y decomposition, rather than the
passing private idle root/body representation. On a qualified v1 1x/+Z
52-frame idle run it failed with 55.047 mm sole gap and 23.816 mm skin
penetration; the retained `01968fc3` idle graph passed with 2.823 mm gap and
0.482 mm penetration. The failing graph remains a retained control.

The already qualified private idle/root-body transfer was then composed with
the stance-conditioned GLB, changing only matching LINEAR root/hip Y
accessors in idle and 24 start/stop transitions. Dense independent world-pose
comparison across 801 samples differed by at most `1.1921e-7 m`. Immutable
reexport and strict-v1 admission produced 46 packets/590 references under
bundle SHA-256 `eb6006aade20b1f741467ea252b18e7bac43b8457291797f9206d34fcdd75a16`
and conditioned model SHA-256
`b03f78f11c7177395f4c6080fcd36fdf759cb308a942854a863c60e44503bb44`.
Nine packets, 57 unselected clip payloads and 285 source references stay exact
to the stance-only graph. The idle clip is exact to the passing `01968fc3`
graph; 22 other start/stop root/hip curves are exact, while the two corrected
p25 curves preserve their stance rotations and apply the same bounded Y
transfer to the corrected source. All support semantics and four negative
binding controls pass. Captured v1 native/WASM playback agrees exactly at
637 samples per host across idle, walkSlow and three p25 clips; 55 independent
references and six-step replay/sibling isolation pass. The 52-frame idle
control now passes with the same 2.823 mm gap and 0.482 mm penetration as
the retained passing graph, with all owners released. Receipts, scripts and
the integrated graph are retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-stance-idle-composition-20261028/`.

The root/body transfer remains a private derivative, not an ordinary CLI
recipe; productizing it would require a separate producer-contract decision.
Focused authoring/neighbor tests passed 34/34; both frontend TypeScript
checks and `pwsh -NoProfile -File ./run.ps1 -Task verify` passed on the
unchanged product source, including the frontend build and 14 Rust checks.
Current-source GaimEngine receiving, the complete 637-pose P7C pilot,
collision, role/phase, scale/facing, f32 and visual review remain open.
Neither graph proves full P7C qualification or a public release.
The operator chose to leave the verified RustSMF changes local for that pilot;
the Git index, commit and remote were not changed. Automatic command review
blocked removal of four task-owned ignored composition scripts. Exact copies
remain with the retained graph, and
`runtime-data/p7c-stance-idle-composition-20261028/owner.json` records the
local scratch owner and policy-approved cleanup route.

<!-- AI-edited: 2026-10-28 | agent=Codex/root | task=p7c-stance-producer-closeout | change=record source-bound ordinary graph and separate remaining consumer qualification -->

<a id="p7c-left-stance-trajectory-20261028"></a>
## 2026-10-28 - Private whole-stance left-leg feasibility

At clean RustSMF main `c158e0ca`, the immutable 46-packet baseline bundle SHA-256
`01968fc3f68bbb76e9795a51dcdbbde0fa0dd0aea090f43e30acd5e4cdc0f4db`
and conditioned GLB SHA-256 `31e7bcb562e593af5c9f42284a4fe344d56d0d7c93dd137b00168c3c41a11772`
bound a private finite trial. The existing native one-leg solver handled exactly
45 target/pole trajectories and 1,035 stored key frames. Only left UpLeg, Leg
and Foot local rotations at walkSlow ticks 2–24 were candidates; complete
poses at ticks 1 and 25, root, pelvis, right leg, support and limits stayed fixed.
Thirty-five trajectories exceeded the actual 65-degree stored correction cap.
Ten passed all 96 planted quarter poses, approach/exit, 70 left-sole and 3,726
whole-skin vertices, 27 segments, both knee signs, root and opposite leg.

All ten also passed source-backed regeneration of the six-tick start, stop and
reversal walkSlow-p25 transitions from corrected phase 22.5. The regeneration
control matches the original selected tracks to `8.01e-8`. The selected zero
shift, zero lift, zero pole candidate needs at most `59.062582` degrees of
stored correction. Its maximum planted drift is `0.021273063 m` against
`0.042025772 m`; sole gap is `0.006881490 m` and whole-skin penetration is
`0.017258070 m` against `0.021012886 m`. No knee inversions occur and segment
relative change is below `3e-7`. Four regenerated p25 seams differ by at most
`2.608e-7 m` skin, `2.388e-7 m` joint position and `9.508e-6` degrees;
transition penetration peaks at `0.000669072 m`.

Source `exportGLB` emitted a private four-clip specimen SHA-256
`3313a09a9ea9ec6f22db86701dab382f48503dd9762e8c7d89df8a7c1effe3b0`.
Independent reload preserves 42 other clips and 1,220 untouched tracks exactly;
266 outside-interval gait samples differ by at most `1.51e-15 m`. Across 436
quarter-tick samples per host, qualified snapshot native and actual WASM samples
agree exactly. Twenty independent source references pass their declared
tolerances; source/engine skin difference peaks at `1.077e-6 m`. Six-step
serialized checkpoint replay and sibling isolation pass. The four clips were
exported separately because a combined request exceeded the existing 16 MiB
reference limit; no cap or source code changed.

The reproducible plan, all 45 outcomes, corrected p25 receipt, private GLB,
serialization and runtime receipts are retained in
`D:/Compact_Evidence/RustSMF/runs/p7c-left-stance-trajectory-20261027/`.
`p25-final.json` and `runtime-final.json` supersede the two earlier reporting
receipts. Automatic approval review blocked removal of those two superseded
scratch receipts and an empty runtime directory, so they remain explicitly
unselected. No ordinary v3 producer recipe, admitted 46-packet graph, 590
receiving references or 637-pose pilot changed. The next bounded decision is
the explicit 23-key/65-degree producer contract and p25 composition; full P7C
qualification and installed-product cases remain open. GaimEngine v1, all three
Rust overlays, shared dependencies and prior qualification evidence stayed
untouched.

<!-- AI-edited: 2026-10-28 | agent=Codex/root | task=p7c-left-stance-private-closeout | change=record finite strict feasibility, source-backed p25 seams and private runtime proof -->

<a id="private-idle-root-body-20261026"></a>
## 2026-10-26 - Private idle root/body producer graph

At RustSMF source commit `97bdcaf` (producer source identity `854eaf9c`, exporter
identity `2f9b192b`), a private producer trial started from the immutable
`dccaabb7` P7C bundle and conditioned GLB `53a1fd08`. Its declared five-factor
family transfers only idle root Y into the direct hip's LINEAR Y channel at
the same 51 ticks, capped at 0.06 m. The selected factor is zero, with a
maximum transfer of `0.052123450 m`. Other GLB binary accessors, clips,
mesh, binds, weights, indices, X/Z, yaw and support declarations stay exact;
only the two selected accessor bounds change in glTF JSON.

The serialized candidate GLB SHA-256 is `87bded1ae8ddf0e766e1b54f6c9021ca6719f950c99ad329583bae01c51ac207`.
RustSMF's existing reload/export and immutable-generation helpers produced idle
generation `9380dd6b57cb8f1856217bbe7fce04670fa0b509487890e4a097db6150cbbea3`.
Manifest, asset, mapping, references and updated support bindings match their
recorded hashes. A second run verified the exact existing bytes. Across 201
quarter-tick samples, maximum original-world skin difference was
`1.1921e-7 m`, joint-matrix element difference `1.1921e-7`, and weighted normal
palette element difference `4.7684e-7`. Independent source sole gap and skin
penetration remained `0.00282305 m` and `0.00136786 m`. A hypothetical fixed
`0.0001 m` root gives `0.00292305 m` gap and `0.00126786 m` penetration for
the selected factor, below the unchanged `0.02101289 m` 1x limit. This proxy
is not a committed engine result.

The producer then applied the same root/body split to all 12 start and 12 stop
clips, using seven-key linear ramps that preserve their original endpoints.
The maximum transfer is `0.092303135 m`, below the declared `0.1 m` transition
cap. Independent GLB reload across 801 dense samples (201 idle and 25 for each
transition) found maximum original-world skin difference `1.1921e-7 m`,
joint-matrix element difference `1.1921e-7`, and normal-palette element
difference `4.7684e-7`. Only the 25 selected clips' root/hip Y accessors and
their bounds changed; unrelated binary accessors, mesh, binds, weights,
gait/reversal motion and support patches stay exact.

Existing RustSMF export and immutable publication helpers renewed the complete
46-packet graph with 590 references. The bundle is
`D:/Compact_Evidence/RustSMF/runs/p7c-idle-root-body-20261026/graph-v1-contract/gaim-bundle.json`,
SHA-256 `01968fc3f68bbb76e9795a51dcdbbde0fa0dd0aea090f43e30acd5e4cdc0f4db`,
from source model `31e7bcb562e593af5c9f42284a4fe344d56d0d7c93dd137b00168c3c41a11772`.
All 36 transition packets carry idle in their canonical clip selection, so
37 packets contain changed motion and nine single-role packets retain exact
animation payloads and references. An independent file/hash/lineage/support
audit passed for all 46 packets, including 57 exact unchanged clip payloads
and 285 exact unchanged reference samples; wrong-hash, wrong-source, duplicate-ID
and path-escape controls were rejected. Reexport produced the same bundle SHA.
The first retained graph (`4350eb1b`) added a private field to the strict v1
manifest semantics object and was refused by consumer admission before engine
execution. Fresh immutable generations keep that object exactly equal to the
qualified baseline; private provenance stays in the conditioning report,
declared input roles and settings identity. The consumer's strict v1 bundle
reader admitted the corrected 46-packet graph without running the engine.
The focused RustSMF conditioning, planted-idle, export and immutable-generation
tests passed 24/24 without GaimEngine. No application or public exporter source
changed; the private trial is not wired into a v3 job. Committed engine receiving,
root/capsule behavior, entry phases, scale/facing, seams and visual acceptance
remain with the optional consumer. Recipe, reproducible scripts, graph,
support records and verification receipts are retained under
`D:/Compact_Evidence/RustSMF/runs/p7c-idle-root-body-20261026/`.

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=private-idle-root-body | change=record strict-v1 producer graph and receiver boundary -->

<a id="standalone-quiet-uia-20261026"></a>
## 2026-10-26 - Quiet installed UIA continuity and second clean profile

The installed-A app was relaunched minimized with a task-owned fresh WebView2
profile. GenEye verified the exact titled HWND and PID; UIA on its owned
`Chrome_RenderWidgetHostHWND` child exposed the real editor controls while the
top-level Tauri HWND exposed containers only. The repository's
`geneye-installed-control` helper checks PID, executable and creation time
before each semantic UIA action or exact native-dialog child-HWND message.
No physical pointer was moved. Native Windows file dialogs still appeared in
the operator's foreground despite the minimized main window; the operator
closed some dialogs. Active-desktop picker testing was stopped on that report.

The app loaded Signal Robot from a single-model ZIP; saved/reopened its
139,728-byte project; presented both choices from an ambiguous ZIP, canceled
without replacing work, then selected Sable; reported missing-sidecar and
malformed-ZIP errors; saved a 3,150,386-byte Sable project and exported a
2,361,468-byte GLB. Independent project/GLB parsing and sampled continuity
passed for Idle, Run, Sit and Walk, skin and material. The queue saved one GLB,
canceled the next destination and retried only the incomplete item while the
first output hash remained unchanged. Bundled Help opened and closed through
UIA. A separate locked-output attempt reached a Save As dialog, but the operator
closed it before path submission; write-failure behavior remains open. The
installed Transfer tab was reached, but no retarget or animal review completed.

The same installer SHA-256 `01e10593ec5d62d39cd65ac7c2ecca267df9fa2c333d92ac75f70d61a16c79d2`
installed to a second clean task-owned directory. Its separately profiled
minimized app reopened the Sable project and saved byte-identical output:
3,150,386 bytes, SHA-256
`c4cc11c37d8bf71a71f65fdb16a859060343526269288f47225ea15c928d4398`.
Both installed app PIDs and the temporary output-lock helper exited after
identity checks. `D:/RustSMF-Standalone-20261026/` retains the two owned
installation/profile receipts and resulting files. No source graph, GaimEngine,
overlay, shared dependency or retained qualification evidence changed.

GenEye consumer feedback was placed in its local
`C:/DevStuff/GenEye/docs/research-inbox/2026-10-26-1711-rustsmf-quiet-uia.md`.
It records the renderer-child UIA route, current GenEye child-HWND resolution
gap, stale-HWND rejection and the command-policy rejection of a CDP launch.
It now also records the active-desktop dialog intrusion and isolated-desktop
requirement.
No GenEye implementation was changed.
The repository-local UIA method and its possible GenEye extraction boundary are
recorded in [implementation notes](skills/geneye-installed-control/IMPLEMENTATION_NOTES.md).

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=standalone-installed-quiet-uia | change=record installed project queue Help and clean-profile proof -->

<a id="standalone-quiet-installed-20261026"></a>
## 2026-10-26 - Partial installed acceptance and quiet control boundary

On clean main `7b66717`, installed A's `rustsmf.exe` matched SHA-256
`2688ecb8cf5093be700b8101149f94f160e388c0b10ad21ab85c9b581aaa7f13`.
The real Open picker appeared, Escape canceled it, and a second Open selected
`single-model.zip`. GenEye captured loaded Signal Robot at quality `ok`, frame
SHA-256 `2320fe2b9af4a6ebb639a46175033ab813ef66aa72addd0ab564876aae4488d1`.
The picker exposed an owned filename Edit and Open button as UIA panes; exact
child-window messages selected the ZIP without pointer movement. Auxiliary
titleless RustSMF HWNDs were excluded from the app-window target. The owned
test process exited after exact PID, executable and creation-time verification.

The WebView toolbar did not expose actionable UIA elements. GenEye background
and foreground click steps reported execution but caused no Open action, so they
are not accepted as application proof. A direct physical-pointer click opened
the picker but took the operator's cursor; that fallback was stopped. A quiet
local WebView debugging launch was rejected by command policy before execution.
No project Save/reopen, exported GLB, ZIP refusal, queue, Sable, Help or second
profile claim follows from this partial run. A new repository
[GenEye installed control skill](skills/geneye-installed-control/SKILL.md) and
AGENTS.md route require quiet exact-HWND observation and app controls for the
remaining installed cases. The skill validator passed; no new application
binary, source or consumer graph was built.

Read-only P7C composition decision: the retained private 65-degree 23/24 family
changes walkSlow 22.5 through chord interpolation from fixed tick 22. The four
failing p25 transition endpoints compare directly with that 22.5 pose. Their
largest differences are 332.624854 mm skin, 277.768390 mm joint and 19.793460
degrees; the same candidate penetrates 61.520789 mm at 22.5/v3368. A next
private trial must include left keys 22/23/24 and those four dependent endpoints,
with outer 21/25 boundaries and other seams guarded. No producer recipe or
capacity changed; the trial and full P7C qualification remain open.

A private follow-up scan then changed only the tick-22 rotations in the three
left-leg joints while retaining the measured 23/24 correction. Four finite
families tested 466 variants: 13 uniform and 125 independent counter-rotations,
72 single-joint local-axis rotations and 256 deterministic varied-axis
three-joint rotations. All stayed under the 65-degree stored cap; none passed
the unchanged floor/contact limits. The varied-axis best physical score has
52.255439 mm floor penetration at 22.5/v3398 and 65.757777 mm contact gap at
22, both against the 21.012886 mm limit. Target 23–24 drift stayed 7.623032 mm.
These are finite family refusals, not proof that every strict approach fails.
No producer code, exported graph, native/WASM receiver or GaimEngine source
changed. Scripts, measurements and compact summary are retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-left22-24-feasibility-20261026/`.

The three named P7C publication scratch paths were inventoried. The D: copy
contains two junctions to the repository's shared node_modules; the C: candidate
has no reparse points. The checked junction-unlink command and a simple named-ZIP
deletion were both rejected before execution by command policy. All three paths,
their shared targets and the retained qualification evidence remain untouched.

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=standalone-p7c-continuation | change=record partial installed proof quiet-control limit and source-bound P7C decision -->

<a id="standalone-review-20261026"></a>
## 2026-10-26 - Standalone review, recheck and record cleanup

Closeout: the 40 context, project-integrity and guarded Git transaction tests
passed without skips; Summary Bank validation reports 72 groups and no warnings.
No RustSMF process remains at the closeout process inventory. The task-owned
`D:/RustSMF-Standalone-20261026/` source/build/install/profile and fixtures remain
deliberately retained by the standalone acceptance task for its next installed
proof; close any future owned app using its PID/start-time/executable receipt,
then reassess only this named scratch after acceptance. Shared dependencies,
the compact candidate and all referenced logs/proofs remain protected. No bulk
cleanup is authorized. This publication saves verified progress; it does not
close installed acceptance or private P7C drift. Existing P7C attribution/refusal
records below are preserved with their source-bound limitations.

Reviewed local main `7a062c431744bcaf9790343392b2452df7d055f3` plus the
uncommitted standalone changes. Coverage: standalone Summary Bank owners,
launcher/status handling and executable regressions, dependency guard/config
consumers and negative fixtures, generated native-contact exporter test,
packaging configuration, changed documentation and retained command receipts.
This is the standalone change review, not a fresh audit of every unchanged
editor subsystem. The prior baseline is the isolated source inventory and logs,
not HEAD alone or a separately signed review report.

Before record cleanup, all files matched `candidate-source-v2.json` except
`summary_bank.json`; its hash matches the recorded route correction used by final
verify. The source inventories and logs are retained at
`D:/RustSMF-Standalone-20261026/`. V2 identity is
`295881ed54c9070cc0147c0fb0200869ae2b9354256916c6f12360add2932bee`.
The installer was built from v1 identity
`796cc05c6f934067e171f8975d91c76bcd60b9dfe962382aeaec30d8aebdd676`;
the intervening delta changes guards, tests and records, not application inputs.
No application/runtime implementation was edited during this review.

Rechecked closed: explicit optional integration routing, source/config containment
within documented static limits, and final context-budget correction. Retained
`verify-resolved-result.json` reports exit 0 for
`pwsh -NoProfile -File ./run.ps1 -Task verify`, completed 06:33:53 UTC:
723 frontend tests, 17 dependency regressions, three launcher tests and 14 Rust
checks. `lanes.json` records exit 0 for browser 212, journeys 13, strict visuals 3,
retarget and transition native/actual-WASM proofs, desktop smoke and packaging.
`default-e2e-result.json` and `default-e2e.log` additionally prove 212 browser
tests with irrelevant sibling roots and ambient integration variables ignored.
These retained gates were inspected, not rerun or relabeled as installed proof.

New record defect fixed: TODO and acceptance still marked completed automated
lanes pending. Still open/unverified: actual installed dialog workflows, second
clean profile and final resource/evidence closure. Installer A returned 0 and
five resources match; its NSIS bundle marker accounts for the three executable
byte differences. Installer SHA-256 is
`01e10593ec5d62d39cd65ac7c2ecca267df9fa2c333d92ac75f70d61a16c79d2`.
Candidate files remain in
`D:/Compact_Evidence/RustSMF/runs/standalone-20261026/candidate/`.

Selected next batch: installed Signal Robot Open/cancel and project
Save/cancel/reopen through documented GenEye commands and observation, with
independent saved-output continuity checks. Minimized-window focus failure does
not prove an app defect; normal-window relaunch and control capability must be
established before broadening the matrix. TODO owns the exact stopping criteria.
No new native interaction was performed during review.

Protected inventory recheck: 28/28 hashes match the pre-task receipt, including
GaimEngine v1, the three Rust overlays and retained evidence. Existing root/pelvis
and consumer qualification remain unchanged. No owner files, shared dependencies,
scratch or evidence were deleted; no commit, push or publication occurred.

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=standalone-review | change=reconciled source-bound proof and bounded installed pass-down -->

<a id="p7c-left23-24-refusal"></a>
## 2026-10-26 - Private 65-degree left 23/24 trial refused

Completed the selected bounded-refusal branch on main 7a062c4, preserving both
existing modified records below. No producer implementation or public graph was
changed. Source 7b018358/exporter 2f9b192b, baseline asset 21a32871 and conditioned
GLB 53a1fd08 retain the qualified 57/58 identity. Root/pelvis and every accepted
layer remain fixed; this private trial neither occupies a fourth two-key record
nor changes the three-record, span or pelvis-layer contracts.

The recorded family contains 45 candidates: nine ankle targets at keys 23/24
(horizontal shifts 0/10/20 mm toward the hip and vertical shifts -5/0/+5 mm), then
the same nine with four knee-pole offsets -60/-30/+30/+60 degrees. The existing
native contact solver uses maximumPelvisCorrection 0. Only the six selected
left UpLeg/Leg/Foot rotation values are copied through the existing two-key bake.
The actual stored 65-degree cap rejects 35 candidates; all 10 within the cap fail
the unchanged approach floor/contact limits. No candidate is accepted. This is
a finite tested family, not proof that every possible 65-degree solution fails.

The best rejected specimen uses zero horizontal shift, -5 mm vertical shift and
-30-degree pole offset. Maximum stored correction is 64.886750291 degrees.
All 70 left-sole vertices pass at 23/23.25/23.5/23.75: maximum drift 7.623029 mm
against 42.025772 mm, maximum gap 4.848315 mm against 21.012886 mm. However,
approach 22.25/22.5/22.75 adds skin/contact failures: 184 vertex observations over
three poses. Worst penetration/gap is 61.520789 mm at 22.5/v3368, almost three
times the 21.012886 mm limit. Existing drift never worsens across 6,720 left 0–24
vertex observations, but unchanged boundary 22 still drifts 606.981914 mm.

Four existing p25 seams also fail against the changed 22.5 pose:
start@6, stop@0 and reversal@0/@6. Maximum discrepancies are 332.624854 mm skin,
277.768390 mm joint position and 19.793460 degrees versus 21.012886 mm/5 degrees.
Root seam criteria pass. The other 20 transition seams and the 90->0 loop pass;
six independent original idle/start/stop endpoints remain qualified. These are
private-candidate regressions; the retained ordinary graph has not changed.

Actual exportGLB serialization and independent reload preserve 45 other clips,
29 unselected walkSlow channels and all 968 rotation-accessor extrema. The
private component compositor copies exactly six selected rotations from the
ordinary exporter of that reload into a clone of the qualified asset; reversing
those six restores the entire baseline. Candidate GLB SHA a149eadf and private
asset SHA cb2b0099 identify the rejected specimen, not an admitted generation.
Zero-correction, over 65, cancellation and input-immutability controls pass.

Fresh qualified native/WASM comparisons are exact for 361 baseline and 361
candidate gait poses plus 30 transition/reference endpoints: 752 per host.
All 348 outside poses and both 22/25 boundaries are exact. Root/pelvis/right-leg
joint matrices stay exact across 361 poses; all 25,270 right-sole observations
and 16,520 other support observations stay exact. All 27 segments pass with
maximum relative change 3.545932e-7; knee inversion count is 0. Thirteen reloaded
local poses agree with runtime within 0.000000735 m and reproduce the same
penetration witness. Five independent source references and six-step replay
from a JSON-serialized checkpoint pass; the sibling instance stays unchanged.

The first runtime harness attempt stopped after its physical measurements
because it passed a raw mapping without the receiver's derived vertex map.
The corrected mapping/reference/replay slice passed before one complete rerun;
no production code or tolerances were changed. Both attempts released owners.

Next bounded pass-down: read-only approach/p25 composition decision. Examine
only the left-leg 22–23 approach and its four 22.5 seam obligations, using this
refusal and the accepted graph. Determine whether preserving the current p25
pose is compatible with a bounded key/timing family under the 65-degree ceiling,
or whether changed source boundaries and dependent transition rebakes must be
explicitly included. Return one selected private feasibility scope or refusal,
with exact keys, fixed boundaries, seam consumers, controls and requalification
requirements before further authoring. Do not change root/pelvis, anchor 0,
support/thresholds, accepted bakes, public capacity, or extend to full 0–24.

Done When for this trial is the retained reproducible refusal, not a repaired
physical interval. Full P7C planted drift and visual acceptance remain open.
The unchanged source/graph's 722-unit/14-Rust verify, 46/590 receiving/replay and
637-pose pilot are reused, not rerun. Current docs receive context/diff checks;
Summary Bank routes need no path/ownership change. Proof/scripts and the rejected
candidate are retained under
`D:/Compact_Evidence/RustSMF/runs/p7c-left23-24-feasibility-20261026/`, principally
`verification-final.json`, `guard-proof.json`, `serialization.json`,
`bend-candidate-keys.json` and `summary.json`.

All 28 protected descriptors, the 1,173-file qualified engine snapshot and exact
native/WASM outputs match. GaimEngine v1, all three Rust overlays, dependencies
and prior evidence remain intact. Owned native copies, two replay instances,
all asset/model owners release; no shared engine build, dependency copy,
production generation, prior scratch deletion, commit or push occurred.

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=left-trial | change=retained bounded refusal and selected approach/seam decision -->

<a id="p7c-left-early-attribution"></a>
## 2026-10-26 - Read-only left-sole0–24 drift attribution

Completed attribution and selected one private feasibility pass on clean main
7a062c4. Current source7b018358/exporter2f9b192b exactly match the qualified
57/58 cleanup graph. Actual asset21a32871 and conditioned GLB53a1fd08 remain
unchanged. The current Summary Bank conditioning/two-key/pelvis/export routes,
strict admission, exported-boundary restoration, support measurement and retained
qualification were read directly; no context pack was generated.

Fresh qualified WASM sampling covers96 quarter poses in half-open0–24 and70 sole
vertices:6,720 observations,5,998 failing,88 poses with at least one failure.
First violation reproduces2/v3398 at0.043712615010 m; the maximum reproduces
23.75/v3467 at0.673400722680 m. At1.75 all vertices pass; by22 all70 fail.
Tick24 is outside this planted interval; its682.67 mm anchor displacement is a
neighbor diagnostic, not another planted-window observation. The drift limit is
0.042025772142 m and floor/skin limits0.021012886071 m.

At23.75 sole gap is3.797 mm and whole-skin penetration0.519 mm, both passing.
The max-drift vertex displacement splits exactly into world-root contribution
[-0.197170,-0.204932,-0.163737] m and residual-body contribution
[0.139313,0.204894,-0.507174] m. These are vectors, not additive distance claims:
horizontal magnitudes256.29/525.96 mm combine to673.40 mm. The decomposition
applies the current root to the anchor residual pose; root stays authoritative.
The sole's deviation from its anchor shape carried by the current foot frame is
only5.149 mm. Toe local rotation is unchanged at the witnesses; all70 vertices
have foot/toe weights,47 also have at most3.653% lower-leg weight. This points to
stance translation/leg coordination, with a small deformation residual, rather
than a floor-gap failure or a new57/58-layer regression.

All6,720 targets pass the conservative unrestricted-descendant rotation reach
sphere screen; minimum slack including its10-micrometer allowance is51.678 mm.
Actual-point containment passes, and independently reloaded GLB skin agrees with
WASM within the recorded sub-micrometer error. This necessary condition neither
proves an IK solution nor an angle-limited recipe. Prior same-byte full native/
WASM parity,46/590 receiving/replay and637-pose pilot are reused, not rerun.

A rigid-anchor ankle diagnostic separates geometric reach from correction size.
At23.75, fixed hip to anchor ankle distance is1.473727 m within1.732611 m total
leg length. Keeping that exact ankle target requires63.572575 degrees knee bend
versus5.000003 currently, a58.572572-degree difference; at2 the difference is
8.145419 degrees. Exact ankle restoration is stronger than the contact limits,
so this does not prove that every25-degree candidate is impossible.

Selected next batch: private fixed-root left UpLeg/Leg/Foot rotation keys23/24,
65-degree maximum actual stored correction per joint, affected interval22–25,
fixed complete boundaries22/25 and unchanged left anchor0.65 degrees is a bounded
experiment motivated by that diagnostic, not a proven sufficient or minimum cap.
Pelvis and root channels, selected translations/scales, toe channels, support
vertices/intervals/modes, limits and every accepted bake remain fixed.

Done When: a private serialized/reloaded candidate makes all70 sole vertices
pass drift/gap at23,23.25,23.5,23.75; all13 quarter poses22–25 retain skin,
contact, segment, knee and seam guards and do not worsen existing drift. Both
boundaries and all outside poses/root are exact; the right24/25 repair remains
qualified. Zero/over-cap/cancellation/immutability controls and native/WASM/
serialized replay must pass. Otherwise retain the bounded refusal and stop;
do not widen angle, keys, joints, move the anchor or add pelvis translation.
Boundary22 already fails at606.982 mm and stays unchanged; full0–24 drift,
other planted intervals, full P7C and visual acceptance remain open.

Current public admission already uses all three two-key records (right43/44,
left87/88,right24/25), its single span and pelvis layer. The trial may not insert
a fourth public record, replace an accepted bake or change that cap. A feasible
private result needs a separate bounded integration/capacity decision, followed
by ordinary46/590 receiving/replay,637-pose pilot and full verify if admitted.
No correction was authored in this attribution; no public graph or API changed.

Compact measurements, read-only scripts, selected controls and preservation
receipt are in `D:/Compact_Evidence/RustSMF/runs/p7c-left-early-attribution-20261026/`:
`attribution.json`, `ankle-anchor.jsonl`, `selection.json`, `summary.json`.
Only TODO/HISTORY change. Context/diff checks cover those records. Existing
engine source/output identities, v1, three overlays, dependencies and retained
proof stay protected. Asset/model owners release; no native process, shared build,
dependency copy, scratch deletion, commit or push is part of this pass.

<!-- AI-edited: 2026-10-26 | agent=Codex/root | task=left-attribution | change=measured early stance and selected private bounded feasibility -->

<a id="p7c-pelvis-scratch-policy-recheck"></a>
## 2026-10-25 - Publication scratch policy recheck

The operator authorized only 57/58 publication scratch cleanup and TODO upkeep.
On main e9ca5ec, the named isolated candidate still contains 1,390 ordinary files,
32,474,567 bytes and two dependency junctions. The bounded inventory excludes
both shared targets. Automatic approval review rejected even a nonrecursive,
literal-path removal of the frontend node_modules junction: "blocked by policy".
No deletion command executed. No other deletion method was attempted afterward.
The cleanup remains blocked pending host permission for those named operations;
TODO retains the exact batch. Earlier runtime-data publication scratch is outside
this request and remains untouched. No source change, commit or push is included.
Inventory, preservation checks and the cleanup receipt remain beside the existing
publication receipt as `scratch-cleanup-inventory.json` and `scratch-cleanup.json`.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=pelvis-scratch | change=recorded exact policy blocker and retained ownership -->

<a id="p7c-pelvis-layer-publication"></a>
## 2026-10-25 - Pelvis-layer publication closeout

The operator authorized the verified57/58 integration and provenance cleanup for
main through guarded gitpush.ps1. The seventeen-file batch preserves the reviewed
producer bytes and source-bound 722/14,46/590 and637-pose receipts below. The pilot
still fails only planted drift; TODO retains early0–24 attribution. Publication
checks bind the staged tree, isolated candidate and remote main in the retained
`p7c-pelvis-layer-publish-20261025` receipt. No installer/release work is included;
prior policy-blocked scratch, engine/dependencies and retained proof stay intact.
Guarded publication saved23ff1ff with remote alignment. Automatic approval review
then rejected deletion of the new isolated candidate as "blocked by policy".
The candidate and both dependency junctions remain retained; TODO names the batch.
No alternative deletion route was attempted; the publication receipt owns its
inventory and preservation check.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=pelvis-publish | change=recorded authorized scoped closeout -->

<a id="p7c-pelvis-layer-review-cleanup"></a>
## 2026-10-25 - Pelvis-layer review, recheck and provenance cleanup

Complete with verified limitations, locally on main e09859a; no publication.
Review/recheck inspected the layer, fidelity/export/job/CLI consumers, contracts,
tests and retained ordinary/receiver proof before cleanup. Prior tick-59 leakage
remains closed. One new provenance finding reproduced against the qualified
White Wolf report: sparse after snapshots bypassed `some`, and a negative meter
claim near zero fit the comparison tolerance. Cleanup visits every snapshot slot
and rejects negative or over-bound requested/stored meter claims. Six focused
tests pass, including four sparse snapshots and both negative meter fields;
valid zero-correction restoration and input immutability remain proved.

Repaired producer identity:
7b018358502ffe1e40acc29e74c27ae7152790594ec38d8bb8b6370ef8c9953c;
exporter 2f9b192b9233a52607654356f8c61ed79fb310084e8d74605b7aa1cf2ba73da6.
All 46 actual ordinary exports were renewed: conditioned GLB, asset, mapping and
590 reference bytes exactly match the prior qualified graph. Support patches,
intervals and modes also match. This reuses the prior dense/root/350 outside-pose,
968 accessor-extrema, segment/knee/seam and native/WASM proof by identical input
bytes and unchanged qualified engine outputs, rather than claiming those dense
commands were rerun. Captured engine qualification remains f280d357 /1173 files.

New-source actual receiving/replay passes 46/590, instance isolation and six-tick
restore. Binding/refusal checks pass. The actual 637-pose pilot with 55 independent
references completes; expected exit 1 retains only walkSlow/soleDrift, identical
to the prior measurement. Target57.75 remains 40.30 mm drift, 14.24 mm gap and no
skin penetration; global maximum remains 673.40 mm at23.75. No motion, root,
support, threshold or accepted bake changed. Full P7C/visual remain open.

`pwsh -NoProfile -File ./run.ps1 -Task verify` exits0 in160152ms on stable
source: 722 frontend tests and all14 Rust verification checks. The focused six
tests exit0 in1622ms. Final context/diff checks and preservation receipts are in
`D:/Compact_Evidence/RustSMF/runs/p7c-pelvis-layer-recheck-20261025/summary.json`.
All17 pre-existing task paths remain; the index and HEAD are unchanged. GaimEngine
v1, three Rust overlays, shared dependencies and retained proof are preserved.
Receiver-owned assets/native copies release; immutable qualification graphs stay
retained. Policy-blocked publication scratch remains untouched. TODO retains the
next read-only left-sole0–24 attribution/selection batch before further authoring.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-pelvis-layer-review-cleanup | change=recorded reproduced refusals source renewal and bounded next batch -->

<a id="p7c-pelvis-layer-integration"></a>
## 2026-10-25 - Ordinary bounded pelvis-layer producer integration

Completed local producer integration on main e09859a. Final source identity is
adda572413fcb02f6436f046109d0c39567e8841db658a4dfce036c34ae73cd6;
exporter 6feb5a70d1508c4c3a64d546e8302a193b7ce038535842eb4f7640c3fea84de4.
Job v3 explicitly admits one NLERP `pelvisLayerBake`: two interior pelvis
positions and two independent three-joint rotation chains, bounded by 3% rest
height and 25 degrees. Source pelvis topology, full finite channel grids, roles,
exact fields, terminal conflict, requested/stored meter caps and actual stored
rotation corrections validate. Legacy three-record/span caps and omitted jobs
retain their behavior; the actual legacy GLB/asset/mapping/reference bytes match.

The new layer runs last. Fidelity reverses it before checking older selections
and every original joint matrix, while retaining descriptive final differences.
Export independently binds height to the rest mesh, restores the source baseline,
samples older selections from the intermediate qualified curve, and copies only
new selected components from the final GLB. Source references remain independent.
No source-root-wide, gait-wide or descendant exemption was added.

Five focused tests cover strict/sparse/role admission, parent-scale meter bounds,
immutable caller/clip data, layer-only ordinary CLI, late cap/cancellation refusal,
missing fidelity selection, overlapping span order and component preservation,
stale values, forged height/meters and invalid correction provenance. Neighboring
tests remain included in the final canonical suite. Initial fixture/bootstrap
errors were corrected before proof.

Actual dense integration initially exposed a new nominal 59 leak: the older span
was still sampling the final curve. The regression now spans both sides of the
new layer and compares older selected keys with the intermediate export. The
corrected graph proves all 1173 emitted body keys outside 57/58 and all 350
outside/boundary poses exact, including 59. All 64 unselected components at
57/58 remain exact; the entire ordinary clip body matches the private compositor.
No tolerance or time-grid change was used.
The initial source/run is retained as superseded; its passing receiving/canonical
checks do not substitute for the final source's complete proof.

All 46 ordinary CLI jobs complete with 590 references and one shared conditioned
model 53a1fd087d521c7177ce13cc391648fa2def4a159aa8fbca270bfae464d9aff5.
All 968 rotation accessor extrema are exact. The seven selected track arrays match
private feasibility exactly; 45 other clips and 25 unselected walk channels stay
exact. Older report semantic fields remain exact. Idle contact solver source is
unchanged; its executable identity is explicitly renewed rather than substituted
for the old identity. Both identities remain in `idle-runtime-provenance.json`.

| Done When proof | Final ordinary result |
| --- | --- |
| Target 57.75 | All 70 sole vertices: drift 0.040300494696 m; gap 0.014237713937 m; whole-skin penetration 0; unchanged limits pass |
| Stored caps | Pelvis 0.120142483529 m <0.126077316425; rotation 17.477739055636 degrees <25 |
| Dense/gait | All 13 local poses and 361 full gait poses pass physical/kinematic guards; native/WASM exact at 752 compared samples per host |
| Root/outside | Locomotion root exact; 350 outside/boundary complete poses exact; both 13-pose arcs exact |
| Affected span | All 77 poses checked: 66 unchanged and 11 affected/requalified; 27 stable segments, no knee inversion |
| Reload/runtime | Maximum 3.704360134e-7 m; raw nominal boundary residual 2.430764861e-7 m remains visible; emitted boundaries exact |
| Seams/endpoints | Loop, 24 transition seams and six independent endpoint comparisons pass |
| Receiving/replay | All 46 packets/590 references, instance isolation and restored six-tick replay pass |
| Actual pilot | 637 poses/55 independent references measured; only known walkSlow/soleDrift fails; skin passes |
| Canonical | `pwsh -NoProfile -File ./run.ps1 -Task verify` exits 0 in 138,095 ms; 721 frontend tests and 14 Rust checks, lint/types/dependencies/build pass |

The actual pilot correctly exits 1 for remaining drift. First/max global drift
witnesses at 2/v3398 and 23.75/v3467 are unchanged. The left 44–58 window maximum
improves from 0.270333727838 m at 57.75 to 0.229779027602 m at fixed 56; its earlier
failure remains. All other support-window first/max witnesses are exact.
This closes bounded producer integration, not full planted drift/P7C/visual
acceptance. TODO selects read-only early 0–24 drift repair selection.

The final qualified bundle is
cac41d57d08283e58e6b126079f658c655c7d299558620eff38129adde67b360.
Source-bound jobs, reports, graph, native/WASM proof, commands/exits and source
snapshots remain at
`D:/Compact_Evidence/RustSMF/runs/p7c-pelvis-layer-final-20261025/`.
The superseded boundary-failing attempt remains at
`D:/Compact_Evidence/RustSMF/runs/p7c-pelvis-layer-integration-20261025/`.
All original private trial and qualification evidence stays immutable.

The 71-group Summary Bank adds one focused pelvis route. Measured consumer growth
requires bounded context/export/two-key budgets 126/244/122 KiB; the new route is
128 KiB. Defaults and the 256 KiB ceiling are unchanged. Final context/diff checks
cover record-only updates after the canonical source/test/bank snapshot.
All 28 protected files, the 1173-file captured engine map and qualified outputs
match. Owned assets/models/native copies release on final and failed runs; no
shared engine build, dependency copy or owned service remains. Previously blocked
publication scratch remains retained. No Git staging, commit or publication.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-pelvis-layer-integration | change=qualified ordinary producer graph and fixed intermediate boundary sampling -->

<a id="p7c-three-percent-translation"></a>
## 2026-10-25 - Three-percent pelvis-translation feasibility passes

Completed the selected private stored-key 57/58 trial on main e09859a,
source 9f7a2378/exporter 644013c1. Fixed pelvis orientation, zero correction at
56/59, original anchor 44, root and all physical thresholds remain binding.
No production source/API change or ordinary generation is admitted in this pass.

The unchanged Rust pose-contact batch adapter seeds both stored ticks and a
diagnostic 57.75 frame. Nine fixed target combinations use left ankle shifts of
20/30/40 mm toward the hip and floor lifts of 0/10/20 mm; the right ankle keeps
its original swing position/orientation. Five combinations refuse solver
residual, three stored-key candidates fail sole gap, and the 40 mm/10 mm family
passes. No search bound, rotation cap or contact threshold was widened.
Requested solver pelvis displacement is at most 0.120142505951 m. Actual stored
pelvis displacement is 0.120142483529 m (cap 0.126077316425 m); maximum dense
displacement is 0.120142283020 m. Maximum stored/dense leg corrections are
17.477739055636/17.477709988402 degrees, below 25.

Actual `exportGLB` writes the 2,088,672-byte candidate, independently reloaded as
f46279dba1cc9f733940c81720567cdd3b6b36c2d5c3052d7f1b89b80d32d232.
All 968 rotation accessor extrema are exact. All 45 other clips and 25 unselected
walk channels stay exact. Selected tracks retain every unselected value and
nonadjacent tangent. This is actual serialization, not a byte-patched GLB.

The private emitted compositor clones the qualified v1 asset and copies only
12 local leg rotations and two pelvis positions at 57/58 from the ordinary
exporter of that independent reload. Its hash is
bba19fff3be82b7af4925f2c74f801039fcb4754ba21788e22ed5efd93509735.
Root, mesh, joints and all unselected emitted components/keys remain exact.
References sample the reloaded GLB independently. The compositor is not a public
job/generation and does not bypass existing public admission for qualification.

| Done When proof | Observed result |
| --- | --- |
| Mandatory 57.75 target | All 70 sole vertices: drift 0.040300494696 m <0.042025772142; gap 0.014237713937 m <0.021012886071; skin penetration 0 |
| Local dense region | All 13 poses 56–59 pass skin/active-sole/cap checks |
| Full gait | All 361 native/WASM gait poses exact; whole-skin maximum 0.020938074220 m passes |
| Outside and boundaries | All 350 emitted outside/boundary poses exact; root exact throughout |
| Existing span | All 77 poses rechecked: 66 unchanged, 11 affected and physically/kinematically requalified |
| Other guards | Both 13-pose arcs exact; 27 stable segments, maximum relative change 3.546e-7, no knee inversion |
| Seams/references | All 24 transition seams, loop closure and six independent endpoints pass; 752 compared native/WASM samples per host |
| Reload/runtime | Maximum 3.704360134e-7 m; unchanged tolerances |
| Reversal/refusal | New raw/emitted layer restores baseline; old reports refuse composed final as stale, then pass after reversal; no report rewrites |
| Lifecycle/caps | Abort-before-bake/native-spawn, zero and over-cap controls pass; originals immutable |

Raw GLB nominal boundary sampling retains a visible 2.430764861e-7 m timestamp
residual. The private emitted component policy preserves 56/59 exactly; no time
grid or tolerance was changed. Public integration must reproduce this preservation,
not reuse a raw-GLB boundary comparison as emitted-runtime proof.

All six support windows retain explicit before/after first/max witnesses.
The affected left 44–58 maximum drops from 0.270333727838 m at 57.75/v3398 to
0.229779027602 m at fixed 56/v3398; its first violation 46.5 stays unchanged.
Every other window's witnesses are exact. Global drift first 2/v3398 and maximum
23.75/v3467 remain unchanged, so this target repair does not close planted drift,
the entire 44–58 window, full P7C or visual acceptance.

Evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-three-percent-translation-20261025/`:
`seed.json`, `screen.json`, `candidate-keys.json`, `serialization.json`,
`verification.json`, `support-window-witnesses.json` and `provenance-order.json`.
The source/model-bound records retain before/requested/stored values, solver
source/executable identities, caps, anchors and actual commands/exits.
All 28 protected files, the 1173-file captured engine source map and qualified
outputs match. Eighteen asset owners, two verification models and the owned
native copy release; other runners release their own models and native solver
copy. No shared engine build, dependency copy, service or public generation.

### Next bounded producer integration

TODO selects one explicit NLERP producer layer for this two-key pelvis position
and coupled leg rotation footprint, with the same 3%/25-degree caps. Keep the
three-record two-key cap, single bounded span and all legacy jobs unchanged.
Admission must name the authorized pelvis/leg components without broad source-root
or gait exemptions; cancellation and late refusal publish no candidate.
Reverse this new layer before checking older report values and restoring their
union. Preserve unselected emitted components at nominal times and independent
GLB references; do not rewrite old reports to conceal overlap with the span.

Reproduce the measured keys through ordinary CLI serialization, exact accessor
extrema and dense preservation/kinematic controls. Then renew all 46/590 actual
receiving/replay and the actual 637-pose pilot on the captured qualified engine,
and run the full local verify/build on the implemented source. Keep remaining
drift explicit. Those new public graphs/gates are not claimed by this private
trial; unchanged production source retains its prior 716 frontend/14 Rust proof.
Update affected docs/Summary Bank only with the actual new ownership/interface.
No engine v1, overlay, shared dependency, support, threshold or release change.
No Git publication is selected. Final context validation passes 30 tests/70 groups;
`git diff --check` passes. Summary Bank ownership/paths remain unchanged.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-three-percent-translation | change=proved private stored-key feasibility and selected bounded producer integration -->

<a id="p7c-revised-translation-cap"></a>
## 2026-10-25 - Revised pelvis-translation cap decision

Decision: select one revised offline trial with Euclidean pelvis translation
bounded by 3% of rest-skin height, 0.126077316425 m for White Wolf. This replaces
only the 2% trial cap; no other motion, physical or resource limit changes.
The fixed-orientation family retains the six UpLeg/Leg/Foot correction caps of
25 degrees, stored ticks 57/58, fixed boundaries 56/59 and unchanged anchor 44.
The earlier 2% refusal remains valid evidence and is not rewritten.

The revised bound exceeds the necessary 0.097050389201 m displacement while
remaining a single bounded engineering trial. To avoid repeating a known
geometric contradiction, recomputed all 70 target spheres at 57.75 with one common
scene-root translation vector [-0.030,-0.097,-0.074] m. Its norm is
0.125638369935 m, strictly within the new cap. The maximum target-cylinder
distance minus conservative leg radius and safety is -0.028587790477 m.
All 70 necessary sphere conditions therefore admit this translated hip position.
The control allows unrestricted leg rotations: it does not establish the
25-degree key bound, an actual skinned pose, contact clearance or feasibility.
Use it as a possible search seed, not a prescribed authored solution or promised
rotation-cap success. Final stored and interpolated corrections still need proof.

### Requalification plan and stopping condition

Inherit the [accepted affected-pose plan](#p7c-pelvis-translation-contract), with
the translation cap changed to 3% only. Compose after root extraction and the
existing bakes. Pelvis orientation/scale, toe and upper-body local channels stay
fixed. Convert scene-root meters through the actual parent transform; all
LocomotionRoot values and sampled transforms remain exact. Check requested,
stored float32 and dense displacement norms against the revised cap; refuse
overflow, failed/cancelled solves or changes outside the selected footprint.
No automatic widening, extra keys, pelvis rotation or tolerance changes.

Require an actual stored 57/58 candidate before claiming feasibility. At 57.75,
all 70 original left-sole anchors must satisfy the unchanged drift and absolute
floor limits and all 3726 skin vertices must pass penetration. Measure all 13
quarter poses 56–59 plus the full 361-pose gait. Preserve existing passing criteria,
do not worsen other remaining drift windows, and retain the original failing
boundary 56 rather than claiming full 44–58 planted-window closure.

Outside (56,59), complete poses and unselected stored components/tangents remain
exact; 56/59 boundaries remain exact. Within the overlap, requalify all affected
descendants and skin, both legs' lengths/knee signs, the prior 77-pose span region,
both 13-pose arcs, terminal/loop closure, 24 seams and six independent endpoints.
Prove actual native/WASM and reload/runtime agreement, immutable baseline data,
zero/over-cap/refusal controls, reverse-layer restoration and owned cleanup.
Prior world-pose equality inside the footprint is not reused as candidate proof.

Only a passing private trial selects a separate narrow producer integration.
No shipping recipe, gait-wide fidelity exception or old report rewrite is
accepted by this decision. Integration must prove ordinary serialization,
component-preserving export and independent references, then renew 46/590
receiving/replay, the actual 637-pose pilot and full local verify/build on the
new source. Report all remaining drift and visual acceptance limits explicitly.
Failure retains the bounded refusal without changing the API or engine.

This pass edits records only. Baseline main e09859a/source 9f7a2378 and all 28
protected file hashes match. GaimEngine v1, the three Rust overlays, captured
qualification, dependencies and retained evidence stay unchanged. Summary Bank
paths/ownership need no update. Read-only Node cap/sphere controls exit 0.
Final context validation passes 30 tests/70 groups; `git diff --check` passes.
No new build, runtime qualification, motion authoring or publication is claimed.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-revised-translation-cap | change=selected evidenced 3-percent trial and retained affected-pose qualification requirements -->

<a id="p7c-pelvis-translation-trial"></a>
## 2026-10-25 - Bounded pelvis-translation trial refused

Completed the selected 57/58 trial's necessary-condition/refusal branch against
main e09859a, source 9f7a2378/exporter 644013c1. Pelvis orientation stays fixed;
the accepted displacement cap is 0.084051544284 m. The prior fixed-hip bound
already exceeds that cap. This comparison was missed when selecting the cap;
the contract record is corrected by this refusal, without widening its bounds.

Fresh qualified native/WASM samples agree exactly at anchor 44 and all 13 quarter
poses 56–59 (14 samples). Recomputed all 70 target bounds at 57.75 using the same
original anchor, support and limits. Six targets remain unreachable even if
leg/toe rotations are unrestricted, a superset of the 25-degree stored-key family.
At v3411, required radius is 2.285956064283 m and the conservative leg radius is
2.188895673545 m. After 0.00001 m safety, the deficit is 0.097050390738 m.
Translation can reduce target-cylinder distance by at most its norm; weighted
affine radius inflation adds at most abs(sum(weights)-1) times that norm.
The cap's maximum effect is 0.084051545614 m, leaving a strictly positive
0.012998845124 m residual. Thus no stored 57/58 candidate can meet the mandatory
57.75 target while respecting this cap, fixed pelvis orientation and all other
trial constraints. At least 0.097050389201 m (2.309306510155% height) is necessary;
that is a lower bound, not a sufficient cap or a feasible solution.

Reload/runtime error is below 9.41e-8 m. Zero and exact-cap translation controls
are admitted by the trial's cap check; a 1-micrometer over-cap control refuses.
Original track arrays, asset/model bytes and root stay unchanged. No motion
candidate, delta layer, serializer change or public recipe is authored. Candidate
skin/kinematic/seam/endpoint qualification and new 46/590/637 renewal do not run:
the required target is already provably impossible. Their baseline proof remains
valid and is not represented as passing proof for a new candidate.

Exact command and results are retained in
`D:/Compact_Evidence/RustSMF/runs/p7c-pelvis-translation-feasibility-20261025/`:
`trial.mjs`, `feasibility.json` and `translation-bounds.json`. All 28 protected
files, six frozen source/test/bank inputs, the 1173-file captured engine source
map and qualified outputs match. The asset, model and verified native copy
release; no shared builds, dependency copies or owned processes remain.
Prior 716 frontend/14 Rust build proof is reused for unchanged production source.
Final context validation passes 30 tests/70 groups; `git diff --check` passes.
No implementation test is claimed.

TODO requires an explicit translation-bound decision or retention of refusal.
No larger cap is authorized here. Locomotion root, engine v1, Rust overlays,
supports, thresholds, shared dependencies and all retained evidence stay fixed.
Planted drift, full P7C and visual acceptance remain open. No Git publication.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-pelvis-translation-trial | change=proved cap refusal and preserved unimplemented requalification boundary -->

<a id="p7c-pelvis-translation-contract"></a>
## 2026-10-25 - Bounded pelvis-translation contract decision and requalification plan

Decision: permit one offline feasibility family against published main e09859a,
producer 9f7a2378/exporter 644013c1. The prior all-rotation certificate's 23.6 mm
lower reach deficit justifies testing translation, not admitting a shipping API.
No motion, solver, parser, serializer or engine implementation changes in this
decision. The existing idle translation mechanism is an implementation reference;
its idle-only source-fidelity exception must not be applied wholesale to a gait.

### Accepted trial boundary

Select walkSlow pelvis mixamorigHips position and both direct UpLeg/Leg/Foot
rotation chains at stored ticks 57/58 only. Changed interpolation is confined to
(56,59); correction is zero at 56/59. Tick 44's original left-sole anchor, clip
duration, calibration, supports, unsupported spans and physical thresholds stay
fixed. Pelvis orientation/scale, toe and upper-body local channels stay fixed.
All other clips and local channels retain the qualified baseline.

Apply an additive layer after locomotion-root extraction and the accepted
rotation bakes. Never feed the correction back into root extraction. Every
LocomotionRoot position/yaw/scale value and every sampled root transform must
remain exact. Scene-root displacement is measured in meters after parent scale
and rotation; do not mistake raw pelvis-local units for meters.

The trial cap is Euclidean pelvis displacement at most 2% of rest-skin height,
0.084051544284 m for this model, and at most 25 degrees per actual stored
UpLeg/Leg/Foot correction against the current qualified pose. Check requested,
stored float32 and dense interpolated values; refuse out-of-bound results.
These are selected engineering trial bounds, not measured feasibility or relaxed
contact limits. No widening within this batch. The existing three-record cap,
single 18-key span and source-root exclusions remain unchanged in public code.

Existing recipes/reports/model remain immutable baseline evidence. A trial may
compose new deltas over the right 48–65 span only at 57/58 and adjacent intervals.
Within that footprint, exact prior descendant world-pose equality is replaced
by fresh qualification, not silently claimed preserved. Outside it, exact pose
and stored-key/tangent preservation remains binding. Do not rewrite prior
reports to make changed final values look like their original qualification.

### Feasibility proof and refusal controls

First test the mandatory 57.75 target: all 70 left-sole vertices must satisfy
their original horizontal drift anchors and absolute floor limits, and all 3726
skin vertices must satisfy the existing penetration limit. A necessary reach
screen alone is insufficient. Require an actual stored-key/chord candidate;
then independently reload it and compare the emitted pose. No byte-patched
artifact qualifies as ordinary producer integration.

Measure all 13 quarter poses 56–59 and the full 361-pose gait against the current
baseline, reporting each support window's first/max witnesses. Existing passing
criteria may not fail; other remaining drift windows must not worsen. At fixed
boundary 56, baseline drift already fails: preserve and report it rather than
claiming this local witness trial closes the entire 44–58 planted window.
For affected phases other than the required target, introduce no new failed
criterion and do not increase baseline drift maxima. Measure every descendant
and every skin vertex, including upper body and the opposite swing leg.

Recheck both legs' lengths, calibrated knee signs/no inversion, all 77 poses of
the prior 47–66 span region, both 13-pose accepted arcs, terminal/loop closure,
all 24 slow-walk transition seams and six independent endpoints. Outside (56,59),
compare complete poses exactly. At 56/59, compare complete boundary poses and
root exactly. Within the overlap, old exact span comparisons are diagnostic;
the existing physical/kinematic limits are the acceptance authority.
Compare actual native/WASM samples and serialized/runtime poses under existing
tolerances. Release all owned models/assets/native copies on failure/cancel;
zero-correction and rejected over-cap trials must preserve baseline clips/data.

Retain a compact source/model-bound before/requested/stored delta report, bounds,
anchors, affected-pose diff and actual commands/exits. Prove reversing only this
layer restores the qualified three-recipe model before applying any older
report-based fidelity restoration. No broad gait or descendant exclusion is
permitted. Failure closes this bounded family with evidence and no API changes.

### Integration gate after a passing trial

A successful private trial is a pass-down to a separate narrow producer contract
implementation, not public admission in this decision. It must compose provenance
in reverse layer order for fidelity/export baseline restoration, preserve
unselected emitted position/rotation/scale components despite float32 key times,
and retain independent GLB references. Do not overload the idle exception, relax
old parsers or silently replace the occupied three-record selection.

Before calling any integrated candidate qualified, run focused admission,
composition, stale-report, cap, cancellation and boundary tests; ordinary CLI
serialization with exact accessor extrema; then all 46/590 receiving/replay and
the actual 637-pose pilot against the same captured engine qualification.
Keep any remaining drift failure explicit. Finish the full local verify/build
gate on that source, update TODO and retain proof. No engine v1/schema, Rust
overlay, dependency, support, threshold, release or publication change follows
from this plan. Broader planted-drift and visual acceptance remain separate.

Current decision checks match producer/exporter identities and all 28 protected
files. Existing qualification evidence remains at its bound paths; no models,
clips, jobs or shared dependencies were written by this decision. Summary Bank
ownership/paths need no change. Final context validation passes 30 tests and
70 groups with zero warnings; `git diff --check` passes. No build or runtime
qualification is claimed for the unimplemented trial.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-pelvis-translation-contract | change=accepted bounded trial and explicit affected-pose requalification plan -->

<a id="p7c-integration-publication-closeout"></a>
## 2026-10-25 - Three-recipe integration and drift-screen publication closeout

The reviewed main publication candidate contains the shared three-record cap,
all-pairs admission and union provenance tests, ordinary right24/25 integration,
fixed-hip and pelvis-rotation refusal records, and corrected current contracts.
Its 13 named paths exclude engine sources, overlays, dependencies and evidence.
Source9f7a2378 and exporter644013c1 match the verified working-tree candidate;
all six frozen code/test/bank inputs match the passing716 frontend/14 Rust
canonical build. The actual ordinary46/590 receiving/replay and637-pose pilot
remain bound to that source and are reused without regeneration.

The pilot's retained `node scripts/humanoid-floor-pilot.mjs` invocation exits1
for baseline walkSlow/soleDrift only; exact bundle/build-receipt arguments and
result remain in the integration run's `actual-floor-pilot-command.json`.
Skin passes. This is verified progress preservation, not full P7C or visual
acceptance. TODO retains the explicit translation-contract decision; no such
motion family, exception or affected-pose waiver is included in this candidate.

Closeout rechecks all28 protected files, the1173-file captured engine source
map and qualified outputs. The guarded Git transaction suite passes10 tests.
The isolated staged candidate reuses the existing task-owned publication copy;
the original archive stays unchanged and no new large copy or dependency copy
is made. Its context gate and exact tree/allowlist checks precede the guarded
`gitpush.ps1 -StagedOnly` transaction. Confirmed commit, remote identity and
post-push preservation checks belong to the compact publication receipt at
`D:/Compact_Evidence/RustSMF/runs/p7c-integration-publish-20261025/publication.json`.

Retained qualification/refusal proof stays at its existing paths. No task-owned
services remain. The previously policy-blocked candidate archive/directory stay
retained and tracked in TODO; this closeout does not retry deletion through a
different route. No release, installer, deployment or engine change is selected.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-integration-publication | change=bound scoped closeout to source proof and guarded main transaction -->

<a id="p7c-pelvis-reach-screen"></a>
## 2026-10-25 - Read-only pelvis-rotation reach screen

Dropin accepted the current TODO screen and confirmed prior rotation refusal
and corrected summaries against producer 9f7a2378. No research-inbox files were
found in tracked discovery. Source, tests, job, model and recipes are unchanged;
this batch implements measurement and records only, with no motion authoring.

At 57.75, pelvis mixamorigHips is the conditioning source root, parent of both
upper legs. The left hip moves on a sphere of radius 0.242370174676 m under
arbitrary pelvis rotation. Rebounding the skin-weighted leg radius from the
uniform pelvis-parent transform keeps it independent of pelvis orientation.
Its baseline necessary reach deficit is 0.097050310939 m, giving a conservative
minimum rotation angle of 23.098586567 degrees before reach could be possible.
This angle is a lower bound, not a feasible solution.

An exploratory 8192-direction sphere sample finds no necessary-reach solution;
its best maximum deficit is 0.032070011177 m at 41.256731421 degrees. This finite
search alone does not prove impossibility. A separate full latitude/longitude
coverage certificate uses 16380 positions at two-degree steps. Every point on
the hip sphere lies within 0.008460315113 m of a grid point. Distance to each
allowed sole-target cylinder is 1-Lipschitz in hip position, as is the maximum
across 70 vertices. The sampled minimum maximum deficit is 0.032062266538 m;
subtracting coverage gives a global lower bound 0.023601951425 m. The bounds
already allow 0.00001 m safety and arbitrary leg/toe rotations. Therefore no
pelvis orientation can satisfy every required target at 57.75 while pelvis
translation, local lengths/scales, anchor 44 and existing limits stay fixed.
This is a necessary-condition refusal, not an authored/runtime IK result.

Both ordinary two-key and span parsers also reject mixamorigHips as a source-root
target; the otherwise identical two-key control parses when only that exclusion
is removed. No exclusion was changed. With accepted right local rotations fixed,
nonidentity pelvis rotation changes their world orientations by the same angle.
The best exploratory position would shift right UpLeg/Leg/Foot by 0.137844,
0.574513 and 0.813611 m respectively, and rotate each by 41.256731 degrees.
Identity counterfactuals at 56/59 preserve the three world frames. No candidate
curve, seam proof, compensation or public admission expansion was attempted.

The screen is refused. Rotation-only family selection is complete; authoring
and compensation are outside this batch. A source-root rotation exception alone
would not resolve the geometric failure. TODO now requires an explicit bounded
translation-capable contract and affected-pose requalification decision, or
retention of refusal. Locomotion root, anchor, supports and thresholds remain
binding. No such contract change is authorized by these measurements.

Evidence lives at
`D:/Compact_Evidence/RustSMF/runs/p7c-pelvis-reach-screen-20261025/`:
`screen-final.json` and `reach-certificate.json` are authoritative together.
The latter supersedes the exploratory screen's suggested rotation-exception
next step. An initial exploratory assertion wrongly expected a sampled reachable
point; its failed receipt is retained separately. The corrected runner accepts
the measured absence and the coverage certificate proves the refusal.
All 28 protected files and six frozen source/test/bank inputs match; prior
716 frontend/14 Rust build proof and 46/590 receiving/637 pilot are reused.
No engine build, dependency copy, clip/job write, deletion or publication occurs.
Both loaded models release; no owned processes remain. Summary Bank ownership
and paths stay unchanged; final context/diff validation covers record edits.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-pelvis-reach-screen | change=certified all-rotation refusal and exposed translation-contract boundary -->

<a id="p7c-drift-review-cleanup"></a>
## 2026-10-25 - Planted-drift review, recheck and scoped cleanup

Review covered the unpublished three-recipe source/test delta, Summary Bank's
two-key/span/export-boundary owners and their conditioning, fidelity, job and
export consumers, plus the retained refusal runner, bounds and current proof.
This is current-goal coverage, not a new audit of every unrelated subsystem.
Producer remains 9f7a2378; all six frozen source/test/bank inputs match the
passing canonical candidate. No new production defect was found.

Read-only recheck independently recomputes all 560 weighted reach radii and
target-cylinder distances from retained terms: 112 unreachable targets agree.
The fresh refusal measurement equals the retained walkSlow pilot exactly;
five of six planted windows fail. All 28 protected file hashes match. The
read-only storage audit verifies 17 declared artifacts with no findings; it
does not recursively inventory unrelated storage. These checks exit 0.
`node scripts/verify-context-bank.mjs` passes 70 groups with zero warnings.
The unchanged source reuses 716 frontend/14 Rust checks and the production
build, plus 46/590 receiving/replay and 637-pose pilot; none was rerun here.

Cleanup corrects two current documentation summaries: the span's old two-record
cap and the export entry's old cap/two-failure status. Dated historical proof
stays intact. No implementation, route, threshold, support or evidence changes.
TODO selects a read-only pelvis-rotation reach screen at 57.75: compare the
pelvis-driven hip locus with the planted target, account for opposite-leg
effects and fixed 56/59 boundaries, then select one bounded family and proof
controls or refuse. Root, anchor 44, supports, limits and accepted bakes remain
binding; no motion authoring or API expansion is part of that screen.
Final `pwsh -NoProfile -File ./run.ps1 -Task context` passes all 30 tests;
routing stays within its existing budgets. `git diff --check` passes.
No deletion, Git staging, commit or publication was performed.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-drift-review-cleanup | change=rechecked refusal corrected current summaries and selected pelvis screen -->

<a id="p7c-planted-drift-feasibility"></a>
## 2026-10-25 - Fixed-hip planted-drift rotation refusal

Completed the selected bounded feasibility/refusal branch on producer
9f7a2378a27cae11e9566071f1c3b376039e964f6e00fe08dd8c4885fbb4ca9d.
No production code, recipe, root, support, threshold or accepted bake changed.
The existing 11 modified integration files remain unpublished.

Fresh native/WASM equality at all 361 quarter-tick gait poses reproduces the
prior pilot's complete walkSlow measurement exactly, including first drift
tick2/v3398 at 0.04371261501028426 m and maximum tick23.75/v3467 at
0.6734007226803665 m. Five of six planted windows fail drift; right26–27 passes.
Window maxima in order left0–24, left44–58, left84–89, right26–27,
right29–47 and right66–87 are respectively 0.673401, 0.270334, 0.055268,
0.032997, 0.224640 and 0.308010 m. The unchanged limit is 0.042025772142 m.

The selected family is mixamorigLeftUpLeg/LeftLeg/LeftFoot rotation keys57/58,
maximum 25 degrees, affected interval 56–59, fixed 56/59 boundaries and fixed
left-sole anchor 44. Selection and controls precede feasibility. This is a
mathematical screen, not a fourth admitted recipe: the three-record cap stays.

A conservative skin-weighted reach sphere sums fixed translation lengths and
inverse-bind vertex radii, bounded by parent matrix and local scale operator
norms. It permits unrestricted rotations, including toe rotation, a superset
of the selected three-joint family. The target cylinder allows the existing
horizontal drift and absolute floor limits. Across 70 sole vertices and eight
poses 56–57.75, 112/560 required targets lie outside their reach spheres.
At 57.75/v3411, minimum required radius is 2.285956064283 m but the upper
reachable radius is 2.188895673545 m: deficit 0.097050390738 m after a
0.00001 m safety allowance. Minimum achievable horizontal drift there is at
least 0.200447086520 m, exceeding the existing 0.042025772142 m limit.
Every actual point lies inside its bound; all 560 synthetic targets centered
under the hip pass this necessary reach condition. Reload/native error is
below 9.59e-8 m. These controls validate a necessary condition, not an IK solution.

The family is refused before authoring: more rotation keys or a larger angle
cannot solve this witness while the hip, translations/scales and anchor stay
fixed. No alternative family or public admission expansion was attempted.
TODO now requires a read-only hip-scope decision before further motion changes.
Planted drift, full P7C and visual acceptance remain open. Unchanged ordinary
46/590 receiving/replay and 637-pose pilot evidence is reused, not rerun.

Fresh `pwsh -NoProfile -File ./run.ps1 -Task verify` passes in 125,708 ms:
716 frontend tests, 14 Rust checks, type/lint/dependency guards and production
build pass. The source and 11 captured working-tree inputs remain stable during
the gate. Final record-only updates receive a separate context/diff check.
Summary Bank ownership and paths need no change.

Evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-planted-drift-feasibility-20261025/`:
`selection-final.json`, `feasibility-final.json` and `reach-bounds.json`.
The initial adapter used an unprefixed bone name, failed before sampling and
released its owners; that failed receipt remains separate from the corrected
refusal. All 28 protected files, the 1173-file captured engine snapshot and its
qualified outputs match. Asset/model owners and the owned native copy release;
no shared builds, dependency copies, services, deletion or Git publication.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-planted-drift-feasibility | change=recorded bounded rotation refusal and preserved source proof -->

<a id="p7c-three-recipe-integration"></a>
## 2026-10-25 - Ordinary three-recipe producer integration for right24/25

Completed the selected local integration on main 0e02b31, producer
9f7a2378a27cae11e9566071f1c3b376039e964f6e00fe08dd8c4885fbb4ca9d and exporter
644013c1654a1df2b3dc0110f03ac02240b692cb918717d1ed61ead36504e99f.
Authoring/job and export provenance share one three-record cap, with all-pairs
same-clip/shared-joint adjacency validation. Four-plus, sparse/malformed records,
stale later provenance, singular/plural conflicts and invalid bounds refuse.
Existing roles, mode, schema/report shapes and the single 3–18-key span remain.
Both accepted two-key bakes and the span, terminal, idle and floor authoring
remain intact. No runtime solver, model-specific branch or engine change was added.

All 29 focused tests pass, including every pair position, six ordinary CLI
permutations with exact model/asset/mapping/reference bytes, source-fidelity
missing-third refusal, stale/excess report refusal, third late-bound/cancellation
preservation and exact accessor extrema with widened/understated controls.
The legacy ordinary two-recipe White Wolf job retains exact GLB, asset, mapping
and reference bytes. Initial fixture bootstrap and obsolete cap expectations
were corrected before the final focused proof.

All 46 actual ordinary CLI jobs now include the measured right24/25 recipe.
The new ordinary model is
724698704fb11638b0104b51549b7a57622b1570b1c500dfe5d4540b10d45532.
All 968 rotation accessors have exact stored-triplet extrema. No byte patch or
experimental compositor supplies the qualified model/asset. The two raw-private
stale accessors remain preserved as historical evidence. Fresh serialization
keeps 45 other clips, 29 unselected walk channels, 267 outside stored rotation
values and nonadjacent tangents exact; original two-key/span reports match.

| Done When proof | Observed result |
| --- | --- |
| Local whole-skin clearance | 13 poses / 48,438 vertices; runtime max 0.017258021112 m, reload max 0.017258069636 m at v200@24.25; limit 0.021012886071 m |
| Active sole limits | Maximum 0.003797231226 m across 350 observations |
| Stored corrections | Maximum 24.500000427 degrees within 25 |
| Actual native/WASM | Exact at 361 gait poses and 752 compared samples per host |
| Reload/runtime agreement | Maximum 7.346015244e-7 m locally |
| Preservation | 348 complete outside poses, 23/26 boundaries, root and all 23,240 planted-drift observations exact |
| Prior guards | Both 13-pose arcs, 77-pose span region, terminal/calibration phases, 27 stable segments/no knee inversion, 24 seams and six independent endpoints pass |
| Ordinary receiving/replay | All 46 packets / 590 references, instance isolation, restored six-tick replay and cleanup pass; 69 binding/refusal checks pass |
| Actual pilot | All 637 poses / 55 independent references measured; only walkSlow soleDrift fails unchanged; skin passes |
| Canonical | Full local verify exits 0 in 180,472 ms; 716 frontend tests and 14 Rust checks pass |

Bundle 2ab46e351aa9cd879d3ee6ac3530cdb5f13f3b7d722f47de47f91e334b9292ce
binds the actual new producer graph. Supports retain exact patches, intervals,
modes and unsupported spans; only binding metadata is renewed. The pilot
correctly exits 1 for the retained drift: first tick2/v3398 at
0.04371261501028426 m, maximum tick23.75/v3467 at 0.6734007226803665 m.
This closes the selected integration, not planted drift, full P7C or visual
acceptance. TODO selects a read-only bounded planted-drift repair decision,
reusing prior source attribution and preserving root/support/thresholds/bakes.

The full captured 1173-file f280d357 engine map and qualified 7ec92870 WASM /
41fc7f54 native outputs remain exact; their qualification is reused without a
rebuild. All named original/retained v1 and three-overlay files, previous inputs,
raw prototype and qualification evidence are preserved. Shared dependencies stay
in place. Dense proof releases 18 asset owners, two models and its verified native
copy; receiving/pilot report resource release. No owned services remain.
An initial dense adapter lacked a threshold field, exited before sampling and
released its owners; its failed receipt is retained separately from the passing
final runner. No source-binding or tolerance bypass was used.

Exact commands, source snapshots, legacy comparison, ordinary graphs and receipts
are retained at `D:/Compact_Evidence/RustSMF/runs/p7c-three-recipe-integration-20261025/`.
The canonical receipt binds the tested source/test/bank bytes; final record-only
edits receive a separate context/diff check. Summary Bank keeps its focused owners
and existing budgets, with the description corrected to three records. No
deletion, Git staging, commit or publication is selected.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-three-recipe-integration | change=closed ordinary authoring receiving and physical proof while retaining drift -->

## 2026-10-25 - P7C feasibility and proposal publication closeout

Closed the four-record private 24/25 feasibility, representation decision and
review batch for scoped publication from main 1ba3ecf. Producer source
21f96612/exporter 3266487a remains unchanged. Fresh checks bind the six inputs,
prototype/experimental asset, 22 named v1/overlay preservation files, full
1173-file captured engine map and both qualified outputs. The 17-artifact
read-only inventory audit passes. Relevant unchanged-source 712/14 and private
13-local/348-outside/23,240-drift proof are reused with their recorded limits.

The raw prototype still has two stale accessor-extrema records; ordinary
serialization and three-recipe implementation/qualification remain unstarted.
TODO and the proposal retain the full next-batch proof matrix. This publication
saves verified findings and decisions, not an integrated repair or full P7C.
Planted drift and visual acceptance remain open.

The existing task-owned isolated candidate is reused: verify its tracked bytes
against the staged tree's in-memory archive, refresh only the four named records,
and validate with the existing hash-verified generated binding. No new model,
dependency, build or large scratch copy is needed. Preserve the original scratch
archive exactly; the prior policy-blocked cleanup stays tracked. No owned service
remains. The publication receipt binds exact base/tree, four-path allowlist,
isolated context and helper safety checks, resource disposition and confirmed
remote main commit. Summary Bank paths and budgets are unchanged.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-feasibility-publication | change=closed verified records and retained unimplemented integration -->

## 2026-10-25 - Three-recipe proposal review, recheck and cleanup

Reviewed main 1ba3ecf plus the four local record changes, source 21f96612/exporter
3266487a, against the representation decision and private 24/25 proof. Native
Summary Bank generation selected the current two-key route through stdout with
nine files and no omissions. Coverage includes current admission, authoring,
source fidelity, baseline/export/CLI consumers, their regressions and the local
proposal; unchanged source was reused rather than repeating the investigation.
This is scoped P7C coverage, not new whole-application or visual acceptance.

Read-only Node/tsx assertions exit 0. Current job admission still accepts the
existing two recipes and refuses three; all three pairwise recipe checks and
span disjointness pass. Exact source/test/bank and six input bindings, prototype
and experimental-asset hashes, 22 named original/retained v1/overlay files, the
full 1173-file captured engine map and both qualified outputs match. A read-only
storage audit verifies all 17 declared feasibility artifacts without findings.
No native/WASM matrix or immutable runner was repeated.

Verified closed: representation decision and private measured-motion proof.
Still open: third-record implementation, ordinary serialization/extrema and
new-producer receiving/pilot proof. RightUpLeg and RightFoot extrema are still
stale in the retained private file; RightLeg extrema match. The five ordinary
full-pose/private-compositor rounding differences remain bound to unchanged
source and prototype bytes; their prior measurement is reused. Existing planted
drift and full P7C/visual acceptance remain open. No new actionable source defect
was found in the reviewed path. The two-record refusal is current intended
behavior, not a claimed failed implementation.

Cleanup preserves the selected next batch. The proposal now calls the record
count its sole limit exception and includes mapping bytes in all permutation
compatibility checks. TODO retains the same bounded three-recipe producer
integration and its ordinary CLI/extrema, preservation, 46/590, 637-pose and
canonical proof criteria. Code, admission limits, supports, thresholds and
retained evidence are unchanged; no deletion, owner-process termination,
Git index mutation or publication occurred. Previously blocked publication
scratch remains retained. Four records change locally; Summary Bank routes do
not change. Final `pwsh -NoProfile -File ./run.ps1 -Task context` passes 30
project/context tests with zero bank warnings; `git -c core.safecrlf=false diff
--check` passes.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-proposal-review | change=rechecked source-bound proposal and retained the next implementation boundary -->

## 2026-10-25 - P7C producer representation decision

Completed the selected read-only assessment on main 1ba3ecf, source
21f96612/exporter 3266487a, preserving the three existing dirty records. The
drop-in's private motion feasibility is verified complete; product integration
is actionable but remains unimplemented. Ordinary qualification is unsupported
for that private prototype; publication scratch remains externally blocked and
outside this batch. A bounded repository research/inbox filename search found
no additional relevant item; this is not a claim about other stores.

Read-only Node/tsx assertions exit 0: all three real recipes are individually
valid, all three record pairs pass current disjointness rules, and all records
are disjoint from right48–65. Current selection/job/export-report admission
refuses the triple. A merged right24..65 span needs 42 keys and is refused by
the unchanged 18-key bound. Authoring and export-report admission cap two;
selection compares only the first pair. Conditioning, fidelity, CLI and union
baseline restoration already iterate arrays. The smallest selected extension is
one–three existing plural records, with all-pairs validation and four-plus refusal;
existing omitted/singular/one/two behavior and the one-span bound remain binding.
This is a future contract proposal only: no current admission limit changed.

Two integration gaps were measured rather than hidden. The private patched GLB's
RightUpLeg accessor retains max-X 2.3899788856506348 instead of actual
2.156879186630249. RightFoot min-X and max-Y/Z/W also differ; some declared
ranges understate the new tangent values. RightLeg extrema match. These stale
metadata do not change the retained measured poses, but the raw file is not an
ordinary serialization qualification. Preserve it; require the actual CLI writer
to regenerate exact stored-triplet extrema, reusing the existing accessor-bound
regression. A separate in-memory ordinary export found five selected tick-25
translation/scale differences from the private compositor, maximum
2.220446049250313e-16. No new motion or artifact was authored. Keep existing
full-pose semantics and reprove exact root/outside/drift guards; do not substitute
the private asset hash or alter tolerances to manufacture compatibility.

The selected proposal and dependency-ordered proof matrix are in
SKELETAL_TWO_KEY_ROTATION.md#selected-three-recipe-contract-proposal. It covers
all pair positions and permutations, late third failures/cancellation, legacy
byte compatibility, ordinary CLI/extrema/reload, the full physical preservation
guards, fresh 46/590 receiving/replay and 637-pose pilot, and canonical local
verification. Only unchanged planted drift may remain failed. Full P7C/visual
acceptance stays open. Source/test owners are verified; the worker derives the
implementation within these constraints.

The prototype/asset hashes, six input bindings, 22 named original/retained
v1/overlay files, full captured 1173-file engine map and both qualified outputs
remain exact. No source/schema/limit change, authoring, build, dependency copy,
Git index mutation, cleanup or publication occurred. The assessment now updates
only its four owning records; Summary Bank paths are unchanged. The private
proof remains retained with the serialization gaps recorded separately.
`pwsh -NoProfile -File ./run.ps1 -Task context` validates the final records:
30 project/context tests pass, all 70 groups validate with zero warnings, and
`git -c core.safecrlf=false diff --check` passes. Existing source-bound runtime
proof is reused; no physical qualification matrix was rerun for this decision.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-representation-decision | change=selected explicit producer extension and measured integration gaps -->

<a id="p7c-right24-25-feasibility"></a>

## 2026-10-25 - Fixed-root right-leg 24/25 feasibility

Completed the selected private producer feasibility pass on main 1ba3ecf,
producer 21f96612/exporter 3266487a. Root means the existing authored trajectory,
preserved exactly. The original two recipes at 43/44 and 87/88, span at 48–65,
terminal closure, planted idle and transition floor bakes remain intact. No
ordinary job, public schema/record limit, producer source or retained model was
changed. The three existing dirty records were captured before updating them.

An 11-trial screen rotated only RightUpLeg key 25 toward its key 24 orientation.
At 24.999 degrees it still penetrated 0.021075125 m, above the unchanged
0.021012886070915813 m limit. This is a bounded family refusal, not impossibility.
A second 70-trial screen held that thigh correction at 24.5 degrees and probed
then refined bounded local XYZ adjustments of knee/foot key 25. Actual stored
corrections are 24.500000427, 2.338815878 and 1.468584581 degrees respectively;
all key 24 values stay exact. The selected three-channel two-key prototype
rebuilds canonical chord tangents. No support or floor correction is inferred.

One 2,088,640-byte private GLB patches only the three rotation output ranges.
Its SHA-256 is 7d8e3fbc87e432665fe8af496da889862a4bf095fc70e9ace31922e745505dd6.
Reload confirms 45 other clips, 29 unselected walk channels, 267 other stored
rotation values and nonadjacent tangents exact. All other GLB bytes, including
root/mesh/skin/bind, remain exact. A private compositor clones the qualified
asset and copies only six local rotations at 24/25 from its ordinary in-memory
export; other emitted components and keys stay exact. This experimental asset
is not an admitted job, generation or replacement qualification graph.

| Proof | Result |
| --- | --- |
| 13 local quarter poses, 48,438 skin observations | Reload maximum 0.017258069636 m; runtime 0.017258021112 m at v200@24.25, below 0.021012886071 m |
| Active sole gap/penetration | Maximum runtime 0.003797231226 m across 350 observations |
| Stored correction cap | Maximum 24.500000427 degrees, below 25 |
| Native/WASM | Exact at 361 gait poses and 752 compared samples per host including retained endpoints |
| Reload/runtime agreement | Maximum 7.346015239e-7 m locally |
| Outside window and root | 348 complete samples exact; 23/26 emitted boundaries and authored root trajectory exact |
| Planted drift | All 23,240 observations and first/max witnesses exact; the existing failure remains |
| Prior repairs | 77-pose span region, both 13-pose arcs, terminal/calibration phases exact |
| Kinematics | 27 segments; maximum relative length change 3.546e-7; zero knee inversions |
| Transition and reference guards | All 24 seams and six independent endpoints pass |

The private full 361-pose gait now has zero whole-skin failures. Sole gap and
penetration retain their passing measurements; only planted drift remains failed
in that private gait check. This does not renew actual 46/590 receiving or the
637-pose pilot for production, and does not establish visual/full P7C acceptance.
The published producer, existing qualification graph and their known skin/drift
results remain unchanged. All 22 protected original/retained v1/overlay files,
six input bindings, captured 1173-file f280d357 source map and both qualified
7ec92870/41fc7f54 outputs were freshly checked exact. Dependencies were reused in
place; the current unchanged-source 712/14 application proof remains reusable.

Selected next: a read-only producer representation decision for this third
disjoint repair. Compare bounded explicit contract options, preserve accepted
bakes and current two-recipe/one-span limits until a separate change is selected,
and return one implementation/proof pass-down or documented refusal. Do not
admit a third recipe or disguise it in the existing 18-key span during this pass.

The five Node/tsx setup, two screening, serialization and verification commands
exit 0; the final runtime proof took 30,367 ms. Exact commands, source/input
bindings, six stored quaternions, serialized prototype and compact results live
in `D:/Compact_Evidence/RustSMF/runs/p7c-right24-25-feasibility-20261025/`.
Models and all 18 runtime asset owners were released; the verified owned native
copy was disposed. No builds, dependency copies, production generations or owned
processes remain. Retain this bounded prototype and proof; prior publication
scratch stays policy-blocked and untouched. Only TODO, review and HISTORY change
in the repository; no Git staging or publication is selected.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-right24-25-feasibility | change=proved bounded private clearance and preserved producer admission -->

## 2026-10-25 - Published P7C review, recheck and scoped records cleanup

Reviewed clean main 1ba3ecf2c9f614d239102e2c2d366a579370cc2f against the prior
64c1c04 review and retained attribution. Live origin/main matched. The delta is
four documentation files; producer 21f96612/exporter 3266487a remain unchanged.
Summary Bank native generation used stdout only; focused reads covered two-key
and span admission/authoring, original-source fidelity, union baseline restoration,
component-preserving export and their CLI/shared-tick regressions. This is scoped
P7C coverage, not a new whole-application or visual acceptance claim.

A read-only Node 26.5.0 assertion pass exited 0. Current canonical source/test/bank
inputs, all six attribution inputs, the losslessly compressed 210 observations,
22 protected named v1/overlay files, the full 1173-file captured engine map,
build receipt and both qualified outputs remain exact. Original STEP holds,
the same 70 right-sole vertices at each fractional pose and exact weighted-Y
reconstruction were rechecked. Existing source-bound 712/14, 46/590 and 637-pose
proof is reused; the expected pilot exit 1 and recorder reconciliation remain
explicit. No expensive matrix or immutable runner was repeated.

Verified closed: shared-tick boundary repair, receiving/replay renewal, recorder
reconciliation and early-skin attribution. Still open: walkSlow skin/drift and
full P7C/visual acceptance. Unverified: the selected 24/25 feasibility prototype.
No new actionable source defect was found in the reviewed path. Cleanup changes
only current records: completed renewal/attribution is retained here and in the
published receipt; TODO clarifies that fixed root means preserving the authored
trajectory, retains two recipes plus one bounded span, and tracks the real scratch
blocker. A negative search must report tested coverage rather than impossibility.

The existing automatic approval-review rejection still leaves only the named
publication candidate.zip and candidate/ retained under
`runtime-data/p7c-records-publish-20261025/`. This code-integrity cleanup makes no
new deletion attempt. Prior evidence, dependencies, v1 and all three overlays
remain protected. No source/model/threshold/support changes, Git index mutation,
publication or owned service launch occurred. Summary Bank paths are unchanged;
`pwsh -NoProfile -File ./run.ps1 -Task context` validates the final records with
30 passing project/context tests and zero bank warnings. The assessment was kept
within the existing 98 KiB route budget; no route limit was raised.
`git -c core.safecrlf=false diff --check` passes. These three record edits remain
local and unstaged; publication is not selected in this batch.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-records-recheck | change=rechecked scoped source and proof then clarified active records -->

## 2026-10-25 - P7C renewal and attribution closeout

Closed the four-file renewal, reconciliation and early-skin attribution record
batch for guarded publication from main 64c1c04. Implementation and Summary Bank
routes are unchanged. Fresh input checks bind the retained 712-frontend/14-Rust
canonical proof, all six attribution inputs, the 1173-file captured engine map,
its build receipt and both qualified outputs. All 22 named v1/overlay and retained
preservation files remain exact. Receiving 46/590, restored replay, the measured
637-pose pilot and its recorder reconciliation are reused at unchanged inputs.
The pilot's expected exit 1 remains explicit; skin/drift and full P7C/visual
acceptance are open. No new bake or feasibility result is claimed.

The staged documentation candidate receives isolated project/context validation;
the installed Git helper receives its local safety tests before publication.
The publication receipt binds their exact commands/results, reviewed base/tree,
four-path allowlist and confirmed remote main commit. Existing proof remains in
place. Automatic approval review rejected deletion of this publication's
disposable `runtime-data/p7c-records-publish-20261025/candidate.zip` and
`candidate/` as "blocked by policy," without a more specific reason. Both remain
owned by this closeout; cleanup requires an approved deletion of these exact
paths. No shared dependencies, engine/overlay files or prior evidence are cleanup
targets. No task-owned background process remains.

TODO retains the fixed-root right-leg 24/25 feasibility pass over 23–26, with
unchanged floor limits, outside poses and accepted guards. A negative result must
state tested coverage; it does not establish global impossibility. Publication
saves the completed proof/attribution progress and leaves this next batch unstarted.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-records-publication | change=bound scoped closeout and preserved open physical criteria -->

<a id="p7c-early-skin-attribution"></a>

## 2026-10-25 - Early right-sole skin attribution

Completed the selected read-only batch on main 64c1c04, source 21f96612 and
qualified captured engine f280d357. The drop-in's renewal and prior repair claims
remain verified complete; the early-skin item was actionable and is now attributed.
No additional repository research-inbox item was supplied or found for this scope.
No source clips, packet bytes, root/support/thresholds, public admission or existing
records were rewritten. Existing dirty records were preserved and updated locally.

All 21 original walkSlow channels are STEP. The original source holds tick 24 at
24.25/24.5/24.75 and stays inside the 0.021012886070915813 m skin limit. Its
24/25 endpoints agree with the conditioned model to submicrometre precision. The
explicit continuous derivative instead joins them with canonical NLERP joint
curves and linear root travel. Right UpLeg/Leg/Foot rotate about 31.78/50.46/19.61
degrees across the source jump. The coupled arc dips the entire 70-vertex
right-sole patch: 210 failing observations across the three fractional poses.

| Tick | Worst runtime penetration (m) | Vertex | Root rise from 24 (m) | Vertex 0 root-relative fall (m) |
| --- | --- | --- | --- | --- |
| 24.25 | 0.031772178645 | 1 | 0.050001538404 | -0.081851466594 |
| 24.5 | 0.042937258177 | 0 | 0.100003076809 | -0.143066602051 |
| 24.75 | 0.032189092116 | 8 | 0.150004615213 | -0.182185248710 |

The pilot's first violation remains 24.25/v0 at 0.03172366112364888 m, distinct
from that pose's worst vertex. All failing influences are RightFoot/RightToeBase,
with a small RightLeg blend; weights and source/export vertex order are exact.
Vertex 0 is 21.1482% foot and 78.8518% toe. Toe local rotation is constant: its
world motion inherits the parent foot. Root Y is rising linearly and composed
once; root-relative foot descent dominates it. The 24–26 support span is empty,
so sole-window criteria pass while whole-skin penetration still fails.

Fresh native/WASM samples match exactly at the five proving/control phases.
Whole-mesh reload/runtime error peaks at 2.9741237772488186e-7 m; float32 timing
effects are also submicrometre. These cannot explain a 21 mm threshold crossing.
Per-vertex weighted Y reconstructs every failing conditioned point exactly.
Existing terminal, right43/44, left87/88, right48–65, idle and transition bakes
have no authoring footprint at 24/25. The attribution is an intended STEP-to-
continuous motion consequence, not evidence of a receiver or timestamp defect.

In-memory diagnostic holds identify the right chain: holding RightUpLeg at its
24 rotation clears skin at these three samples; holding Hips leaves all 70
violations and holding ToeBase has no effect. These probes change swing shape
and are not a candidate or feasibility proof. The Hips probe holds rotation,
not translation. No model or packet was exported.
Models, asset owners and the verified native copy were released after both
inspection passes; existing source tracks and qualification inputs remain exact.

Selected next: a private fixed-root right UpLeg/Leg/Foot two-key 24/25 feasibility
prototype within 25 degrees, evaluated over 23–26. Prove serialized and prospective
emitted floor clearance at 13 quarter poses, 348 exact outside poses, unchanged
root and 23,240 drift observations, accepted 77-pose region, arcs, segments/knees,
24 seams and six endpoints; or document a bounded refusal and its tested coverage.
A failed search alone does not establish global impossibility. Preserve
mesh/bind/weights, declared supports and thresholds. Keep the existing two-record
limit and one bounded span intact: this is not admission of a third ordinary
recipe or product integration. Any later integration needs a separately selected
batch. Planted drift and full P7C/visual acceptance remain open.

Exact measurements and per-vertex influences are retained losslessly in
`D:/Compact_Evidence/RustSMF/runs/p7c-early-skin-attribution-20261025/detailed-measurements.json.gz`;
`attribution.json` binds inputs, assertions and the pass-down. The run summary
records current-source/preservation and the 30 context/project checks. Current
canonical 712/14 and renewed 46/590/637 proof are reused at unchanged source.
No deletion, engine/overlay/dependency edit, Git staging or publication.


<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-early-skin-attribution | change=attributed right-sole arc and bounded feasibility -->
## 2026-10-25 - Renewal review, recheck and evidence cleanup

Reviewed the current P7C span/boundary implementation, consumers, regression and
renewal assertions on main 64c1c04 plus the four existing record changes. Producer
21f96612/exporter 3266487a, source/test/bank inputs, the captured 1173-file f280d357
engine and both qualified outputs remain exact. Native context generation used
stdout only. Read-only inventory verification checked all 370 renewed proof
files; no receiving, pilot, dense or canonical rerun was needed. The prior
shared-tick repair and renewal prerequisite remain verified closed. No new
actionable source defect was found; physical skin/drift and full P7C/visual
acceptance remain open.

Evidence cleanup adds a reconciliation without rewriting the retained records.
The recovered pilot command inherited `sourceMapStable: false` from the original
recorder validation failure. The saved error is the wrong prior-pilot path lookup,
reached after its source-map assertion passed. The recorder had conflated all
validation errors with source stability; the separate recovery retained that
flag. The exact source/output checks, saved complete pilot and unchanged witnesses
confirm the existing qualification. The correction changes interpretation of the
flag, not measurement, source binding or the expected physical-failure exit 1.
Both old records and all diagnostics remain immutable. The addendum is
`D:/Compact_Evidence/RustSMF/runs/p7c-renewal-review-20261025/recheck.json`.

TODO keeps one next bounded batch: read-only attribution at 24.25, 24.5 and 24.75
using original source, conditioned reload and the qualified runtime. Identify
joint/vertex and root/sampling contributions, select one feasibility pass, and
stop before authoring. Derive evidence paths from the retained preflight; do not
rerun immutable runners or mix the moving engine checkout with the frozen build.
Only records changed; 30 context/project checks and diff checks validate them.
V1, the three Rust overlays, shared dependencies and all evidence are preserved.
No deletion, process termination, Git staging or publication.

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-renewal-review | change=reconciled recorder metadata and retained scoped qualification -->

<a id="p7c-new-source-renewal"></a>

## 2026-10-25 - Published-source P7C proof renewal

Closed the selected renewal on published main 64c1c042eb23ba8d6829f3770394b4d6da8243ee,
producer 21f9661299230d9c9c3b1f28be322179f68ba7cc82e74b0cd1c09fe0fa06e4ae and exporter
3266487aa475771b64d80c9df28f2fe0a3ce73a1f3a536feefcd9daacd2ace4b. All 46 ordinary CLI exports ran
with clean published metadata before documentation changed. They emit 590 independent
references; all asset/mapping/reference files, all 118 clip occurrences, recipes,
both two-key bakes, span and conditioned model e2455830 remain exact to the retained
6831d596 graph. Generation/manifests and support binding metadata are renewed;
patch vertices, intervals/windows, modes and unsupported spans remain unchanged.

Bundle be8a521d8fdc6d730459e9994eb200bf48c59cc5826a2220615ab422dfee9b51 binds the new producer. It freshly passes
69 binding/refusal checks and actual 46-packet/590-reference native/WASM receiving,
instance isolation and six-tick restored replay. The engine is the approved
1173-file captured f280d357 snapshot and exact qualified outputs 7ec92870 WASM
and 41fc7f54 native. Its 137-command qualification is reused after fresh full
source-map, receipt and output validation; no engine build, source or dependency
change is needed. The moving live checkout is outside that qualification.

The actual pilot ran once: 637 poses/55 independent references, measurement
complete and expected exit 1. Only walkSlow soleDrift and skinPenetration fail.
First/max witness structures match prior exactly: drift first 2/v3398 and maximum
0.6734007226803665 m; skin first 24.25/v0 and maximum 24.5/v0 at
0.04293725817655859 m. Three early skin poses/210 violating observations remain.
Both global sole criteria pass. Thresholds, support and authored motion are fixed.

Fresh dense native/WASM and independent reload proof passes 361 gait poses per
host, 77 local poses/286,902 skin observations, all 284 outside poses and ticks
47/66 exact, all 23,240 drift observations exact, both accepted arcs, 27 segments
without inversion, 24 seams and six endpoints. Reload/runtime error stays below
1e-6 m. The unchanged-source/test 712-frontend/14-Rust canonical proof is reused;
current record/context and diff checks close the documentation phase.

The bounded renewal is complete with verified physical limitations. TODO selects
read-only attribution of the three early skin poses before another producer
feasibility pass; planted drift and full P7C/visual acceptance stay open. No
implementation, threshold, root, support, mesh/bind or engine/overlay edits, and no
Git synchronization.
The complete producer graph, fresh commands, cleanup and preservation result are in
`D:/Compact_Evidence/RustSMF/runs/p7c-new-source-renewal-20261025/summary.json`.
Initial runner setup/recorder diagnostics remain retained; the measured pilot was
not rerun. V1, all overlays, shared dependencies and prior evidence are preserved.

## 2026-10-24 - P7C span closeout and scoped publication

Closed out the 18-file producer span, qualified-baseline records and shared-tick
repair batch on main. Application source remains 21f96612; its exact inputs reuse
the preceding 712-frontend/14-Rust canonical proof and 28 focused checks. Current
docs and the staged candidate receive isolated validation before guarded push.
The Summary Bank already routes the affected implementation and tests.

This saves verified progress. The 6831d596 graph retains its qualified captured
f280d357 receiving/replay and 637-pose pilot; TODO still selects proof renewal for
21f96612 before more motion work. Planted drift, three early skin poses and full
P7C/visual acceptance remain open. V1, all three Rust overlays, shared dependencies
and retained failure/qualification evidence remain protected. No GaimEngine
publication or release is selected. Guarded publication, exact candidate tree,
isolated checks and confirmed remote identity belong in
`D:/Compact_Evidence/RustSMF/runs/p7c-span-closeout-publish-20261024/publication.json`.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-span-publish | change=recorded scoped closeout and retained source-proof renewal -->

## 2026-10-24 - Span review, recheck and shared-tick cleanup

Read-only review covered span admission/baking, union provenance/restoration,
source-fidelity exceptions, CLI selection/settings/fingerprints, consumers and
focused tests. Native context generation ran with stdout only; the broad default
output was truncated, so the affected source files were read directly. Recheck
matched all 18 prior working files and producer 6831d596, the complete captured
1173-file engine f280d357 and both exact qualified outputs against the retained
qualification. Its 46/590 receiving, isolation/replay, 637 pilot and dense proof
remain valid at that baseline. Early skin/drift remain open. Later live engine
changes are outside this review's qualification; no engine work is selected.

A new supported-composition defect was reproduced: disjoint chains may share
ticks, but the two-key selection skips their baseline pose. The span merge then
dereferenced missing localTransforms. The new regression failed with that exact
TypeError before the repair. The exporter now merges span rotations only when
a baseline pose exists; shared two-key ticks retain the existing authored
full-pose semantics. No admission limit, source reference, tolerance or motion
recipe changes. Singular/plural shared ticks, neighboring component preservation,
independent references and immutable input tracks are covered.

Focused command `node --import tsx --test src/utils/skeletalRotationSpan.test.ts
src/utils/skeletalTwoKeyRotation.test.ts src/utils/skeletalTwoKeyExportBoundary.test.ts
src/utils/skeletalExportJob.test.ts` passed 28 checks. Fresh canonical
`pwsh -NoProfile -File ./run.ps1 -Task verify` passed exit 0 with 712 frontend
tests, 14 Rust tests, lint, strict types, build/chunks and repository checks.
Current producer is 21f9661299230d9c9c3b1f28be322179f68ba7cc82e74b0cd1c09fe0fa06e4ae;
exporter 3266487aa475771b64d80c9df28f2fe0a3ce73a1f3a536feefcd9daacd2ace4b.
Runtime v26.5.0; elapsed 174958 ms. Exact input snapshots,
command, environment, source stability and output are retained under
`D:/Compact_Evidence/RustSMF/runs/p7c-span-review-cleanup-20261024/`.

This cleanup is locally verified. It does not relabel the old 46/590 graph as a
new-source export: TODO selects one bounded proof renewal against the preserved
f280d357 snapshot/output pair before new motion work. The prior 6831d596 graph,
failed attempts and qualification evidence remain untouched. No dependency
installation, deletion, engine/overlay edit, Git staging or publication.

## 2026-10-24 - Current-source engine qualification closes span receiving

Completed the selected qualification on a frozen latest-current-source snapshot
f280d3570c3a7b079ab1e90e8245641e853dff39e53e950635ab718c81df2457 (1173 files),
including all three preserved Rust overlays. This is separate from the earlier
qualified c4fac1aa snapshot receiving; neither old receipts nor source snapshots
are rewritten. Fresh `node scripts/engine.mjs engine-check` passes all
137 commands with stable before/after source maps, locked offline builds,
Clippy and workspace/runtime checks. Native proof: `D:\Compact_Evidence\RustSMF\runs\p7c-current-source-qualification-20261024\current-source-snapshot\.artifacts\proof\1792894404197-60796-engine-check.json`.

The first live gate passed all 137 commands but correctly refused a pass
when another owner edited two LTS source files during the run. That failed
receipt stays retained. The retry freezes all 1,287 public files from the captured current
working source, including the three overlays, and runs the complete gate on its
unchanged 1,173-file input map. The operator approved this captured snapshot
while another owner continued editing two live LTS files. Later live LTS bytes
are outside this qualification. The live original is preserved without resets.
The first isolated gate lacked the existing Jolt cache/native fixture setup; its
failure stays retained. The corrected gate uses the existing pinned cache in
place and binds only the exact native physics fixture and receipt, without
copying a dependency or build tree.
The two exact skeletal runtime outputs are frozen for receiving. Shared target
outputs reverify/restore to their original bytes after the build exits; no build
tree, dependency copy, engine code edit or release regeneration is needed.
The current full-source receipt binds the current receiver and pilot directly,
without an old-receipt/new-launcher mixture or source-binding exception.

Fresh actual receiving passes all 46 retained packets/590 independent references,
native/WASM equality, isolated instances, six-tick restored replay, binding
refusal and cleanup. The unchanged producer is 6831d596/exporter 2df7a94b; bundle
fd499ad8/model e2455830 stays immutable. The complete 637-pose/55-reference pilot
correctly exits 1 with two physical failures: unchanged planted drift and three
early skin-failing poses/210 vertex observations at 24.25–24.75. First skin
witness 24.25/v0 and maximum 24.5/v0 = 0.04293725817655859 m stay exact. Both global
sole criteria pass; no support, threshold, tolerance or authored motion changes.

The existing 77-pose clearance, 284 outside poses, 47/66 boundaries, 23,240 drift
observations, both arcs, 27 segments/knees, 24 seams and six endpoints remain bound
to exact inputs and runtime outputs. The producer's unchanged 711-frontend/14-Rust
canonical proof is reused. Final record checks, complete source/artifact binding,
retained dense-proof reuse or renewed execution, preservation and cleanup are in
`D:/Compact_Evidence/RustSMF/runs/p7c-current-source-qualification-20261024/summary.json`.

The bounded rotation-span integration is complete with verified limitations.
Early skin/stance producer work, full P7C/visual acceptance and unrelated LTS/cold
startup work remain open. GaimEngine v1, overlays, shared dependencies and every
retained failure/qualification graph stay protected. No Git publication.

## 2026-10-24 - Right-swing span source verified; receiving externally blocked

Implemented the selected producer-only 25-degree right-swing span at stored
48–65 on main 1807908, preserving the prior uncommitted feasibility records.
`rotationSpanBake` admits one existing direct three-joint non-root chain with
3–18 consecutive unit-quaternion values per joint and a measured stored bound
up to 25 degrees. The selected job supplies 54 rotations alongside the unchanged
13-degree right43/44 and 7-degree left87/88 bakes. Their strict two-record limit
is unchanged. The new helper is included in producer/exporter fingerprints.

Conditioning authors only selected values and adjacent canonical chord tangents.
Original-source fidelity restores the complete declared local-rotation union
and retains every other matrix guard. Export validates provenance and restores
all before-values together; span ticks substitute only declared joint rotations,
retaining all other emitted components/keys/root from the baseline. References
continue to sample the independently reloaded authored GLB at the original
phases/tolerances. Malformed, stale, overlapping/adjacent, disconnected, conflicting
and out-of-bound selections fail; cancellation/late failures preserve input clip
arrays and prior publication. Span jobs require explicit NLERP/boundary policy.

Fresh canonical `pwsh -NoProfile -File ./run.ps1 -Task verify` passed exit0 in
184,255 ms on stable source 6831d596af5e5e24e7b37297fd3143bd5fa19512f5d157d71db8088c198a9165,
exporter 2df7a94b25b435a366650f0ec0e04a9ef9194b7b6c308097ab4386c4a602d28c.
It includes 711 frontend tests, 14 Rust checks and repository/context/private
publication safeguards. Process-local `CARGO_INCREMENTAL=0` avoids new incremental
caches; `TSX_DISABLE_CACHE=1` avoids shared transform-cache writes. No pins or
dependencies changed. Source/test checks remain bound to this unchanged runtime;
final record edits receive the separate context gate. Summary Bank adds one
focused span route and delegates common CLI/job ownership without raising budgets.

All 46 ordinary CLI packets regenerate on that producer, with the original
independent-reference schedule. Model SHA is e24558309c74fa23cacde8630f1b9d026fe96e68d6eb2d076944fb81b0bcb2e1;
bundle SHA is fd499ad8b193ac647bd52601589194913d8c0d91a535c2b615cd18c42a61805e.
The model's entire BIN matches the measured feasibility prototype; JSON differs
only in correctly recomputed extrema for the three selected rotation accessors.
The emitted asset matches the prototype after normalizing only its source-derived
ID. Fresh independent reload of all 77 poses matches that prototype exactly:
286,902 vertex observations, root, joint matrices and local rotations have zero
difference. This explicitly reuses the prototype's qualified runtime comparison;
it is not renewed 46/590 receiving qualification.

The additional limited-runtime fallback freshly binds 536 runtime-source files
and nine executed helpers (545 files) to the retained module hashes and verifies
the exact native/WASM artifacts. It freshly executes all 361 gait phases:
native/WASM agree, 284 outside poses, 47/66 boundaries and all 23,240 planted-drift
observations are exact. All 77 local poses clear the original floor limit;
reloaded-source/runtime error is below 6.884e-7 m. Both accepted 13-pose arcs,
27 segments, zero knee inversions, 24 seams and six endpoints pass. The remaining
early island stays three poses/210 violations, first 24.25/v0 and maximum
24.5/v0 at 0.042937258177 m. This explicitly scoped module proof does not execute
the drifted launcher or qualify full bundle receiving/replay or the 637-pose pilot.

Actual `node --test tests/product/humanoid-input-receiving.mjs` and
`node scripts/humanoid-floor-pilot.mjs --bundle <run>/gaim-bundle.json
--bundle-sha256 fd499ad8b193ac647bd52601589194913d8c0d91a535c2b615cd18c42a61805e
--build-receipt C:/DevStuff/GaimEngine/.artifacts/proof/1792788088697-9540-engine-check.json
--receipt <run>/actual-floor-pilot.json` refuse before admission/measurement.
The receipt does not bind current receiver `scripts/engine.mjs` (expected SHA
7809a97d…, actual d581c351…). No tolerance or source-binding check is weakened.
The full current engine source map has 1,172 paths versus the receipt's 1,168,
including four new LTS candidate/acceptance script/test files. An earlier copied
preflight claiming the old identity is retained as unqualified diagnostic data;
fresh reconciliation hashes actual receiver files separately from the full map.

Bounded fallback searched existing receipt/source evidence and 78 Git/reflog
revisions for the exact qualified launcher bytes. They are unavailable; a
source-only frozen receiver projection cannot be created truthfully. Current
GaimEngine work is preserved without rebuilding it, creating a substitute receipt,
or claiming failed admission as a passed qualification. To finish the selected
Done When, the owner must provide the matching qualified receiver snapshot or a
passed current-source engine-check receipt with matching native/WASM artifacts.
Then renew actual 46/590 receiving, isolation/restored replay and the 637-pose pilot.

Exact independent checks, commands/exit codes, runtime-subset scope, failed
diagnostics, final record validation, preservation and owned-resource disposition
are retained in
`D:/Compact_Evidence/RustSMF/runs/p7c-right-swing-span-integration-20261024/summary.json`.
The task is blocked by that external qualification condition; producer source is
verified locally. Early skin and planted drift, full P7C and visual acceptance
remain open. No engine code, v1 release, Rust overlays, shared dependencies or
prior evidence is edited; no commit/push or unrelated cleanup is performed.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-span-integration | change=recorded verified source delivery and exact external receiving blocker -->

## 2026-10-24 - Fixed-root right-swing clearance feasibility

Completed all four selected criteria on main 1807908, unchanged producer
55ad2c76/exporter 3c833999 and qualified model d8d9a606/bundle 85702c3c. The finite
family was written before trials: seven ankle-lift values 0–0.4 m, three foot
orientation blends 0.5/0.75/1, three knee swivels -15/0/15 degrees, plus baseline;
64 trials total, with a declared stored-local correction ceiling of 100 degrees.
Analytic two-bone IK preserves root/pelvis and translations/scales. Only right
UpLeg/Leg/Foot stored rotations 48–65 change; fixed toe local, left chain, original
supports, mesh/skin/bind and both qualified 13/7-degree bakes remain binding.

Forty-two trials pass local floor/bend checks. The selected family member uses
0.15 m lift, 0.5 orientation blend and 15-degree swivel with smoothstep tapers at
47–49 and 64–66. Stored hip/knee/ankle corrections peak at 13.391759656,
21.826770268 and 24.529416426 degrees. The next integration bound is 25 degrees.
Only three CUBICSPLINE accessors are patched in a separate 2,088,636-byte GLB,
SHA 7b9de1cc85c28a596eac16be414ff8f071c7d946e0033b2dc1096a882b0a6048;
all other bytes and 45 clips remain exact. Independent reload validates chords,
219 unselected stored values, 29 other walk channels and 284 outside poses.

The serialized curve passes 286,902 skin observations at all 77 quarter poses,
maximum penetration 0.000440425695 m. Actual emitted runtime reaches
0.000440352387 m and active sole gap 0.004653326308 m, both below the unchanged
0.021012886071 m limit. Nominal 66 source sampling leaks 1.236633e-7 m despite an
exact stored boundary. The experimental compositor therefore retains the entire
qualified emitted asset and substitutes only 54 selected local rotations from
the ordinary exporter of the reloaded GLB. Other components/keys, including
nominal 47/66, stay exact. This experimental asset has no immutable-generation
manifest or current producer-job admission. References remain independent;
no retained input/reference bytes are replaced.

Fresh exact native/WASM comparison uses the qualified source-bound build receipt
`C:/DevStuff/GaimEngine/.artifacts/proof/1792788088697-9540-engine-check.json`
and the existing target at `D:/Codex_Builds/GaimEngine-build/cargo-target`.
Each graph's complete 361 gait poses match across hosts, plus 24 seam and six
independent endpoint samples: 752 compared pairs. The emitted prototype preserves
284 outside poses, both boundaries, all 23,240 planted-drift observations and
both accepted 13-pose arcs exactly. All 27 segments pass (maximum relative length
change 3.546e-7), zero knee inversions, calibration 22.5, terminal/tail, root,
24 seams and six source-reference endpoints pass. Reload/runtime maximum skin
difference is 6.884e-7 m. The baseline full measurement matches retained proof
exactly; its 51/v2 maximum remains untouched evidence.

The larger island's 3,339 violating vertex observations disappear. The early
24.25–24.75 island remains three failing poses/210 observations, with unchanged
first 24.25/v0 and prototype global maximum 24.5/v0 at 0.042937258177 m. All drift
values remain unchanged. Both physical criteria and full P7C/visual acceptance
remain open. Existing 46/590/637 and canonical 706/14 evidence is reused only for
unchanged production inputs; no new production qualification is claimed.

The first probe refused a missing calibration field before trials. The first
runtime harness finished gait assertions but queried idle from a walk-only packet;
the second reached endpoints but supplied raw rather than validated mapping.
Both failures remain retained. A six-endpoint bounded adapter precheck passed
through `readSkeletalExportGeneration`; the corrected complete verifier passed.
These fixes affect evidence scripts only. All model/asset owners and each exact
frozen native executable copy are released; no dependency/build copies, production
generation, deletion, engine edits or publication occurred.

Exact commands, source/script hashes, exit codes, preservation and storage checks
are retained in
`D:/Compact_Evidence/RustSMF/runs/p7c-right-swing-clearance-feasibility-20261024/summary.json`.
The [next bounded integration](SKELETAL_EXPORT_BOUNDARY.md#right-swing-rotation-span-integration)
adds one explicit span alongside the occupied strict two-record policy and must
renew actual receiving/pilot/canonical proof. TODO selects it without starting it.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-right-swing-feasibility | change=recorded finite search serialized runtime proof and scoped integration handoff -->

## 2026-10-24 - Verified plural union and attribution publication closeout

The operator paired Closeout and Publish for the 15-file reviewed batch based on
main 22dfbd6: strict plural union export-boundary sampling, focused tests and
compatibility, completed review/recheck and read-only residual attribution,
current contracts/routes and the selected fixed-root right-swing feasibility
pass-down. The index starts empty; local main, origin/main and actual remote
main agree at 22dfbd6 with no unrelated outgoing commits or local paths.

Producer 55ad2c76/exporter 3c833999 remain byte-identical to qualified union proof.
The canonical 706-frontend/14-Rust gate is reused after matching implementation,
tests, bank and source identity. Existing actual 46/590 native/WASM receiving,
361 poses with 348 outside exact, both local arcs, lifecycle/restored replay and
637-pose diagnostic remain retained. The two physical failures remain failed;
read-only attribution reproduces all 361 WASM measurements and selects only
right-swing feasibility at experimental 47–66. Its 77 local/284 outside-pose and
preservation criteria remain pending and unchanged. This saves scoped progress,
without claiming full P7C/visual acceptance or implementing that next experiment.

The exact staged tree is checked in an owned full source projection with a
private index and two named dependency/binding junctions. Preserve working
checkout bytes while verifying every staged blob; no dependency or native build
tree is copied and no qualification graph is regenerated. Fresh staged checks,
guarded helper invocation, exact remote-main confirmation and exact-file scratch
cleanup are bound in
`D:/Compact_Evidence/RustSMF/runs/p7c-union-attribution-publication-20261024/summary.json`.
The helper owns authentication and uses the literal 15-path allowlist plus exact
base/tree. Source snapshots, receipts and all previous qualification/failure
bytes remain retained. Only newly owned publication scratch may be released
following verified publication. GaimEngine v1, all three Rust overlays, shared
dependencies and retained evidence stay unchanged.

## 2026-10-24 - Read-only P7C slow-walk residual attribution

Completed the selected attribution against unchanged producer 55ad2c76,
model d8d9a606 and bundle 85702c3c on local main 22dfbd6. All15 starting files match
the prior review snapshot. Renderer-free in-memory sampling uses exact qualified
WASM bytes and reproduces the complete361-pose retained measurement, including
first/max witnesses and root travel. Native/WASM receiving and canonical 706/14
proof are reused; no new native build/copy, candidate, model, support or reference
was produced. Original/conditioned GLBs were inspected in memory and disposed.

Drift fails five of six declared planted windows: left [0, 24), [44, 58), [84, 89),
right [29, 47), [66, 87); right [26, 27) passes. The sweep measures332 patch and 23,240
per-vertex observations against true entry anchors. First stays2/v3398 at
0.043712615010 m; maximum 23.75/v3467 at 0.673400722680 m. Signed displacement
projections at that maximum are 0.087489648 m root translation, 0.092581979 m yaw
and 0.493329096 m residual leg/skin motion. Original STEP source already exceeds
the current drift limit in all five windows at those observed peak phases.
This is authored motion versus declared planted semantics; labels are not changed.

Whole-skin failure has 63 poses, 3,549 violating vertex observations and 122 unique
vertices, weighted only to RightLeg/Foot/ToeBase. The24.25–24.75 island contributes
210 observations and is introduced by continuous interpolation between STEP
poses; first 24.25/v0 is 0.031723661124 m, island maximum 24.5/v0 is 0.042937258177 m.
The48.5–63.25 island contributes 3, 339 observations over 60 poses, including 2, 846
with planted left support and 493 after that support ends. Its51/v2 maximum is
0.206904965068 m; original source already reaches0.206905144981 m there.
Conditioned source/runtime differ by less than 2.64e-7 m at the five source controls.
A root-only lift at 51 needs0.185892079 m, while left sole gap permits0.017001670 m;
that family is obstructed without changing another accepted criterion.

Selected one next producer pass: fixed-root right-leg swing-clearance feasibility
within experimental[47, 66], targeting94.1% of skin-violating observations. Its
contract requires77 local poses, 284 exact outside poses, exact nominal boundary
samples, unchanged planted drift/accepted arcs/root/seams and independently
reloaded emitted-runtime proof. This bracket is an experiment, not an already
certified safe interval. Keep public two-record admission unchanged; any later
producer integration and renewed46/590/637/canonical qualification need separate
selection. Early skin and all drift failures remain open. No authoring or
publication is included in this attribution.

The TODO, boundary contract, review snapshot and this HISTORY entry record the
results. Compact measurements, source-mode controls and preservation are retained
at `D:/Compact_Evidence/RustSMF/runs/p7c-slow-walk-attribution-20261024/summary.json`.
All existing evidence, GaimEngine v1, Rust overlays and shared dependencies remain
unchanged; no files/processes are removed. Full P7C/visual acceptance remain open.

## 2026-10-24 - Plural union Review/Recheck/Cleanup

Read-only Review covered the 15-file local candidate on main 22dfbd6, using the
focused boundary/two-key routes and affected parser, conditioner/fidelity,
producer fingerprint, CLI, exporter, tests and contracts. Recheck matched every
starting file to the qualified snapshot, all 428 retained run artifacts and 7014
protected files to exact byte hashes. Producer55ad2c76/exporter 3c833999 stay
unchanged. No new correctness, integration, cancellation, hardcoding or measured
performance defect was found; no implementation repair or speculative cleanup
was justified.

Verified closed: emitted boundary leakage (all 348 outside poses exact), strict
singular/plural admission, singular/omitted byte compatibility, model/mapping/
references and accessor extrema, both global sole criteria, runtime cleanup and
context budgets. The source-matched 706 frontend/14 Rust gate and actual 46/590,
361 native/WASM, 26 arc poses, 637 diagnostic, endpoints/seams/segments/isolation/
replay proof remain valid in their recorded scope. These were reused, not rerun.
Still open: physical sole drift and whole-skin penetration with unchanged first/
max witnesses; full P7C and visual acceptance remain open.

Cleanup changes only TODO, review, this HISTORY entry and the boundary pass-down.
The next selected batch is read-only attribution of those two residual families,
then one bounded producer feasibility question or an evidenced obstruction.
The existing candidate, supports, thresholds and permitted intervals stay fixed;
no new anatomical authoring, engine change, saved graph, source refactor or
publication is included. Current docs/context validation covers the edited
records; the old qualification evidence is retained unchanged. A compact receipt
is registered at
`D:/Compact_Evidence/RustSMF/runs/p7c-plural-union-review-20261024/summary.json`.
No files or processes are deleted. GaimEngine v1, all three Rust overlays,
shared dependencies and retained qualification/failure evidence are preserved.

## 2026-10-24 - P7C plural union export-boundary implementation

Completed the selected producer-only boundary extension on local main based on
`22dfbd6f58b661c2700d50a634e7f42f0b0ea34e`; no commit/push is included. The
existing singular `report` API remains valid, while strict one/two disjoint
`reports` restore all before-values together per clip before emitted sampling.
Full provenance/chain/bound admission precedes mixer allocation; unselected keys
use the reconstructed baseline and the selected union uses the authored GLB.
The CLI filters context by packet clips and binds policy/settings into producer
identity. No authoring, reference schedule, tolerance or engine behavior changed.

Producer `55ad2c76679f41ba75a680c0a83f85c69851bb743d0d366937bd896ee63ebf27`,
exporter `3c8339995f717e3dbdb08b732b49acc3bbce0a16fb1f9f30faaef244ecdeef77`,
bundle `85702c3c37be1d59f988daa66ec13a07af341f6fbf218eab3a8f9255575cc395`.
Ordinary CLI keeps model `d8d9a606...`, all 590 original references
(501,671,081 bytes), mappings, authoring bounds/reports and six selected accessor
extrema exact. All right keys and unselected keys remain exact versus qualified
singular; only six left87/88 keys differ in each of13 gait packets. Mesh/skin/bind,
lineage, supports, root, idle/p25/calibration, 45 other clips, 105 occurrences,
29 raw walk channels and the terminal curve remain exact. Actual CLI controls
prove unchanged singular opted-in and singular/plural omitted model, artifact
and settings bytes. Reversed plural order preserves content and binds settings
order separately. New tests cover union restoration on shared tracks, reversed
order, multiple clips, stale/ambiguous/overlapping reports and cancellation.

Actual receiving passes 46 packets/590 native/WASM independent references,
isolation, six-tick restored replay and cleanup using the unchanged qualified
engine build outputs. Dense proof checks both graphs at all361 phases; all348
outside [86,89] remain exact. The unchanged right13-pose arc max is
0.020891640925 m; the left13-pose max is 0.020938074220 m, both below
0.021012886071 m. Six endpoints, 24 seams, loop/tail, 27 segments and zero knee
inversions pass. True-anchor measurement covers 23,240 planted observations,
retaining all447 increases, 374 previously passing and73 already failing, with
zero new threshold failures. Largest increases are 0.000403009271 m at88.25
left vertex3383 and 0.000237563384 m at88.5 left vertex3489 among existing failures.
The 637-pose pilot completes with expected exit1 and exactly two residual
failures: sole drift (first/max2/23.75) and whole-skin penetration (24.25/51).
Those witnesses and all other pilot cases remain exact; both global sole
criteria now pass. Full P7C/visual acceptance stay open.

The fresh canonical `pwsh -NoProfile -File ./run.ps1 -Task verify` gate passes
706 frontend tests and14 Rust checks. Its first run passed these suites but
failed two context budgets. The general export route now delegates boundary
tests to the focused route; that eight-file route has a measured128 KiB cap.
The initial receiver adapter selected an older target root and refused exact
build hashes; the corrected run reuses the configured, matching qualified
outputs without rebuilding. Initial diagnostic adapters also retained strict
selected-key scale and absent-support metric failures; corrected evidence uses
the required six-key boundary and excludes only zero-observation metrics from
max selection. All failed attempts remain retained; product source stayed stable.

The registered run
`D:/Compact_Evidence/RustSMF/runs/p7c-plural-union-boundary-20261024/`
contains exact commands, source snapshots, fresh receipts, `acceptance.json`,
`summary.json` and cleanup/preservation records. Only newly declared disposable
compatibility controls are released after exact-path/hash checks. GaimEngine v1,
all three Rust overlays, shared dependencies and retained historical qualification
bytes are preserved. TODO closes this batch and retains a read-only review of
the two physical failures before another repair is selected.

## 2026-10-24 - Verified P7C progress publication closeout

The operator explicitly paired Closeout and Publish for the reviewed P7C progress.
Scope is the 20 named source/test/contract/record files since main
`ca75e20dbe55382024bf8c63f88866e8389b8379`: plural rotation authoring and union
source guards, qualified singular export-boundary sampling, left-leg feasibility,
the source-bound reviews and the selected plural-boundary pass-down. The index
was empty; configured origin is `https://github.com/Shoozes/RustSMF.git`; local
main, origin/main and actual remote main started at that same base with no
outgoing commits. There is no unrelated path or commit in this allowlist.

Runtime producer remains `f44a2449...`, exporter `f9e8c7fd...`. Its canonical
704-frontend/14-Rust proof is reused only after matching implementation and test
bytes. Singular GaimEngine acceptance at bundle `51c442b5...` proves 46/590,
348 exact outside poses and bounded receiving/lifecycle acceptance. The 637-pose
physical diagnostic still reports four failures. The older plural candidate's
authoring/reference proof remains valid in its original scope, but comparison
exposes exact runtime leakage; it is not qualified by singular acceptance.

TODO keeps the one selected plural union-boundary Work batch and its five
Done When criteria intact. This publication saves verified progress; it does
not implement that extension, claim full P7C/visual acceptance or release a new
application/engine package. Contract polish changes wording only.

The exact staged tree is checked through an isolated complete tracked-source
projection, with stage/blob identities and preserved checkout representations.
Dependencies and generated retarget bindings use only named temporary junctions;
CLI identity reads use the reviewed Git metadata plus a task-owned copied index,
with optional locks disabled. No Git checkout/branch is created and no dependency
or target/build tree is copied. Current selected source, neighboring behavior,
documentation/context and private guarded-publication checks bind that tree;
actual commands/counts/results are retained in the publication run receipts.

The guarded helper uses `-StagedOnly`, the exact 20-path allowlist, reviewed base
and verified tree. It alone owns authentication, commit and normal push. The
actual commit, tree, remote alignment, preservation and exact publication-scratch
cleanup result belong to
`D:/Compact_Evidence/RustSMF/runs/p7c-verified-progress-publication-20261024/summary.json`.
Required qualification, models/references and historical failures remain at their
original paths. Only newly owned source projection files, private index and named
junctions/runtime state may be removed after verification; shared targets stay.
Preflight binds 6,957 protected files, 6,497,816,075 logical bytes, including
GaimEngine v1, three Rust overlays, shared dependencies and all current retained
singular/plural proof. No bulk cleanup, force push, PR or deployment is included.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-progress-publication | change=recorded exact scoped progress closeout guard and preservation while retaining pending union Work -->

## 2026-10-24 - Plural boundary Review, Recheck and scoped Cleanup

Review and Recheck completed read-only before Cleanup on local main
`ca75e20dbe55382024bf8c63f88866e8389b8379` plus 20 modified/untracked paths.
Producer source remains
`f44a2449f55eac10415f0e824dfffc9e1cb32cbb3b6344f03cd02baecb608d0d`,
exporter `f9e8c7fd28c87f37e493fb235e62c533aee1a316a4ac59907f3fe3586f2e684b`.
Native Summary Bank stdout loaded 15 boundary/two-key owner, contract, test and
consumer files, 194,319 bytes with no skips or saved pack. The strict job parser,
CLI report forwarding/settings, reconstruction/sampling, source guards and
cancellation tests were inspected. No new immediate code defect or measured
optimization target was established.

Recheck used the actual qualified singular `51c442b5...` and retained plural
`633f4373...` bundles/models from the preceding comparison. The repository-owned
read-only `readSkeletalExportGeneration` verifier revalidated all 92 generations:
276 asset/mapping/reference artifacts and 1,180 independent references, including
manifest content identities, producer/settings/input bindings, sizes, hashes and
contained paths. Both model and bundle identities match the preceding full
comparison. Native/WASM runtime observations at 361 poses per graph are reused,
not rerun: plural remains 335/348 outside-left and 326/335 outside-union exact.
The singular acceptance stays valid; raw GLB and reference parity still do not
qualify plural runtime preservation. The optional policy correctly remains
singular-only until its selected extension is implemented.

Two preliminary ad-hoc checks used incorrect descriptor fields; they changed
no input. Verification switched to the repository reader above and passed.
There was no packet corruption or producer failure. No duplicate runtime matrix,
new candidate, prototype, build, dependency copy or native executable copy was
created. Commands ran as read-only Node v26.5.0 stdin modules; the repository
reader check exited 0. Existing canonical 704-frontend/14-Rust and singular
receiving proof remain source-matched, reused evidence rather than fresh runs.

Scoped Cleanup updates only TODO and this review/history record. It makes the
outstanding stage explicit: plural composition Work and its fresh qualification
are pending; neither is implied by this review. The existing five Done When
criteria in `SKELETAL_EXPORT_BOUNDARY.md#next-bounded-pass` remain the one selected
pass-down. No new policy, API, authoring, drift/floor repair, engine change or
publication was added. Full P7C and visual acceptance remain open. GaimEngine v1,
all three Rust overlays, shared dependencies and every retained input/failure
remain protected; no owner file or cache is removed.

`pwsh -NoProfile -File ./run.ps1 -Task context` passed after the record updates:
20 project regressions, 10 context regressions, 69 groups and zero warnings.
Final read-only hashing verifies all 5,981 protected files without mismatch and
all 12 initial source/test/bank paths unchanged. Producer identity stays exact;
`git diff --check` passes, main/HEAD/index stay unchanged, and no deletion or
publication occurs. Only TODO, review and HISTORY are edited in this batch.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-plural-recheck | change=recorded read-only delta validation and clarified pending union Work without altering source or evidence -->

## 2026-10-24 - Read-only plural comparison and selected union boundary repair

Completed the selected comparison on local main
`ca75e20dbe55382024bf8c63f88866e8389b8379`. Native Summary Bank stdout selected
the boundary and two-key groups: 15 files, 189,090 bytes, no skips or saved pack.
All 20 initial dirty paths match the preceding review's recorded source before
comparison. Runtime source remains `f44a2449...`/exporter `f9e8c7fd...`.
Only the requested backlog/pass-down documentation is edited afterward. No
producer, job, model, support, reference, runtime, Git state or retained input
was changed; no candidate, dependency, build or native-copy root was generated.

Comparison identities:

| Graph | Producer source | Model SHA-256 | Bundle SHA-256 |
| --- | --- | --- | --- |
| Qualified singular | `f44a2449f55eac10415f0e824dfffc9e1cb32cbb3b6344f03cd02baecb608d0d` | `137eece56afa6f17a94f458c784bd3a404cc33a875b5d028acb73190428bcbf0` | `51c442b52deaf3d4fd0f004a99e7ec1f19da1fcfdfe40e275edf27f3f394b86f` |
| Retained plural | `3860565c1c1989b47959366a51d8e86ba8e65d93df46a951ef85c82d44fd11d0` | `d8d9a606b1484d8b6a459acb3c1b03e676836f97700fab22b9d79c1df5d377f4` | `633f437350cd9a9821a0b358d3d3b38314a4ad870be255d19c62453d404ebb29` |

Their ordinary walk generations are `9b44bb3d...` and `e4dcf60e...` respectively.
Inputs stay under the existing RustSMF boundary/composition run roots. The
singular GaimEngine `acceptance.json` remains passed/qualified; the older plural
summary and its two-failure physical pilot remain immutable, separate proof.

Read-only Node v26.5.0 scripts were supplied through PowerShell stdin to
`node --input-type=module`; all completed with exit 0. They compare the actual
46 retained packets and raw GLB accessors, then sample each retained gait on
the exact receipt-bound native executable and actual WASM. No tool writes a
fixture, report, cache copy or candidate. Native requests stream at most eight
poses, below 4 MiB per request: 92 foreground native invocations cover 361 poses
per graph. WASM owners release; no native copy, persistent child or new build
is created. Current 1,168 GaimEngine source fingerprints exactly match its bound
build, identity
`800ccf63b07485465b9adb5beb2ba1852909d359d5d7600c2e01fc87541c13a0`.
Build bytes are checked before/after: WASM `7ec92870...`, native `0c6d851f...`.
Runtime and initial repository source identities remain unchanged.

All 45 other clips, 105 other clip occurrences, 29 raw walk channels, mesh,
skin/bind, joint/vertex lineage, root and authored supports match. The right
authoring report and idle/p25/terminal reports are exact. Raw GLB differs only
in LeftUpLeg/LeftLeg/LeftFoot rotations: 32 stored float components per channel
at keys86..89, comprising intended87/88 values and adjacent tangents. Stored
maximum corrections remain 12.267215276931848/6.347503433068767 degrees under
13/7-degree bounds.

Emitted gait keys instead differ at right42 (three joints) and left86/87/88/89
(three joints each): 15 per gait, 195 across 13 packets. Compared with the
qualified singular graph, only six left87/88 entries are intended additions.
The other nine entries are nominal/stored float32 boundary leakage. Both graphs
agree exactly between native and WASM, so the mismatch is producer data.

Only 335/348 runtime poses outside the incremental left interval [86,89] are
exact. The thirteen differences are 41.25 through42.75 by quarter ticks,
85.25/85.5/85.75 and89.25/89.5/89.75. The maximum outside-left skin delta is
`6.784674109140969e-8 m` at42; maximum joint-matrix delta is
`3.550166469690197e-7`. Outside both authoring intervals [42,45] and [86,89],
326/335 are exact: three differences before42, three before86 and three after89.
The largest union-outside skin delta is `5.0887003186173853e-8 m` at41.75.
Root position/yaw remain exact throughout. Overall skin delta reaches
`0.04714974409238255 m` at88 inside intentional left authoring. Tiny outside
differences still fail the exact criterion; no threshold or interval was widened.

The earlier raw-GLB preservation and 46/590 reference parity do not establish
this missing exact runtime property. No new floor/drift qualification or union
repair prototype was performed. Original singular four and plural two physical
failure counts remain source-specific. Every old failed graph and drift artifact
is retained.

Selected one producer batch: extend the existing explicit boundary policy to
validated one/two-record plural selection, restore the declared union before
unselected emitted sampling and retain singular/omitted behavior. The boundary
contract's existing next-pass anchor now owns the binding constraints and five
Done When criteria: strict admission/provenance/cancellation, unchanged model
and references, only six incremental left emitted keys, exact348 outside poses
against qualified singular, current native/WASM dense/kinematic/contact proof,
new46/590 and637-pose qualification, canonical gate and preservation. Model,
quaternions, supports, tolerances, v1 and all three overlays stay fixed. No
additional anatomy, drift/floor repair, engine edit or publication is selected.
TODO selects this batch; implementation requires the next Work instruction.

After the authorized documentation update, `pwsh -NoProfile -File ./run.ps1
-Task context` passed 20 project and 10 context regressions, 69 groups and zero
warnings. `git diff --check` passed. Exactly five planning/evidence docs changed;
all other initial paths and the runtime producer remain exact. Read-only final
hash verification matches all 5,981 protected files, including the previously
qualified exporter identity: GaimEngine v1, three Rust overlays, shared
dependencies and retained evidence are preserved. Nothing was staged, deleted,
committed or pushed. No saved pack, diagnostic artifact or fixture was created.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-plural-comparison | change=recorded read-only retained graph attribution and selected explicit union boundary pass-down -->

## 2026-10-24 - Singular boundary Review, Recheck and scoped Cleanup

Review and Recheck ran read-only first on main
`ca75e20dbe55382024bf8c63f88866e8389b8379` plus its 20 modified/untracked files.
All 20 match `integration-status.json` from the composition run. The producer
remains `f44a2449f55eac10415f0e824dfffc9e1cb32cbb3b6344f03cd02baecb608d0d`;
exporter `f9e8c7fd28c87f37e493fb235e62c533aee1a316a4ac59907f3fe3586f2e684b`.
Native read-only Summary Bank generation selected eight boundary ownership,
implementation, consumer and test files, 99,810 bytes and no skipped paths.
Existing source was reused only after matching its bytes; publication,
conditioning/source guards, legacy jobs and retained evidence were inspected.
No pack, Git state, saved report or source was modified during these two phases.

Recheck closes the earlier unsupported singular option, required-optional-key
trap, gait-only forwarding, settings identity, legacy/plural compatibility and
baseline-mixer cancellation/cleanup findings. The initial fixture issue is
already fixed. Source-matched proof remains valid: 22 focused tests, test
TypeScript, ordinary actual White Wolf CLI control bytes, and the canonical
704-frontend/14-Rust gate. These are reused results, not rerun claims. Independent
references remain authored-GLB samples; no runtime/reference tolerance changed.
No new code defect or measured optimization target was established.

The scoped Cleanup repairs stale work-record organization and reconciles the
newly completed GaimEngine qualification. Bundle SHA-256 is
`51c442b52deaf3d4fd0f004a99e7ec1f19da1fcfdfe40e275edf27f3f394b86f`.
Authoritative `acceptance.json` under
`D:/Compact_Evidence/GaimEngine/runs/p7c-export-boundary-preservation-20261024/`
has `status: passed` and `scopeQualified: true`. Review verifies all seven
hash/length-bound input receipts and stored/expanded drift gzip identities.
Actual 46/590 independent native/WASM receiving, 361 walk poses with all 348
outside exact, 13 local support/skin poses, 27 segments/zero knee inversions,
six independent idle/p25 endpoints, 24 transition seams, isolation, restored
six-tick replay and cleanup pass. The 637-pose pilot completes and correctly
exits 1 for the same four physical failures; separate bounded acceptance passes.

`reference-identity.json` verifies all 590 references (501,671,081 bytes) and
all mappings unchanged. Only 39 erroneous key42 occurrences across 13 packets
are restored; selected keys remain exact. All 23,240 planted observations use
true entry anchors. All 451 positive drift increases were already failures;
there are zero new threshold failures. Largest increase is 0.0015278936431360746 m
at right v200@43.5. Original 345/348 failure and 731-record artifact remain
immutable. The old prepared-probe success alone was insufficient; this actual
renewal closes the singular intake. The prior plural composition remains a
different source-bound candidate, unqualified by this singular acceptance.

TODO selects the next read-only plural boundary comparison before another
producer policy is chosen. Bind both candidates and their raw-GLB, emitted-key
and runtime evidence, attribute deltas and return one bounded pass-down with
proof criteria. Current policy and all original failures stay unchanged.
Full P7C and visual acceptance remain open. The boundary contract and review
snapshot agree; Summary Bank's caller-owned receiving boundary remains accurate.

Only current documentation is changed in this Cleanup. The existing integration
run retains `boundary-review-cleanup.json` with current documentation validation,
source bindings and preservation results. No implementation, dependency, GaimEngine
v1 release, Rust overlay, retained proof or owned output was removed or changed.
No process was launched persistently, no commit/push or external message was sent.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-boundary-review | change=recorded read-only review recheck and scoped backlog proof-boundary cleanup -->

## 2026-10-24 - Singular export-boundary CLI wiring

Integrated the authorized GaimEngine handoff while preserving the composed
producer and all shared owner edits. V3 alone may explicitly set
`export.twoKeyExportBoundary: preserve-unselected-emitted-keys.v1` with a singular
NLERP bake. Unsupported/present-invalid policies, missing singular authoring,
plural selection, other modes and v1/v2 refuse. Omission stays valid: the supplied
patch was adapted because this parser's exact-key list otherwise makes an optional
field required. The policy is hashed in producer settings; engine manifest
semantics are unchanged. Only packets containing the gait receive its generated
singular report. The independent re-imported GLB references remain unchanged.

Source remains local main `ca75e20`; current producer source is
`f44a2449f55eac10415f0e824dfffc9e1cb32cbb3b6344f03cd02baecb608d0d`,
exporter `f9e8c7fd28c87f37e493fb235e62c533aee1a316a4ac59907f3fe3586f2e684b`.
The existing composition run now retains `integration-preflight.json`, its
initial patch, `integration-white-wolf.json`, integration check receipts and
`integration-status.json`. The earlier immutable composition summary still binds
its own qualified producer; this integration does not rewrite that proof.

All 22 focused integration/boundary/job/two-key tests and test TypeScript pass.
Tests prove the nominal/stored timestamp leak, exact unselected emitted keys,
selected authored keys, repeatability, new settings identity, unchanged model and
references, unchanged semantics, omitted/plural compatibility, idle-only packets,
refusal and pre-aborted job cancellation. Existing helper tests cover cancellation
after baseline mixer allocation. The first fixture's all-bind idle clip became
empty on export; using a non-bind constant channel corrected the fixture.

Actual ordinary CLI controls prove omitted singular and plural model, asset,
mapping, reference and settings bytes exactly match their retained baselines.
The singular opt-in asset/reference bytes equal GaimEngine's independently tested
prepared dense proof; the model stays `137eece...`. Its control generation is
`2c4289bee65db434e2b924263245f08de76f5c7542c2c4861ed3222a0d56ffb9`.
These are compatibility controls, not renewed 46-case qualification. Final
canonical `pwsh -NoProfile -File ./run.ps1 -Task verify` is retained at
`checks/boundary-integration-full.json`; final counts/source and owned control
cleanup are recorded in `integration-status.json`.

The boundary route now includes job admission and its focused CLI tests under
112 KiB (97.5 KiB measured). Repeated completed attribution prose was condensed,
with all exact measurements retained in HISTORY and original evidence, preserving
the floor route's existing 80 KiB ceiling. Current docs/TODO distinguish completed
wiring from GaimEngine's pending singular qualification. GaimEngine owns candidate
renewal and all actual 46-case receiving/support/drift/endpoint/kinematic/cleanup
proof. Original strict outside-pose and physical failures stay retained. No engine,
release, Rust overlay, shared dependency or historical evidence was changed; no
commit, push or return message to another chat was sent.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-boundary-integration | change=wired explicit singular policy and retained ordinary CLI compatibility source proof and receiving boundary -->

## 2026-10-24 - Composed right43/44 and left87/88 producer bake

Implemented the selected producer-only NLERP v3 composition on local main
`ca75e20dbe55382024bf8c63f88866e8389b8379`, preserving the six dirty inputs
present at intake. Strict `twoKeyRotationBakes` admits one or two existing-shaped
records and excludes the singular field. Same-clip/joint key or adjacent-interval
overlap refuses before authoring. Both disjoint bakes stage before publication;
the fidelity guard validates actual stored bounds and restores only their union
for every original integer joint matrix, including descendants. Singular reports
and omitted/singular model and emitted-clip bytes remain compatible.

Evidence root:
`D:/Compact_Evidence/RustSMF/runs/p7c-composable-two-key-bake-20261024/`.
Candidate producer source is
`3860565c1c1989b47959366a51d8e86ba8e65d93df46a951ef85c82d44fd11d0`;
exporter is
`550eb0fa3c984489cb601c62809765565c022e6cd76aa43878941640a5b286e9`.
The ordinary serialized model is 2,088,636 bytes, SHA-256
`d8d9a606b1484d8b6a459acb3c1b03e676836f97700fab22b9d79c1df5d377f4`.
Its binary payload equals the measured prototype; only selected rotation accessor
extrema are regenerated. All six accessors match every stored float32 triplet,
with four stale min/max negative controls covering both records. The retained
raw prototype and its conservative old metadata were not rewritten.

Right43/44 retains its exact six rotations and 13-degree bound; left87/88 uses
the measured six rotations under 7 degrees. Maximum actual stored corrections
are 12.267215277/6.347503433 degrees. Actual native/WASM global sole gap and
penetration now pass at 0.020938074220 m versus 0.021012886071 m. The independent
GLB maximum is 0.020938136016 m. Both local 13-pose arcs pass. All 637 independent
pilot observations, 348 outside walk observations, 45 other clips, root,
mesh/skin/bind/lineage, supports, idle/p25, calibration, 24 transition seams and
stored89..90 terminal curve retain acceptance. Nominal89 retains the documented
float32 boundary distinction; no tolerance was widened.

No new drift threshold failure occurs. All 502 increases are retained in
`verification-local.json`; largest is 0.000403014301 m at v3383@88.25, still below
the drift limit. Largest at an already-failed observation is 0.000237562733 m at
v3489@88.5. Earlier right-arc tradeoffs remain unchanged. Drift first/max remains
2/23.75 (maximum 0.673400722680 m), and whole-skin first/max remains 24.25/51
(maximum 0.206904965068 m). The actual floor diagnostic completes with exit 1
for these two retained failures. Separate bounded acceptance exits 0; full P7C
and visual acceptance remain open.

Commands ran through this run's source-bound `run-check.mjs` on Node v26.5.0
and PowerShell 7.6.6. Exact commands, elapsed times, exit codes, snapshots and
useful logs are in `checks/` and `journal.jsonl`:

- Focused two-key/conditioning/job/terminal tests: 28 passed; test TypeScript passed.
- `node --import tsx <run>/produce.mjs pilot walkSlow`, then `all-cases`:
  ordinary CLI generated all 46 packets at the same producer identity.
- `<run>/compatibility.mjs`: singular and omitted model/emitted-clip bytes equal
  their retained baselines; eight real refusals and pre-aborted cancellation
  leave no partial generation or new native copy.
- `<run>/verify-local.mjs`: independently reloads ordinary serialized GLB and
  proves the complete five-case comparison, exact content and drift guard.
- `<run>/assemble.mjs` and `<run>/receive.mjs`: new bundle SHA-256
  `633f437350cd9a9821a0b358d3d3b38314a4ad870be255d19c62453d404ebb29`;
  all 46 packets/590 independent references pass actual native Rust and WASM,
  two-instance isolation, restored six-tick replay and cleanup. Mesh/bind/lineage,
  supports and 105 occurrences of the 45 other clips are exact. Existing engine
  binaries were reused only after exact source/build/output binding.
- `<run>/floor-proof.mjs`: actual 637-pose/55-reference pilot completes; exit 1
  truthfully retains drift and whole-skin failures. `<run>/acceptance.mjs` exits
  0 for the selected bounded repair without relabelling either failure.
- `pwsh -NoProfile -File ./run.ps1 -Task verify`: final canonical application,
  Rust, project, context, guarded Git and process-owner gate; its terminal result
  and exact suite counts are retained in `checks/full-verify.json` and `summary.json`.

The two-key route measures the grown admission/test/contract slice and uses a
120 KiB ceiling. The exporter route includes its optional boundary helper/tests
under 240 KiB. Root/default ceilings are unchanged. Completed LINEAR diagnostic
detail remains in this HISTORY and immutable P7B proof; its repeated conditioning
prose was condensed to keep the floor route within its existing 80 KiB budget.
TODO closes this composition and retains review of the two residual failures.
The run's final summary owns preservation and exact disposable compatibility
cleanup receipts. All qualification generations remain retained. No GaimEngine
source/build, v1 release, Rust overlay, shared dependency or old evidence was
changed. No commit or push was performed in this implementation batch.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-composition-bake | change=recorded strict composition and source-bound receiving physical proof and preservation -->

## 2026-10-24 - P7C review, recheck and accessor coverage cleanup

Review and Recheck inspected main `ca75e20dbe55382024bf8c63f88866e8389b8379`
plus the five local review/feasibility documentation changes. All five matched
the completed feasibility receipt. Native Summary Bank output selected ten
two-key owner/contract/test/consumer files, 99,419 bytes and zero skipped files;
`--out -` generated no saved pack. Implementation, CLI/job admission, source
fidelity, focused tests and actual retained proof were inspected. Producer source
remains ddb72db800c76901ae8cdd119135fb8a48de8ece91f1fc3346edf7fa10e3ffd0;
exporter remains fd3bbda80c10edae0c79855458a6c1a3b610d31e69a0fb106f0544fad69e5d9b.

Verified closed: left87/88 feasibility, stored 7-degree bound and numerical
637-pose proof, preserving the right repair and stored terminal curve. Still
open: producer composition, new ordinary output and actual receiving renewal.
The unqualified experiment has two remaining physical failures; current
production retains four. Full P7C and visual acceptance remain open.

One new coverage gap was found. The retained raw byte-patched prototype
`cde3313cdce28b930ee2659ecfe53427ffb9a82eab21e37c93215533a8eb0ff0`
keeps nine accessor min/max components from its parent. They conservatively
enclose the new samples but differ from actual stored extrema. The ordinary
exporter's existing `getMinMax` path computes fresh bounds, while the CLI test
did not check them. This does not change the measured animation payload.

Cleanup adds exact bounds checks for all three selected ordinary CLI rotation
outputs, reading every float32 CUBICSPLINE triplet component. Two in-memory
negative controls widen min and max separately and must fail the check, so
mere enclosure cannot pass. Existing refusal, reproducibility, source-fidelity,
cancellation and owned test-output cleanup remain exercised. Six focused tests,
test TypeScript and focused ESLint pass. No production source or dependency
change was needed. The protected raw prototype and its prior receipts remain
unchanged; the active contract requires fresh serialization and equivalent
metadata controls for both future authoring records.
The initial orientation-context check exceeded its 88 KiB budget. The selected
TODO item was shortened while its full acceptance contract stayed intact;
no context budget or route changed.

The next batch remains strict one-or-two-record `twoKeyRotationBakes` producer
composition, preserving singular jobs, right43/44 at 13 degrees, left87/88 at
7 degrees and union-only source guards. Its existing pass-down requires the
ordinary CLI, 637-pose pilot and actual 46/590 native/WASM renewal. No feature
implementation or new qualification is claimed by this review/cleanup batch.

Compact receipts are retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-review-recheck-cleanup-20261024/`.
`metadata-observation.json` owns the measured bound differences; `summary.json`
binds current source/test bytes, exact commands, final docs/context validation
and the protected-file recheck. Initial dirty changes remain recoverable in its
patch. GaimEngine v1, all three Rust overlays, shared dependencies and retained
evidence remain preserved. No deletion, Git mutation or publication occurred.

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-review-cleanup | change=rechecked local feasibility and closed exact-accessor-metadata regression coverage -->

## 2026-10-23 - P7C left-leg arc feasibility

Completed the selected local measurement and repair-selection pass on main
`ca75e20dbe55382024bf8c63f88866e8389b8379`, preserving the five existing residual
review documentation changes. Production source remains
ddb72db800c76901ae8cdd119135fb8a48de8ece91f1fc3346edf7fa10e3ffd0; exporter remains
fd3bbda80c10edae0c79855458a6c1a3b610d31e69a0fb106f0544fad69e5d9b. Baseline is the
accepted 2,088,636-byte GLB
137eece56afa6f17a94f458c784bd3a404cc33a875b5d028acb73190428bcbf0, including the
right43/44 correction and terminal closure. No production option, schema,
solver, support, reference or receiving tolerance changed.

The mirrored `two-key-contact-envelope-knee-swivel.v1` family was declared before
probing: left upper/lower leg and foot rotations at 87/88, fixed segment lengths,
ankle X/Z/world-foot orientation, Y lift 0..0.019 m, knee swivel +/-45 degrees,
actual stored corrections <=45 degrees and at most 514 deterministic trials.
The 498 completed trials find swivels 0/0.75 degrees and lifts 0.0095/0.00725 m.
Stored corrections at 87/88 are upper leg 0.588174660/3.285306968, lower leg
1.292904412/6.347503433 and foot 0.707588416/3.062493124 degrees. The selected
production bound is 7 degrees. Original source endpoint transforms agree within
1.519e-7 m and 0.000003416 degrees. The current generic baker reproduces all
three measured track arrays exactly under that bound, leaving its input and
accepted right tracks untouched.

The independent serialized prototype is 2,088,636 bytes and hashes to
cde3313cdce28b930ee2659ecfe53427ffb9a82eab21e37c93215533a8eb0ff0.
Only three selected standard CUBICSPLINE output accessors differ; every other
GLB byte is identical. All 13 quarter poses in [86,89] meet both sole limits and
whole-skin floor locally: maximum 0.020938136016234 m against
0.021012886070916 m. Complete reloaded comparison covers 637 pilot poses,
including 361 walk poses and 348 exact outside observations. Both global sole
criteria pass in the experiment. All 45 other clips, 29 unselected walk channels,
right tracks, root, calibration at 22.5 and 24 transition endpoint seams remain
accepted. No knee inversion occurs; maximum relative segment-length change is
3.514e-7. Drift first/max at 2/23.75 and whole-skin first/max at 24.25/51 remain
exact. Thus two experimental physical criteria remain failed, while the unchanged
production candidate retains all four failures.

All 502 positive drift deltas are retained. The largest is 0.000403014301 m at
v3383@88.25, from 0.020961897887 to 0.021364912187 m, below the 0.042025772142 m
limit. Largest at an already-failed observation is 0.000237562733 m at
v3489@88.5. There are no new drift threshold failures or existing-failure global
bound violations. The prior right-repair 1.528 mm tradeoff remains unchanged.
The complete stored89..90 coefficients and dense terminal poses stay exact.
Nominal 89/60 is 1.589e-8 seconds before the float32 stored89 key; its separate
4.503e-8 m skin difference is recorded rather than treating it as a changed
terminal curve. No acceptance or tolerance was widened.

Evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-left-leg-arc-feasibility-20261023/`.
From `source/frontend`, Node v26.5.0 runs `node --import tsx <run>/probe-final.mjs`
(9,800 ms, exit 0), `source-transforms-final.mjs` (exit 0), `verify.mjs`
(5,109 ms, exit 0), and `authoring-parity.mjs` (exit 0). Declared family, every
trial, actual stored keys, prototype, source controls, all drift increases and
independent serialized comparison are retained. `summary.json` binds final docs
checks, preserved initial dirty patch and protected-file recheck.

Initial harness failures were an overstrict full-mapping identity comparison
between two deliberately different models and a negative-control regex that
missed the existing parser's `unsupported field(s)` wording. The corrected
wrapper pins both identities and proves every other mapping field exact. The
existing parser correctly refuses the proposed plural option. Failed receipts,
initial scripts and `harness-corrections.json` preserve those distinctions; no
production fix was needed. No full application, native/WASM receiving renewal,
engine build or visual acceptance is claimed by this feasibility pass.
All six existing `skeletalTwoKeyRotation.test.ts` tests pass. The initial context
check exceeded the 80 KiB transition-floor group; duplicate completed-feasibility
prose was shortened with full proof retained in its focused contract and HISTORY.
No context budget changed. Final docs/context checks belong to `summary.json`.

TODO selects a strict one-or-two-record `twoKeyRotationBakes` producer option,
mutually exclusive with the preserved singular option. Its contract requires
the accepted right13-degree and measured left7-degree selections together,
union-only original-source guards, actual serialized/pilot and renewed 46/590
receiving proof. The experiment remains unqualified. Models are disposed; no
dependency/build copy or owned process remains. GaimEngine v1, three Rust
overlays, shared dependencies and retained evidence are preserved. Full P7C
remains open. No Git publication occurred.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-left-leg-feasibility | change=proved the declared family, serialized fidelity and bounded producer composition contract -->

## 2026-10-23 - P7C four-failure review and left-leg pass-down

Reviewed clean published main `ca75e20dbe55382024bf8c63f88866e8389b8379`.
Producer source remains
ddb72db800c76901ae8cdd119135fb8a48de8ece91f1fc3346edf7fa10e3ffd0; exporter remains
fd3bbda80c10edae0c79855458a6c1a3b610d31e69a0fb106f0544fad69e5d9b. The accepted
2,088,636-byte GLB hashes to
137eece56afa6f17a94f458c784bd3a404cc33a875b5d028acb73190428bcbf0.
Read-only analysis reused its model, mapping, support and original source;
no candidate, job, reference, receiver or application source was changed.

| Remaining criterion | Retained native/WASM first and maximum | Review attribution |
| --- | --- | --- |
| Sole drift, limit 0.042025772142 m | First left v3398@2, 0.043712615010 m; max left v3467@23.75, 0.673400722680 m | Five of six declared sole windows fail. Original drift already exceeds the limit at 2 and reaches 0.645754080890 m at the maximum witness. This needs a longer contact/trajectory scope. |
| Sole gap, limit 0.021012886071 m | First left v3470@87.25, 0.026621723909 m; max left v3467@87.5, 0.036732888542 m | Only 87.25/87.5/87.75 fail in the full walk. The original STEP maximum witness is +0.000560072711 m above the floor. |
| Sole penetration, same limit | Same first/max as sole gap | The same left-leg downward interpolation arc supplies this second criterion. |
| Whole-skin penetration, same limit | First right v0@24.25, 0.031723661124 m; max right v2@51, 0.206904965068 m | Original integer tick 51 already penetrates 0.206905144981 m. The first fractional witness is introduced by continuity. Both vertices are weighted to right foot/toes outside declared right support. |

Node v26.5.0 independently reloaded all 361 walk poses. The same frozen floor
measurement helper reproduces the retained serialized maxima and all first/max
witnesses; largest native/WASM difference is 8.5328e-8 m. Drift failure ranges
are [2,23.75], [30.75,57.75], [67.5,86.75] and [87.25,88.75] at quarter ticks.
Whole-skin floor ranges are [24.25,24.75], [48.5,63.25] and [87.25,87.75].
The sole pair has only the final three samples. The right43/44 repair stays at
0.020891718305 m in the reloaded GLB. Its retained 1.528 mm increase at an
already-failed drift observation remains explicit; no previous tradeoff is waived.

At stored 87/88, the left ankle is approximately 0.389675 m above the floor;
the interpolated midpoint falls to 0.353815 m. Both stored sole poses are
floor-safe. Three direct-parent left-leg quaternion channels each have 91
canonical keys. This selects left-leg arc feasibility at 87/88, affecting only
[86,89], with 13 local quarter poses and serialized 637-pose baseline comparison
if feasible. The pass-down in SKELETAL_TWO_KEY_ROTATION.md mirrors the retained
bounded right-leg family and preserves current right authoring, root, supports,
all other clips, calibration, seams and the [89,90] terminal curve. Left-leg
feasibility is unmeasured. Long-window drift and right swing-floor work remain later.

The existing job supports one `twoKeyRotationBake` object. Replacing right43/44
with left87/88 would discard an accepted repair. A later producer contract must
explicitly compose the selections and preserve existing single-selection jobs;
this review makes no schema or production change. No full P7C or visual
acceptance is claimed.

Compact review evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-residual-review-20261023/`.
From `source/frontend`, `node --import tsx <run>/review.mjs` exits 0; its
`measurements.json` binds inputs, command/runtime, source controls, support
windows, residual ranges and model disposal. `summary.json` owns final docs
validation, diff scope and protected-file recheck. Native/WASM, full application
and 46/590 receiving gates were retained, not rerun for this documentation review.
No build, dependency copy, owned process or cleanup deletion was needed.
GaimEngine v1, all three Rust overlays, dependencies and evidence remain protected.
TODO now selects the bounded feasibility pass. No Git publication occurred.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-residual-review | change=reviewed all four residual criteria and selected source-bound left-leg feasibility -->

## 2026-10-23 - P7C two-key publication closeout

Prepared the 14-path producer/test/contract/status/bank batch from main
`63d446247f7cfed83700b4455b72b6d4c8babb56`. All candidate files matched the
completed bake receipt before these closeout notes. The implementation and
producer identities remain those recorded below. The canonical local
`pwsh -NoProfile -File ./run.ps1 -Task verify` proof is reused on unchanged
implementation bytes: 693 frontend tests, 14 Rust checks and all application
gates pass. Fresh staged-copy checks cover the publication candidate and records.

Retained receiving proof covers all 46 cases/590 independent references in native
and actual WASM, with isolation, restored replay and resource release. The
637-pose pilot proves the selected 13-pose local repair; its four global physical
failures and the 1.528 mm increase at an existing drift failure remain explicit.
TODO queues the residual drift/floor review. Full P7C and visual acceptance remain open.

The compact publication record is
`D:/Compact_Evidence/RustSMF/runs/p7c-two-key-guarded-publication-20261023/`.
It owns the exact staged tree, isolated checks, guarded `gitpush.ps1 -StagedOnly`
result, actual remote main verification and final resource disposition. Staging
is limited to the 14 reviewed paths; the reviewed base/tree and literal allowlist
constrain the helper. No release or deployment is part of this batch.

Preflight rechecked 5,917 protected files (5,228,945,981 logical bytes), including
GaimEngine v1, all three Rust overlays, shared inputs and retained qualification
and storage receipts. Compacted evidence retains its original paths and bytes.
Only this publication's isolated candidate and ignored allowlist state are
disposable; their shared junction targets remain protected.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-two-key-publication | change=bound scoped closeout and publication to verified source and retained evidence -->

## 2026-10-23 - P7C two-key right-leg producer bake

Implemented the selected local repair on main `63d4462`, preserving the four
existing feasibility documentation changes. New `conditioning.twoKeyRotationBake`
is strict v3 NLERP authoring: one selected gait, three connected non-root joints,
two adjacent internal stored ticks, explicit unit quaternions and an actual
stored correction bound. It clones selected tracks, rebuilds only neighboring
canonical chord tangents and refuses any other stored-value/sign change.
The CLI reloads the serialized output before references and source comparison.
The source guard checks requested orientations/bounds, temporarily restores only
those six local rotations and retains every other original integer matrix guard.
Raw differences remain visible. No solver, receiver schema or tolerance changed.

Producer source is
ddb72db800c76901ae8cdd119135fb8a48de8ece91f1fc3346edf7fa10e3ffd0; exporter is
fd3bbda80c10edae0c79855458a6c1a3b610d31e69a0fb106f0544fad69e5d9b. The new ordinary
CLI model is
137eece56afa6f17a94f458c784bd3a404cc33a875b5d028acb73190428bcbf0
(2,088,636 bytes). Its binary payload is exact to the measured prototype;
serialization additionally updates nine min/max metadata values in the three
selected output accessors. The prototype's whole-file hash therefore differs.
The new bundle is
f2766927489e6ecd446aa60868207330eecf3b77562300035e3a0773b98b3f08.

The 13-pose reloaded GLB check reaches 0.020891718305 m gap/penetration; actual
native/WASM reaches 0.020891640925 m, below 0.021012886071 m. The largest of the
six stored corrections is 12.267215277 degrees against 13. Root, 348 outside
poses, 45 other clips, 29 raw walk channels, 24 slow-walk transition seams,
terminal closure and calibration remain accepted. No new drift threshold
failure or knee inversion occurs; maximum segment-length change remains below
1e-4. Existing v200@43.5 drift increases 0.001527899987 m. Drift first/max at
2/23.75 and whole-skin first/max at 24.25/51 are unchanged. The left sole still
fails at 87.25, maximum 0.036732960250 m at 87.5. All four global physical
criteria/full P7C remain open.

Fresh local proof uses Node v26.5.0/PowerShell 7.6.6. Twenty-three focused tests
and test TypeScript pass. An independent read-only code review found no
actionable guard defect. The actual CLI control without this option reproduces
the previous model bytes, idle/p25/terminal reports. Seven malformed real CLI
jobs and pre-aborted execution refuse with no partial generation or native-copy
leak; unit tests also cover cancellation during authoring and descendant guards.
Initial test failures were corrected fixture assumptions: float32 boundary
time, a deliberately shared unselected track, and an empty exported idle clip.
An initial Node spawn of npm.cmd failed with EINVAL before npm ran; the explicit
PowerShell route passes. No dependency or compiler pin was changed.

All 46 packets were regenerated (111,200 ms) and admitted with mesh/skin/bind,
lineage and support declarations unchanged. Fresh receiving passes 590 independent
references in native and actual WASM (30,632 ms), isolation, six-tick restored
replay and resource cleanup. The unchanged engine build is reused only after
the frozen receiver verifies exact source/output fingerprints. The actual
637-pose/55-reference pilot completes (33,885 ms) and correctly exits 1 for four
retained physical failures. The selected repair acceptance exits 0. Its initial
assertion incorrectly required an identical maximum witness for passing metrics;
roundoff can select different equal extrema. The corrected comparison retains
metric/status bounds and exact first/max witnesses for failed physical criteria.

Evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-two-key-rotation-bake-20261023/`.
`run-check.mjs` binds exact commands, runtime, exits and dirty source snapshots.
The `checks` receipts cover focused proof, type checks, ordinary CLI production,
assembly, actual receiving, floor diagnostic, compatibility, acceptance and the
canonical full verification gate. `summary.json` owns final gate counts,
protection/storage checks and owned resource disposition. Accepted generations
and required evidence remain retained; disposable compatibility outputs have
their own scoped cleanup record. No Git publication occurred.

The first canonical gate passed all 693 frontend tests, 14 Rust checks and
application checks, but failed the context registry's own 120 KiB group budget.
The new focused route expands that group to 121.2 KiB. Its ceiling is now
124 KiB after measurement; other group/default budgets and all production
tolerances stay unchanged. The final canonical rerun binds the corrected bank.

The new contract and focused Summary Bank group route the implementation.
TODO queues residual physical review after this completed bounded bake.
GaimEngine v1, all three Rust overlays, shared dependencies and previous retained
qualification evidence remain protected. No visual or full P7C acceptance is claimed.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-two-key-bake | change=implemented strict producer authoring and recorded actual serialized and receiving proof -->

## 2026-10-23 - P7C right-leg arc feasibility

Completed the selected measurement and repair-selection batch on clean local
main `63d446247f7cfed83700b4455b72b6d4c8babb56`. Producer source remains
bc9a4322bc7f1bab25f9f4bf841972eb61ba3f72eb35aec9c2dfb3befba4433d; exporter remains
7aefabf75b6d119aa6dea0b187b696e0d0692a7c169c5ca8647465d46fb5a3ff. No production
option, solver/schema change, candidate generation or receiving renewal was made.

The declared family changes only mixamorigRightUpLeg, mixamorigRightLeg and
mixamorigRightFoot local rotations at stored ticks 43/44. It reconstructs the
two-bone chain with unchanged lengths, source ankle X/Z and world foot rotation;
knee swivel is bounded to +/-45 degrees and ankle Y lift to 0.019 m. Actual
stored local corrections are bounded to 45 degrees during the search. The
78-trial fixed-ankle slice still reaches 0.050490956696 m. A 503-trial slice with
an additional no-increase cap on already-failing drift points reaches
0.02133758 m. That experimental cap exceeds the selected no-new-failure rule;
the final declared family enforces the unchanged drift threshold, preserves
the original global maximum and records increases at already-failing points.

The final 496 trials find swivels 1.75/0 degrees and ankle lifts
0.01825/0.0095 m at 43/44. Actual stored corrections in degrees are upper leg
6.579325701/0.763575308, lower leg 12.267215277/1.208357544 and foot
5.688909303/0.445273761. The six float32 quaternions are retained verbatim.
Both local sole gap and whole-skin penetration reach 0.020891718305268984 m
across all 13 quarter poses in [42,45], below the unchanged
0.021012886070915813 m limit. Endpoint contacts remain within that limit,
including both-support entry. No new drift threshold failure occurs. Existing
v200@43.5 drift increases from 0.161864934611 to 0.163392834598 m
(0.001527899987 m); this local regression remains explicit in the next contract.

One experimental GLB patches only the three selected CUBICSPLINE output
accessors. All other GLB bytes are identical to parent model
c900e54b0fa93e6874e949f567184e03d24a2d94dfa93f5354159a3d23ddaa26. The retained
2,088,632-byte prototype hashes to
cbbcc1e02914e5639019e3277529ec5077b943e1d1c13ad8d69bdb03b48df6a2. Independent
reload proves 637 pilot poses/361 walk poses, 348 exact outside observations,
45 unchanged clips, 29 unchanged raw walk channels, exact root/calibration and
24 accepted seams for all 12 slow-walk transitions. Terminal closure passes.
Baseline maxima agree with retained native measurements within 7.477e-8 m.
Maximum relative segment-length change is 3.514e-7; no knee inversion occurs.
Original private-source Hips/right-leg/ankle transforms at both keys agree with
the conditioned source within 1.626e-7 m and 0.000003819 degrees.

The initial serializer check incorrectly expected whole-walk sole criteria to
close. Its failure exposed the unchanged left-sole witness v3470@87.25
(0.026621638582 m), maximum v3467@87.5 (0.036732960250 m). The corrected proof
requires the selected local arc criteria and records these global failures.
Drift first/max at 2/23.75 and whole-skin first/max at 24.25/51 remain exact.
All four whole-walk physical criteria remain failed in both the experiment
and unchanged production candidate. Full P7C remains open.

Evidence is retained at
`D:/Compact_Evidence/RustSMF/runs/p7c-right-leg-arc-feasibility-20261023/`.
From `source/frontend`, Node v26.5.0 ran `node --import tsx <run>/probe-final.mjs`
(10,517 ms, exit 0), `verify-final.mjs` (4,969 ms, exit 0), and
`source-transforms.mjs` (exit 0). The family declarations, failed intermediate
slices, initial serializer failure, drift diagnostic, original transforms,
actual stored keys and reloaded measurements remain retained. `summary.json`
binds commands/runtime/source, final docs/context checks and protected-file
recheck. No new full application, native/WASM or visual acceptance is claimed.
Models are disposed and no owned process, copied dependency or build tree remains.

TODO selects a strict producer-only v3 NLERP two-key rotation bake with a
13-degree actual stored bound and a narrow original-source fidelity exception.
Its contract requires serialized local proof and renewed actual 46/590 receiving
qualification on the new producer. GaimEngine v1, all three Rust overlays,
shared dependencies and retained qualification evidence remain protected.
This batch updates only four documentation files; no Git publication occurred.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-right-leg-arc-feasibility | change=proved serialized local arc and recorded residual failures and next producer repair -->

## 2026-10-23 - P7C terminal and feasibility publication closeout

The authorized main publication batch contains 14 named source/test/doc/bank
files: explicit terminal rotation authoring and source-fidelity guards, its
producer identity/CLI wiring, focused tests and contracts, plus the measured
right-sole feasibility decision and bounded next pass. No private source asset,
qualification generation, dependency, receiver implementation or Rust overlay
is included. Local and actual remote main initially equal `999fdcd`.

The producer source remains
bc9a4322bc7f1bab25f9f4bf841972eb61ba3f72eb35aec9c2dfb3befba4433d. Its full
687-frontend/14-Rust gate and actual 46-packet/590-reference receiving proof are
reused on identical implementation bytes. Later docs have their own current
checks. Independent publication review found no actionable code/scope blocker.
The private staged-only helper binds the exact allowlist, reviewed base and
verified candidate tree; it does not absorb other paths or rebase this batch.

The publication run is
`D:/Compact_Evidence/RustSMF/runs/p7c-terminal-guarded-publication-20261023/`.
Its isolated-source/check receipts bind staged blobs to verified checkout bytes;
its summary owns observed tests, the guarded helper result, confirmed remote
commit and final source/protected-file/owned-scratch checks. Isolation reuses
shared dependencies and generated bindings through named junctions; those
targets stay protected. The copied candidate is task-owned publication scratch
and is released after verification, while compact receipts and all qualification
evidence remain retained. No fresh full receiving or engine gate is claimed.

Three terminal seams are repaired. Four drift/floor criteria remain failed;
the distal family was rejected and TODO selects right-leg arc feasibility.
Publishing preserves verified progress; full P7C and the next repair are open.
No deployment or release artifact is included.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-terminal-publication | change=bound guarded scoped progress publication and retained open physical criteria -->

## 2026-10-23 - P7C right-sole arc feasibility

Completed the selected measurement/repair-selection batch on local main
`999fdcdbb0f82d37c5555f4d4b20b7430e2516ec` plus the preserved 14-file candidate.
The reviewed terminal implementation is verified complete; the unmeasured
distal correction claim was actionable. No additional drop-in/inbox item was
supplied or discovered. No production authoring option or fidelity exception was
added. Producer source remains
bc9a4322bc7f1bab25f9f4bf841972eb61ba3f72eb35aec9c2dfb3befba4433d; exporter remains
7aefabf75b6d119aa6dea0b187b696e0d0692a7c169c5ca8647465d46fb5a3ff.

Source STEP v0/v8 fractional heights reproduce about +0.00012599 m. Actual
conditioned mixer measurements reproduce v8@43.25 at -0.03964006761833336 m and
v0@43.5 at -0.05192448898780397 m. The complete five-case 637-pose baseline
agrees with retained receiver metric maxima within 7.537483707e-8 m and retains
the same first-failure vertices/phases. Root composition applies exactly once.
The ankle dips from Y=0.389209186 m at 43 to 0.338970626 m at 43.5, then
0.389209502 m at 44. Its own local rotation cannot change that joint position.

The actual sampled distal channel is mixamorigRightFoot.quaternion (91 keys,
463 influenced vertices); mixamorigRightToeBase has no quaternion track in
walkSlow. Tested one finite six-variable family: independent local XYZ
post-rotations at keys 43/44, actual stored geodesic correction <=45 degrees,
canonical chord keys, fixed coordinate steps 8/4/2/1/0.5/0.25 degrees and at
most three passes per step. The corrected worst-criterion search evaluates 121
trials. Best tested rotations are [0,1,0.5] degrees at 43 and [0,0,-1.5] at 44;
actual stored corrections are 1.118031543 and 1.500001619 degrees.
Both sole criteria still fail at v23@43.5: 0.050155154308 m against the unchanged
0.021012886070915813 m limit. This family is rejected. Its result is not a
global impossibility proof for every distal rotation or an accepted repair.

Measured every declared patch vertex and whole skin over all 13 quarter-tick
poses in [42,45], including both-support entry at 44. The rejected experiment
also received a 361-pose full-walk check: all 348 observations outside [42,45],
root motion and calibration/transition phase inputs remain exact. All 45 other
clips and 12 slow-walk transitions are unchanged; original clips are not mutated.
Drift and whole-skin first/max witnesses remain exactly equal to the independently
measured baseline. Both knees have zero inversions and maximum relative segment
length variation is 3.513350516e-7. Four physical criteria remain failed.
Conditional feasible-candidate serialization/qualification is inapplicable;
no failed prototype GLB or production generation was published.

Selected the next smallest measurement scope: add right upper/lower-leg rotation
control to the same two stored ticks, retaining foot alignment, fixed root and
the existing contact schedule. SKELETAL_CONDITIONING/TODO own its criteria.
This investigates the ankle trajectory; a production repair still requires a
measured candidate, explicit bounds, strict opt-in/source guards and renewed
46/590 receiving proof. Existing terminal, idle and p25 qualification remains
bound to the unchanged producer/content, not to these unqualified experiments.

Retained run:
D:/Compact_Evidence/RustSMF/runs/p7c-right-sole-arc-feasibility-20261023/.
`preflight.json` snapshots all 14 initially dirty files and binds 5,371 protected
files, 4,583,405,172 logical bytes, including the complete terminal run and prior
evidence. `source-*.mjs`, `baseline-mixer.json`, `search-max.json`,
`verification.json` and `journal.jsonl` own commands, scripts, inputs, runtime,
elapsed times, exit codes, candidate parameters and comparisons. The probe and
verification commands run from source/frontend with `node --import tsx`;
baseline-mixer, search-max and verify-family exit 0. These are measurement
successes with an explicitly rejected physical candidate. No new native/WASM
receiving, compiler or full app gate is claimed.

Diagnostics remain retained: the first probe assumed an absent toe channel;
the second used a default float32 interpolant output and an unnecessarily tight
manual/mixer comparison. Changed to the actual mixer. An initial weighted-error
search worsened the worst criterion; the final search prioritizes that criterion
and uses the imported curve evaluator. None of these trials altered source
models or accepted generations. All loaded models are disposed; no persistent
owned process or copied dependency/build tree is retained. No Git publication
or owner deletion was performed.

Closeout uses `pwsh -NoProfile -File ./run.ps1 -Task context` and
`git diff --check`; the run's `summary.json` owns their observed results, final
dirty-source inventory and fresh protected-file comparison. Existing Summary
Bank paths remain correct; no route/cap change is needed. Prior 46/590 receiving
and the 687-frontend/14-Rust producer gate are reused against unchanged code.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-sole-arc-feasibility | change=measured and rejected bounded distal family; selected upstream contact measurement -->

## 2026-10-23 - P7C terminal review, recheck and scoped cleanup

Reviewed local main `999fdcdbb0f82d37c5555f4d4b20b7430e2516ec` plus all 13
terminal-candidate files. At intake, all matched the prior final byte inventory; fresh
`readSkeletalExportProducer()` reports source
bc9a4322bc7f1bab25f9f4bf841972eb61ba3f72eb35aec9c2dfb3befba4433d and exporter
7aefabf75b6d119aa6dea0b187b696e0d0692a7c169c5ca8647465d46fb5a3ff.
Summary Bank routes, implementation, strict parsing, fidelity guards, CLI,
identity, tests and neighboring idle/floor consumers were read. Independent
read-only review found no actionable terminal/fidelity defect. Repository
doc/import/module integrity is checked separately; unrelated app features retain
their existing proof.

Fresh read-only SHA-256/byte checks match all 4,528 protected files,
3,303,093,555 logical bytes, against the terminal run's preflight inventory.
All 46 generation bindings, 138 artifact descriptors and 46 support descriptors
match current files; the 184 generation files total 625,704,558 bytes. Bundle
58faeea3a9e7cf221a48b2692afd7e5158f28ebae2c4aee48bc7206b9754839b and model
c900e54b0fa93e6874e949f567184e03d24a2d94dfa93f5354159a3d23ddaa26 match scoped
acceptance. No tests, compiler or receiving jobs ran during read-only review.
The unchanged implementation reuses the terminal run's actual 46/590 receiving,
637-pose pilot and full 687-frontend/14-Rust gate. These were inspected, not
rerun. The three seam findings are verified closed; the exact four physical
drift/floor witnesses remain open. Full P7C is not accepted.

Scoped cleanup changes docs only: refreshed the stale review snapshot, corrected
the P7B proof owner and selected one bounded right-sole arc feasibility pass in
SKELETAL_CONDITIONING/TODO. The paired failures share v0@43.5 between safe source
ticks 43/44; the right distal-chain correction surface/bound is unmeasured.
The pass checks adjacent [42,45] curves and both-support entry at 44 while
preserving all transition endpoints, walkSlow@22.5 idle calibration and terminal
closure. Its completion is an evidenced repair decision or measured obstruction,
not an unproven production bake. No source, schema, solver or route path changes
were needed. GaimEngine v1, three Rust overlays, shared dependencies, private
inputs and prior evidence are preserved; no publication or owner deletion.

The first docs check passed 20 project tests but found the expanded review
snapshot at 99.4 KiB against the existing 98 KiB route cap. Condensed the
superseded P7B summary to its retained HISTORY pointer. A second check measured
45 excess bytes; exact route-byte inspection and a shorter current summary
resolved it. No budget was raised. Final
`pwsh -NoProfile -File ./run.ps1 -Task context` exits 0: 20 project-integrity
tests, 10 context tests, 385 frontend source/test files, 11 durable docs and
67 context groups pass; defaults are 87.8 KiB with zero warnings. Node is
v26.5.0. `git diff --check` passes. The producer source/identity remains
unchanged; the full producer and receiving gates were reused rather than rerun.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-terminal-review | change=recorded source-bound review and bounded next pass -->

## 2026-10-23 - P7C terminal rotation closure

Implemented the selected ticks 89–90 walkSlow closure from main `999fdcd` plus
the preserved three-file review. Explicit NLERP `terminalRotationClosure`
selects only mixamorigLeftUpLeg, mixamorigLeftLeg and mixamorigLeftFoot, using
their own entry values and a 45-degree stored correction bound. Actual stored
corrections are 21.174786223, 42.790125149 and 11.364110593 degrees. All earlier
values/tangents and evaluated poses through tick 89 remain exact; only terminal
values and final-interval chord tangents are authored. Root trajectory, duration,
29 other raw walk channels, all 45 other canonical clips (105 occurrences),
mesh/skin/bind, mappings and support declarations are unchanged.

Three actual residual loop seams now pass: skin 2.168666982e-7 m, joint position
2.079614104e-7 m and angle 2.957558667e-6 degrees, against the unchanged
0.021012886070915813 m and 5-degree limits. All five tail poses meet the Y=0
floor constraint; minimum skin Y is +0.000268439437 m. The original and repaired
361-pose walks both have zero knee inversions. All 27 segments remain stable,
with maximum relative length variation 3.513350522e-7. All idle/p25 metrics,
endpoint checks and transition seams retain acceptance.

The new 46 packets/590 independent references pass exact native/WASM receiving,
isolation, six-tick restored replay and cleanup against the preserved receiver.
The 637-pose/55-reference pilot has exactly four unchanged drift/floor failures,
with identical first/maximum witnesses. Its expected exit 1 is retained;
separate scoped acceptance passes. All selected Done When criteria are met;
full P7C collision, other roles/phases, scale/facing, f32 and visual acceptance
remain open. No subsequent repair was selected.

The strict recipe, actual bounds, missing/duplicate/root targets, wrong interval,
legacy mode and cancellation are covered. Source-fidelity checks moved to
skeletalConditioningFidelity.ts with the existing export retained. Only the
selected terminal rotations may differ: validate entry targets and stored bounds,
undo just those local rotations for checking every original joint matrix, and
retain the 1e-4 guard for all other transforms/ticks. Raw source differences
remain reported. Tests reject earlier, unselected-terminal and root changes;
walkSlow is never passed as the authored idle.

All 29 focused tests pass. `pwsh -NoProfile -File ./run.ps1 -Task verify` exits
0 in 136419 ms on the final source: 687 frontend tests, 14 Rust checks, lint, production/test type
checks, build and repository/context/main/process guards pass. Actual no-option
GLB bytes match the accepted idle/p25 derivative. Five CLI refusal controls
release native copies and produce no partial generations. Rust solvers and
dependencies are unchanged. Receiver proof reuses its preserved source and exact
native/WASM output renewal; no new full engine-check is claimed.

Retained run:
D:/Compact_Evidence/RustSMF/runs/p7c-terminal-rotation-closure-20261023/final/.
Producer source identity bc9a4322bc7f1bab25f9f4bf841972eb61ba3f72eb35aec9c2dfb3befba4433d;
derivative c900e54b0fa93e6874e949f567184e03d24a2d94dfa93f5354159a3d23ddaa26;
bundle 58faeea3a9e7cf221a48b2692afd7e5158f28ebae2c4aee48bc7206b9754839b.
acceptance.json binds actual proof; the parent run's summary.json owns the final
source inventory, check receipts, protected-file/resource audit and local state.

Two diagnostic runner failures remain retained: the first WASM-only probe passed
exports instead of WebAssembly.Instance, then used the documented instance;
the first acceptance probe compared endpoint error vectors against a different
retained reference generation. The corrected check retains unchanged v1 limits
and independently proves exact unselected clips/channels. Context routing initially
exceeded two existing caps; moved terminal details to their focused contract and
condensed duplicate export notes. No existing cap was raised. New routes point
to the terminal/fidelity owners; prior review/p25 records and all retained proof
are preserved. A final diff check found one trailing blank line in a producer-bound
file. Removing it renewed the source identity; all 46 generations, receiving,
physical pilot, controls and full gate were renewed under final/. The GLB stays
byte-identical. An initial renewal launch from repo cwd refused missing tsx;
frontend cwd resolved it before production. Both candidate graphs and diagnostics
remain retained. Work remains local and uncommitted.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-terminal-rotation-closure | change=closed three residual seams with exact receiving and preserved physical baselines -->

## 2026-10-23 - Seven-failure review and selected terminal closure

Reviewed clean main `999fdcdbb0f82d37c5555f4d4b20b7430e2516ec`, the published
candidate's source-byte inventory, and retained source attribution/receiving
measurements. All 20 published source descriptors match. All 2,482 protected
files (1,981,705,422 logical bytes) match the retained preflight hashes, including
GaimEngine v1, the three Rust overlays, shared dependency sentinels and prior
qualification evidence. Source/evidence review made no implementation changes
and launched no compiler, receiving, browser or model job.

The complete 637-pose/55-reference pilot in
D:/Compact_Evidence/RustSMF/runs/p7c-idle-planted-bake-20261023/actual-floor-pilot-renewed.json
still reports exactly seven failed criteria. Its bundle is
9ef2ad7d65411be1e8364d2c73a5c581013ab610c50f74e1059ae33f9aa17ecb;
the derivative is 8e4f45b01cf5bc52a561f47c638fbf7cff617282d71d2224fd0b14415edfe5bd.
This review reuses those complete measurements; it does not claim a fresh pilot.

| Criterion | Retained maximum | Limit | Cause |
| --- | --- | --- | --- |
| Planted sole drift | 0.673400723 m, left v3467@23.75 | 0.042025772 m | Original motion drifts; fractional conditioning changes the maximum. |
| Sole gap | 0.051924414 m, right v0@43.5 | 0.021012886 m | Downward interpolated arc between source ticks 43/44. |
| Sole penetration | Same 0.051924414 m witness | 0.021012886 m | Same arc, separately failed criterion. |
| Whole-skin penetration | 0.206904965 m, v2@51 | 0.021012886 m | Original integer pose penetrates; interpolation adds earlier failures. |
| Loop skin seam | 0.301496329 m, v980, 90 -> 0 | 0.021012886 m | Nonperiodic residual source endpoint. |
| Loop joint-position seam | 0.298733394 m, joint 7 | 0.021012886 m | Same endpoint; mixamorigLeftLeg. |
| Loop joint-angle seam | 21.702578178 degrees, joint 7 | 5 degrees | Same endpoint rotation. |

Selected one bounded producer pass: close only the three residual loop seams
through terminal rotations of mixamorigLeftUpLeg, mixamorigLeftLeg and
mixamorigLeftFoot. Read-only inspection of the stored canonical walkSlow packet
finds tick-89 local angles from entry of 0.572364579, 0.168551239 and
0.658501027 degrees, but tick-90 angles of 21.174786180, 42.790123250 and
11.364110209. The current 89 -> 90 knee step is 42.813554353 degrees.
Residual hip translation already agrees to roundoff; the original hip travel
was extracted to the locomotion root. The final [89,90) span is unsupported;
all declared support observations end before it. Root translation alone cannot
repair the residual orientation seam.

The selected contract in SKELETAL_CONDITIONING.md replaces only those terminal
rotations with their own entry values, preserving root travel and the first
89 ticks, with canonical final-interval tangents and an explicit 45-degree
stored correction bound. This is a proposed repair, not a measured passing
candidate. The worker must prove seam/floor/kinematic limits and preservation
after serialization. The retained floor receipt checked knee/segment validity
for idle/p25 only; a slow-walk kinematic baseline must be established explicitly.
Four drift/floor failures remain deferred. Full P7C and visual acceptance remain
open; an unmet tail constraint requires measured diagnosis before widening scope.

TODO now selects that pass and retains the four physical criteria. Completed
idle/P7B/p25 backlog entries and superseded p25 pass-down prose were removed;
their existing implementation contracts, history and immutable evidence remain.
Summary Bank ownership and budgets are unchanged. No task-owned processes or
scratch were created; no evidence or shared dependency cleanup was performed.

`node scripts/verify-context-bank.mjs` passes: 66 groups, 87.7 KiB default,
zero warnings. The first expanded-route check rejected excess context; the
pass-down was shortened within existing caps. `node scripts/verify-project-integrity.mjs`
passes (382 frontend source/test files, 11 durable docs), and `git diff --check`
passes. No product tests or physical measurements were rerun. The three changed
documentation files remain local; no commit or push was requested for this review.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-slow-walk-review | change=reviewed seven physical failures and selected bounded terminal rotation closure -->

## 2026-10-23 - P7C guarded publication closeout

Closeout/Publish authorizes the verified 20-file P7C batch from local main
6eb5e8bfdc5c8b4658cc328a9796d2dd33a00e35 to existing origin/main through
gitpush.ps1 StagedOnly, with an explicit path allowlist and reviewed tree.
The publication receipt at
D:/Compact_Evidence/RustSMF/runs/p7c-guarded-publication-20261023/
binds the staged candidate, isolated verification and confirmed remote commit.

Reused proof remains bound to the unchanged implementation bytes in the idle
run below: 682 frontend tests, 14 Rust checks, all 46 packets/590 references,
actual native/WASM parity, p25 and no-option compatibility, and owned cleanup.
Publication does not close the seven slow-walk failures or full P7C acceptance.
TODO retains those outcomes; Summary Bank routes the floor and idle owners.
GaimEngine v1, all three Rust overlays, shared dependencies and qualification
evidence remain protected. The retained receiver build is required proof;
publication scratch has a separate owned cleanup route and no shared target
or dependency deletion is authorized.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-guarded-publication | change=bound verified progress publication and retained milestone limits -->

## 2026-10-23 - P7C idle planted-contact bake

Dropin/Work accepted the selected idle-only pass-down at local main 6eb5e8b plus
the preserved 12-file candidate. P25 was verified complete; the inbox contained
only its policy README. Root-only cancellation was unsupported by measurement:
removing root travel gave 0.461246 m drift; fitting one translation to both soles
left 0.182892 m against 0.042026 m. Reused the unchanged canonical Rust contact
solver through a bounded native JSON example/adapter, with no copied equations
or GaimEngine source changes. Only the selected idle's pelvis translation and
hip/knee/ankle/toe rotation channels are authored. Root and upper-body local
channels, duration, both endpoints, mesh/skin/bind and 45 other clips are retained.

At 201 actual idle quarter-tick samples, maximum planted drift drops from
0.243508944674649 m to 0.0038391876231595413 m. Sole gap is
0.0028231030835864784 m and whole-skin/sole penetration 0.0013677948343130963 m;
all meet unchanged limits. Both knees have zero inversions; 27 segments have
maximum relative length change 2.0227983577694888e-7. Six idle/p25 source endpoint
comparisons and all applicable seams pass. All 45 unselected clips (81 repeated
occurrences), root motion and 23 unaffected raw idle channels compare exactly.
The p25 repair and support patches/windows/modes/unsupported spans are unchanged.

The 46 new packets/590 references pass exact native/WASM receiving, isolation,
six-tick restored replay and cleanup. The 637-sample/55-reference five-case pilot
retains exactly seven slow-walk failures, with unchanged measurements; its exit
1 is expected and retained. Separate scoped repair acceptance exits 0. This
completes the selected idle Done When, not full P7C collision, other roles/phases,
scale/facing, f32 receiving or attended visual acceptance.

Retained run: D:/Compact_Evidence/RustSMF/runs/p7c-idle-planted-bake-20261023/.
Producer source identity 930f4d9f5bee8b634cdad8b01e28dc3d5cdc509cf12cb25feb00575410637e53;
derived GLB 8e4f45b01cf5bc52a561f47c638fbf7cff617282d71d2224fd0b14415edfe5bd;
bundle 9ef2ad7d65411be1e8364d2c73a5c581013ab610c50f74e1059ae33f9aa17ecb.
The recipe/report bind declared 0.1 m/60-degree bounds, source calibration at
unchanged walkSlow@22.5, actual stored corrections and native source/executable
hashes. Maximum pelvis correction is about 0.001952 m and local rotation 26.245
degrees. The generic library/v1/libm pin are unchanged; pinned serde_json is a
native-example dev dependency. The producer identity includes every new owner.

The shared engine native trace was replaced by concurrent builds, so the first
pilot attempt correctly refused its old exact-output binding. Rebuilt the
preserved 1,161-file receiver into an owned target. renewed-engine-build.json
transparently reuses the prior unchanged-source 134-command passed gate and adds
two observed locked offline builds; no fresh full engine-check is claimed.
WASM stays 7ec92870...dde; renewed native is 8015c500...7285. The concurrent
shader candidate remains outside this qualification. Original source/proof and
shared dependencies are preserved, and new native copies/assets release.

Two diagnostic refusals remain recorded: the initial candidate hit the original
tick-preservation guard, which is now extended only for explicitly authored idle
interiors while retaining endpoint/other-role limits; and the first isolation
probe compared downstream local-TRS decomposition bytes, differing near 1e-15.
The corrected probe proves exact raw GLB channel preservation without changing
physical or receiving tolerances. A synthetic floor fixture was corrected to
start at its declared floor before focused proof. All 24 focused tests pass,
including serialized reload, bounds/selection, native failure and active cancel
cleanup. Final producer/context/portability proof is recorded at closeout.

Final `pwsh -NoProfile -File ./run.ps1 -Task verify` exits 0 in 194164 ms:
682 frontend tests, 14 Rust checks, lint, production/test type checks, build,
project/context and main/process guards pass. The native bridge example's test
passes. Native/browser-WASM transition portability rebuilds and passes nine
corrected frames with fingerprint 61931913f4cced0d; both exact artifacts are
retained. An explicit after-spawn cancellation probe observes the live frozen
native executable and verifies its release. Actual no-option P7B and p25-only
GLBs remain byte-identical to their accepted baselines; floor reports also match.

The read-only storage audit verifies ten named artifacts with no findings.
An optional attempt to capture the producer executable after all Cargo tests
correctly refused changed shared-cache bytes; no replacement was substituted
for the hash observed during production. Its disposable runtime copies were
released by contract; receiving reopens the retained immutable GLB/packet graph.
The initial absent-inventory audit failure and corrected passing audit remain
in the journal. The owned receiver target and source/receipt graphs remain
retained for exact-output verification; no prior files were removed.

The focused idle route owns the new transport dependency lock; the generic
contact route retains canonical solver ownership and its exact libm declaration.
No existing context budget was raised. TODO now retains seven slow-walk failures
without selecting another repair. Work remains local and unpublished.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-idle-planted-bake | change=closed selected authoring and actual receiving while retaining unresolved course proof -->

## 2026-10-23 - P7C review, recheck and scoped cleanup

Reviewed local main at `6eb5e8b` plus its 12 dirty candidate files through the
conditioning, floor and export routes. Rechecked all candidate hashes, 469
protected inputs, 12 receipt bindings and 1,161 engine source hashes before
cleanup. The two p25 penetration findings are verified closed; the eight
remaining physical failures stay open. Coverage is the current P7C producer
batch and affected receivers/contracts, not an audit of unrelated app behavior.

Found and repaired one P2 guard defect: computed lift could fit maxLiftMeters
while float32 key rounding exceeded it. A synthetic floor of 0.002 m accepted
0.30201001465320587 m stored lift against a declared 0.30201001192092897 m bound.
The new regression failed on the old implementation and passes after checking
actual stored offsets. An exactly sufficient stored bound still passes; source
keys and bind pose remain unchanged on refusal. All 18 focused tests pass.

The rebuilt GLB and all 138 asset/mapping/reference artifacts are byte-identical
to the preceding p25 candidate. New producer source identity:
`61b3284b8e090d22ed3409333f675b0e991fb41f1390002ea0ade349342b2b37`.
Bundle: `3955c56d0ffb3f2016347b1a40de46b66731f276a2af615384fe515a7f401211`.
The 46 packets/590 references pass exact native/WASM receiving, isolation,
six-tick restore replay and cleanup. The 637-sample pilot repeats the same
bounded p25 success, endpoint/seam/knee/segment results and eight unchanged
physical failures; its expected exit 1 is retained and scoped acceptance passes.

Concurrent GaimEngine shader work changed scene.mjs after our preflight. The
live receiving attempt correctly refused the stale engine gate. We preserved
that work and froze the 1,161 exact gate-bound source files in this run, recovering
only scene.mjs from ad07276 with its hash-matched CRLF bytes. The preserved
receiver reuses the accepted exact native/WASM outputs and unchanged guards;
no engine source or owner docs were edited. This qualifies the new producer
against that accepted receiver, not the concurrent shader candidate. Its future
integration requires a fresh source-matched engine gate and receiving pass.

Retained run: D:/Compact_Evidence/RustSMF/runs/p7c-p25-review-cleanup-20261023/.
The preflight, output-equivalence.json, receiver-fixture.json, failed live receipt,
actual-bundle-receiving-frozen.json, actual-floor-pilot.json, repair-acceptance.json
and journal preserve source bindings, observations and fallback provenance.
The initial focused command used the wrong dependency working directory; the
corrected frontend command produced the intended failing regression. Both
results are retained. The first full producer run passed 676 frontend tests, 14 Rust checks and
code/build gates, but failed TODO schema validation after our compact rewrite.
Restored both completed entries to the required seven fields; final closeout
is recorded below.

Final `pwsh -NoProfile -File ./run.ps1 -Task verify` exits 0 in 140278 ms:
676 frontend tests, 14 Rust checks, lint, production/test type checks, build,
project/context, main and process-ownership guards pass. The actual no-option
White Wolf control again matches accepted P7B byte-for-byte and has no floor
report. Closing documentation uses the separate final-context receipt. The
preflight catalogs 868 protected files; closeout binds their final byte audit,
exact build outputs, released native copies/assets and source snapshots. The
new receiver fixture is 19,074,579 source bytes; no shared dependency or Cargo
target tree was copied. Routes still fit their existing budgets; no route or
budget changes were needed in this cleanup.

The next bounded Work batch is idle planted contact only, with unchanged entry
anchors and support declarations; SKELETAL_CONDITIONING owns the acceptance.
Seven slow-walk failures and full P7C remain open after that future target.
No publication or broad deletion is part of this review/cleanup.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-review-cleanup | change=closed evidenced stored-lift defect and retained guarded receiving fallback -->

## 2026-10-23 - P7C p25 floor-constrained start/stop bake

Implemented opt-in `conditioning.transitionFloor` for named generated NLERP
start/stop clips. It measures all skin at quarter ticks and bakes bounded
interior locomotion-root Y keys while preserving the endpoints, root X/Z/yaw,
joint rotations, mesh/skin/bind and other clips. Its report records declared
floor/lift bounds, seven actual lift values and 25 before/after minimum heights.
Unsafe endpoints, invalid selection, excessive lift and cancellation refuse
without changing original clips or the loaded bind pose. Producer identity now
includes the new helper. Existing modes remain compatible: the actual no-option
White Wolf derivative is byte-identical to accepted P7B (`d862cb57...aa028`).

Actual pair penetration drops from 0.082395 m to 0.0006689944911612844 m (start)
and 0.0006690006037463614 m (stop), against 0.021012886070915813 m. Both 25-sample
native/WASM courses pass. Four pre-bake endpoint comparisons and four seam
pairs pass unchanged limits. Both knees have zero inversions; all 27 physical
segments stay stable (maximum relative change 1.1925891094828643e-7). The
source-bound pole calibration comes from the unchanged published slow-walk p25
endpoint, not the corrected transition. Mesh, bind, skin, mappings, support
patches/windows/unsupported spans and all 44 unselected clips match P7B exactly.

All 46 new packets/590 references pass native/WASM comparison, two-instance
isolation, six-tick restored replay and cleanup through the unchanged engine
receiving test. The five-case pilot measures 637 samples/55 independent
references and correctly exits 1 with exactly the same eight remaining physical
criteria failed. `verify-repair.mjs` exits 0 after asserting the repaired pair,
endpoint/knee/segment checks and unchanged failure baselines. Full P7C stays open.

Retained run:
`D:/Compact_Evidence/RustSMF/runs/p7c-p25-floor-bake-20261023/`.
Producer source identity `3a0bff4fd9a82d6ebb96bb8a22ce57f3cd80ae6d155c58f22a99159164d7ac1c`;
derived GLB `5eaa978b9cd5f240a36894b74836ea962d6d26ddaad44135ce96c539b07e364b`;
actual bundle `132bed7ac9c6fa914d5c9f9dd8e97f54f019862949c6032de994e0ffb46e8c4f`.
`repair-acceptance.json`, both actual receiving receipts, `content-isolation.json`,
`legacy-control.json` and the journal own exact source/input/result bindings.
The task runner's missing Node bootstrap and later cumulative image-budget
failure remain recorded. Resuming through the existing isolated CLI per job
completed the candidate with unchanged resource limits and dependencies.

`pwsh -NoProfile -File ./run.ps1 -Task verify` exits 0: 675 frontend tests,
14 Rust checks, lint, production/test type checks, build, project/context,
Git-main and process-ownership guards pass. New focused coverage includes
selection/bounds, endpoint preservation, GLB roundtrip, no-option equivalence
and cancellation restoration. The focused floor route fits its 80 KiB cap;
existing budgets are unchanged. Engine build outputs and the three Rust overlays
remain unchanged, and current source matches the retained engine gate. Existing
qualification and attribution evidence is preserved. This batch remains local
and unpublished; no GaimEngine source or owner documentation was edited.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-p25-floor-bake | change=closed source-bound p25 repair and renewed actual receiving while retaining full P7C failures -->

## 2026-10-23 - Five-case P7C failure attribution

At RustSMF `6eb5e8b`, attributed all ten physical failures from GaimEngine
`ad07276`'s five-case floor pilot. The conditioning contract records the cause
table and exact witnesses; TODO selects one next repair, the explicit offline
floor-constrained p25 start/stop bake. No content or engine repair was implemented.

From `source/frontend`,
`node --import tsx D:/Compact_Evidence/RustSMF/runs/p7c-five-case-attribution-20261023/attribute.mjs fractional-controls`
exited 0. Independent GLB evaluation covered 637 quarter-tick samples, 55
position/joint/root reference samples, 20 first/maximum records, 142 original
integer poses and a reconstructed local-TRS midpoint. It distinguishes original
motion/support limitations, introduced fractional floor arcs, original loop
nonperiodicity and unconstrained generated transition blends. The initial probe
failed an unnecessarily strict raw-inverse-bind assertion; the corrected probe
uses unchanged v1 comparison limits and retains both results. No P7C threshold
was changed. The journal, source snapshots and measurement receipts remain in
that run, separate from accepted P7B and failed P7C evidence.

All 445 protected files match before/after, including retained qualification,
five shared dependency sentinels, the frozen archive and three Rust overlays.
All 1,161 engine source hashes match its accepted gate. Existing engine
native/WASM receiving proof is reused; no engine code, shared dependency,
private source or retained evidence was edited. P7B stays complete; P7C stays
open. This attribution and TODO update remain local and unpublished.

Documentation checks: `node scripts/verify-context-bank.mjs` and
`node scripts/verify-project-integrity.mjs` pass, as does `git diff --check`.
The first draft exceeded existing TODO route budgets and used a machine-local
path in the portable queue. Linking the detailed criteria and consolidating
completed P7B records fixed both; no context budget or route was changed.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7c-five-case-attribution | change=recorded source-bound ten-failure attribution and the selected p25 transition repair -->

## 2026-10-23 - P7B publication scratch cleanup complete

Closed the remaining task-owned scratch on RustSMF `e8fcba0`. Preflight matched
all 1,361 snapshot paths to the published candidate, verified the two exact
dependency-junction targets and found no active snapshot process. Five separate
native PowerShell `Remove-Item -LiteralPath` commands were accepted through the
normal policy checks. Neither force nor recursion was used for junction removal.
After confirming both links were absent and zero reparse points remained, only
the resolved contained snapshot was removed recursively; its archive and JSON
allowlist were then removed individually. No policy setting or approval override
was changed. Earlier rejected attempts remain in their original receipts.

All three exact task paths are absent. Released 63,348,546 logical bytes across
1,361 copied source files, the archive and allowlist. Both shared dependency
targets remain available; five dependency-file hashes match. All 400 existing
qualification/evidence files and all three GaimEngine Rust overlay hashes are
unchanged. GaimEngine remains at `2d0362b`, with its existing owner status intact;
this pass made no engine edit and preserves v1. Source, private models and
receiving proof remain untouched.

The additive receipt `publication-cleanup-complete-20261023.json` in
`D:/Compact_Evidence/RustSMF/runs/p7b-chord-conditioning-20261022/` binds the
accepted commands, exact scope and preservation checks. TODO and the current
review snapshot close the scratch item. P7C and installed-dialog acceptance
remain separate. Final documentation validation is recorded in that receipt.

<!-- AI-edited: 2026-10-23 | agent=Codex/root | task=p7b-scratch-closeout | change=recorded policy-accepted scoped cleanup and unchanged shared evidence and Rust overlays -->

## 2026-10-22 - Published P7B review and record cleanup

Reviewed clean RustSMF `08152f09a7807d96cbbadeb87e3fb3df2ade8c19`, tree
`ceb44dc336f6997441874161ab503abdcc37ba7a`. Summary Bank selected conditioning,
skeletal export and guarded publication; implementation, interpolation, caller
integration, schemas, focused tests and retained proof were inspected. No new
producer defect was confirmed. At intake, fifteen closeout files matched exact
recorded hashes; HISTORY's only delta was the reviewed publication wording.
The existing 24 focused tests, 667-frontend/14-Rust full gate and ten publication
guard tests were reused, not rerun for this records-only batch.

The actual-bundle receipt remains byte-identical at
`059910b8c4130f9107d0e195189af4f9581e687a17fc951b6a7717aae944b083`:
all 46 packets, 590 references, isolation, six-tick replay and cleanup pass.
Its separate 38 targeted samples and 36 endpoints retain their original proof.
The earlier interpolation and support blockers are therefore closed for the
selected mode and transient contact limits. P7C remains separate.

Guarded publication is complete at `08152f0`; the existing run's
`publication.json` binds the exact staged tree and confirmed remote commit.
Its `publication-cleanup.json` separately records the rejected nonrecursive
junction removal and 63,350,439 retained scratch bytes. The three exact scratch
paths and two links still exist. Their unchanged execution-policy blocker was
not retried or bypassed. Private qualification data and shared dependencies
remain protected.

GaimEngine independently advanced from `b65541f` to `2d0362b` through five
documentation/routing files. All three Rust overlay hashes still match the
publication preservation baseline; engine v1 source is unchanged. This pass
made no GaimEngine edit. Cleanup corrected review/TODO status; implementation,
routes, accepted evidence and publication are unchanged. Final
`pwsh -NoProfile -File ./run.ps1 -Task context` exited 0: both validators,
20 project-integrity tests and ten context tests pass. Initial review growth
exceeded one route's 98 KiB budget; condensing superseded review prose into
HISTORY links restored that same budget. No budget or route was changed.

<!-- AI-edited: 2026-10-22 | agent=Codex/root | task=p7b-published-review | change=rechecked source-bound qualification and separated published delivery from blocked scratch cleanup -->

## 2026-10-22 - P7B producer NLERP and actual 46-case qualification

Implemented the explicit job-v3 mode
`continuous-60hz-locomotion-root-nlerp`. Original jobs and the original mode
retain their behavior. Non-locomotion joint rotations serialize standard glTF
chord CUBICSPLINE from stored float32 values/times with hemisphere continuity;
only that conditioning context admits exact canonical chord tracks. Translation,
scale and root rotation stay LINEAR, root yaw is continuously unwrapped, and
fractional transition targets are evaluated from the revised stored curve.
The new helper and interpolation dependency are included in producer identity.

Original White Wolf bytes and all retained failed evidence remain intact. The
re-imported derivative retains 3,726 vertices, authored skin/bind/influences,
28 original joints plus one unweighted locomotion root, ten source roles and
36 six-tick transitions. Maximum original integer-tick joint-matrix difference
is `9.590332776809873e-7` against `1e-4`. Producer source identity is
`ec060ec39e419b7e3e1327499bc31f23fc2e4f1d5cefed71c8ca711cb35e009e`;
exporter identity is
`c90689a42697967bab3571d7adcf20dd6b2bc1a118514357c1e34b8925414110`.
Original model identity is
`e37f63b05b5f0873f95ed3b1468f0c736155e9f8af4ea9a4738bbcee151faf07`;
serialized derivative identity is
`d862cb5708fa788ce12b28a7b8efa8457abbd0c8e1b18b7293423e5fbceaa028`.

All 46 actual packets pass 590 independent references with exact native/WASM
equality at unchanged GaimEngine v1 tolerances. A separate bounded source probe
matches canonical source evaluation exactly and passes 38 targeted receiving
samples. All 36 transition endpoints pass; maximum matrix/position difference
is `6.792987030657116e-7`, and maximum root-yaw difference is
`1.572125860604956e-7`. Two probe-construction failures are retained separately;
they were repaired by matching the established common-bind-space source chain,
without changing the engine, reference values or receiving tolerances.

Authored support uses 70 vertices per sole, the positive-Z left index-finger pad
`[2110,2111]` over `damageFall [12,13)`, and the negative-Z right forearm point
`[1656]` over `[6,7)`. Exact source/export indices, skin weights, normals,
anatomical views and quarter-tick contact measurements are retained. The body
contacts are transient; no torso, stable-support or P7C acceptance is claimed.
The complete 604-span authoring partitions all 46 clips, including every endpoint
clip; bundle assembly merges only adjacent identical spans to 88 and binds v1
sidecars without copying generation data. The 46-packet bundle is 623,767,879
aggregate bytes, with a 112,061-byte index. Unsupported spans retain reasons.

Local proof: 24 focused conditioner/export/job/CLI/publication tests passed.
`pwsh -NoProfile -File ./run.ps1 -Task verify` exited 0 in 151.273 seconds,
including 667 frontend tests and 14 Rust checks. The before/after dirty-source
inventory is unchanged at
`405a3e3ca22222bdc787c7ae67a1a0e5b91fa630b1007f9ed29cb32ab088e484`.
GaimEngine's fresh gate passes 134 commands and 1,101 Node tests with 1,158
stable source files, one expected build-dependent skip and two existing GPU
ignores. Its receipt is
`C:/DevStuff/GaimEngine/.artifacts/proof/1792721749866-22464-engine-check.json`.
The engine v1 runtime and all three pre-existing Rust overlays are preserved.

Retained producer run:
`D:/Compact_Evidence/RustSMF/runs/p7b-chord-conditioning-20261022/`.
`all-cases-exports.json`, `independent-source-probes.json`, `authored-support.json`,
`support-authoring/`, `gaim-bundle.json`, `gaim-supports/`, source snapshots and
the compact summary/journal form the source-bound graph. The paired receiver
run is `D:/Compact_Evidence/GaimEngine/runs/p7b-chord-receiving-20261022/`.
Its `actual-bundle-receiving.json` passes all 46 cases, support admission,
comparison, instance isolation, six-tick restore replay and cleanup; SHA-256 is
`059910b8c4130f9107d0e195189af4f9581e687a17fc951b6a7717aae944b083`.
The source-probe receipt and compatibility controls remain in that paired run.

P7B is complete with the support limits above. P7C and distribution remain
separate. Publication uses the scoped staged-tree guard in `GIT_PUBLISH.md`.

<!-- AI-edited: 2026-10-22 | agent=Codex/root | task=p7b-chord-conditioning | change=recorded producer-only NLERP, actual support and all 46 receiving cases at fixed v1 -->

## 2026-10-22 - P7B review and receiver recheck

Reviewed RustSMF `b50bed1` on `main`, preserving the pre-existing TODO overlay.
Summary Bank routed the conditioning contract, implementation and tests. The
original-to-derived position metric is world-space for the GLB-loaded attached
meshes; a fixture check matched its Wave and Turn results against Three.js
`SkinnedMesh.applyBoneTransform` followed by `mesh.matrixWorld`. No producer
source defect was confirmed. The conditioning guide now names that coordinate
frame.

Rechecked GaimEngine `61dcd13`. Its receiver validates support semantics from
the same bounded bytes whose size and hash it checked, and binds transition
report rows to all 36 recipe tuples and packet cases. In the GaimEngine checkout,
`node --test tests/product/humanoid-input-bundle.mjs` exited 0 with 44 tests
passing, including both support-byte and transition-lineage regressions. Three
unrelated modified Rust files and two local documentation edits were preserved;
this pass made no GaimEngine edits. No RustSMF source changes were made; this
batch closes the review in documentation.

The current local GaimEngine documentation then selected a separate
source-role/endpoint-lineage admission pass. Static inspection confirms that the
reader only requires gait and idle source clips in the recipe, uses the first
matching conditioning row for base cases, and does not bind each endpoint clip
duration to its source row. Its cited source-role probes were not rerun here;
the receiver source/tests remain unmodified in GaimEngine.

P7B remains blocked by the existing 19/65 independent-reference failures and
missing authored support content. The full milestone and P7C remain open as
tracked in TODO.

<!-- AI-edited: 2026-10-22 | agent=Codex/root | task=p7b-review-recheck-cleanup | change=recorded current producer review, receiver closure recheck and unchanged P7B blocker -->

## 2026-10-22 - P7B tooling closeout; content remains blocked

Completed explicit v3 conditioning, immutable export and GaimEngine's 46-case
bundle tooling. Focused producer tests pass 21/21; `run.ps1 -Task verify` passes
664 frontend tests and 14 Rust checks. GaimEngine's 133-command gate and all 46
synthetic receiving packets pass. The actual eleven-packet comparison retains
65 native/WASM-equal samples but 19 independent-reference failures. The operator
kept v1 and the conditioning recipe; actual support authoring, complete content
receiving and P7C remain open. [SKELETAL_CONDITIONING.md](SKELETAL_CONDITIONING.md)
owns the contract and exact failure metrics. The local run at
`D:/Compact_Evidence/RustSMF/runs/p7b-conditioning-20261022/` retains original
producer bindings in `summary.json` and guarded publication in `publication.json`.
Private inputs and generated qualification packets are excluded from Git.

## 2026-10-21 - Local skeletal asset packet exporter

Complete with verified limitations on local main at source revision
`f1e6dc7e8e5aa8a8001aa3384c77600bfa0e2fb5`. Added the strict
`rustsmf.skeletal-export-job.v1` CLI and `gaim.skeletal-asset.v1`, mapping,
reference-sample, and immutable-generation outputs. The job reads one bounded,
self-contained GLB through RustSMF's loader. Bind transforms must match authored
inverse-bind matrices. Every admitted vertex, triangle, joint, influence and key
is retained; unsupported forms and caps fail closed. The complete job and root,
unit, interpolation, coordinate, root-motion and limit contracts are in
`SKELETAL_EXPORT.md`.

The reviewed diagnostic packet uses project-owned `examples/rustsmf-demo.glb`,
input SHA-256
`749527c997ac44e34a5e4d45e7860df5a9db5eb0977e4957cfb6b82a84acf9c7`.
The current generation is
`output/skeletal-export-priority7a-20261021/generations/c0a321b7786d415d00795304f6834738343fd98e03d0c40d1f67431c8c9b6d7b/`;
its manifest SHA-256 is
`2ab580657f8539d62927291dd0d4530220061a7b0f19bd13e47cc2d6ff7c602e`.
It contains five joints, 2,400 vertices, 360 indices, two clips, 18 asset keys,
and ten full-source reference samples. Producer revision is
`f1e6dc7e8e5aa8a8001aa3384c77600bfa0e2fb5`; working tree is dirty. Producer
source identity is
`07a499ad3bc87569cd2391b85b9043a98fcf087ac8f6ce687945fa7d41eca1ee`, exporter
identity `f4dcb7f15691e845f002159880ee1239ca893b4f757d57b249da51647e65162a`,
and canonical input-set identity
`d5d9720c28d2058ea060a120b626985289be6a9fafed54cbaf18c9c4ab7c62ab`. Settings
identity is
`b1e587cd4fc3d4a928c60bbdf8c9b920f3f49d773e1aeca7f2f65aa01b870336`.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `asset.json` | 664,734 | `d53b051f1d0777a254db7df78075fe7bc5a1066ab3d383a30750e3cbece1a28c` |
| `mapping.json` | 204,988 | `acc5329f34e0e1b5c5c6507e8f3870bbc67482324f13dc7f01ed5276ea9137c6` |
| `references.json` | 4,288,216 | `cace1c5e083618c3237151df6cf82cdcca621366dcdcf39b331985edbffb458f` |

Reference tolerances are 5e-5 position, 1e-4 radians for normals, 1e-4 for
matrices, and 1e-5 for root position/yaw. Receiver-side fractional Wave
comparison reported maximum position error 2.481e-5, normal error 5.772e-5
radians, and joint-matrix error 5.772e-5; endpoint errors were zero and root
errors were below 1e-8. The source references remain evaluated by RustSMF's
Three.js loader and mixer.

The command `npm.cmd --prefix source/frontend run skeletal-export -- --job <absolute-job-path>`
exited 0 twice with the same generation ID and artifact hashes. An independent
packet audit verified pointer and manifest schema,
generation ID, immutable/manifest-last fields, raw source hash, canonical
`SHA-256(JSON.stringify(inputs))`, all artifact byte counts/hashes, both mapping
and reference source identities, and complete fixture counts. Wrong-root CLI
input preserved the accepted pointer; generation tests also cover precommit
failure/cancellation rollback. The oversized Sable source was rejected at
10,425 vertices without trimming.

Focused proof passed: 11/11 skeletal tests; production and test TypeScript
`tsc --noEmit`; targeted ESLint; the game-ready dependency guard; Summary Bank
validation and 10/10 context-bank tests; project integrity (373 frontend files,
11 durable docs); and `git diff --check`. Full application verification,
humanoid qualification, consumer runtime admission, and gameplay acceptance
were not part of this CLI slice. Signal Robot proves the RustSMF exporter path
only; no GaimEngine files were changed and nothing was published.

## 2026-10-21 - Explicit skeletal clip selection

Complete with verified limitations on local main based on source revision
`f1e6dc7e8e5aa8a8001aa3384c77600bfa0e2fb5`. Added
`rustsmf.skeletal-export-job.v2` with 1–32 unique clip IDs matched against
exact source GLB animation names. Missing, duplicate, and ambiguous requests
fail before publication. Selected clips and reference samples follow request
order, and the selection is bound into settings and generation identity. Job
v1 keeps its all-admitted-clips behavior and settings contract. The selected
clip path leaves full input bytes and their source hash intact.

Focused job/CLI proof passed (4/4): v1 all-clips output, v2 order and reference
selection, source hash preservation, identity changes, and current-pointer
preservation after invalid selections. V1 retains its recorded settings identity.
Final verification passed: 14/14 skeletal tests, 19/19 game-ready tests,
production and test TypeScript typechecks, targeted ESLint, Summary Bank
validation, 10/10 context-bank tests, project integrity (373 frontend files and
11 durable docs), and `git diff --check`. The registered Fight Game Study
source was supplied for the candidate. Its
`makerBodySources.wolf` entry and `.fighter` package SHA-256 match
`64c1c506bd868eda3412ce46f0f758d4c9553e094a8da799f72ea133a668d901`.
`decodeMakerDocument` confirmed the distinct body import-source identity
`50277b11cec817161fdec6d84d35e88ad108398aee6f2cff40056a55120acaf2`, embedded
body GLB SHA-256
`e37f63b05b5f0873f95ed3b1468f0c736155e9f8af4ea9a4738bbcee151faf07`, and
movement-document identity
`13afb2ee91cb797d4a174ff5ec767fab90cfa5b1e5048a0fe2907872505b7884`. RustSMF's
loader confirmed one root `mixamorigHips`, 28 joints, 3,726 vertices, 38 unique
source animations, and one exact match each for `idle` and `walk`.

The initial bind refusal was traced to node 35 `wolf-normalization`, a shared
ancestor of mesh and joints with uniform scale `4.407004976`. The authored
`mixamorigHips` inverse bind contains translation Y `-0.493159413` and Z
`0.001420893`, while the loaded joint world matrix has scale `4.40700498` and
translation Y `2.17335599`, Z `-0.006261882`. Across all 28 joints,
`jointWorld × inverseBind` resolves to one common scene-root bind-shape matrix
with maximum element difference `2.18e-7`. RustSMF now validates that shared,
nonsingular bind shape and bakes it into common-bind-space geometry. A focused
regression verifies every mesh vertex and all reference-sample positions retain
the common ancestor scale.

The exact v2 `idle`/`walk` job was rerun with the original root and staged GLB.
It now reaches animation validation and exits 1 before creating a generation
or current pointer: `Clip idle track mixamorigHips.quaternion uses unsupported
STEP interpolation; only LINEAR vector and shortest-arc quaternion tracks are
admitted.` The GLB declares STEP samplers for the selected clips (51 keys per
idle channel; 41 per walk channel), which glTF supports but the current
`gaim.skeletal-asset.v1` track contract does not represent. The hash-verified
GLB remains staged at
`output/skeletal-export-priority7b-white-wolf-20261021/source/captain-wolf.glb`;
its hash and the source `.fighter` package hash were rechecked unchanged. No
generation was published.

A bounded in-memory conditioning study sampled each selected STEP channel at
all integer 60 Hz ticks and treated those samples as LINEAR tracks. Separate
Three.js mixers evaluated the original and conditioned motion at the exporter's
five existing reference phases per clip, including all three fractional
interior phases. Existing tolerances were unchanged: 5e-5 m position, 1e-4 rad
normal angle, 1e-4 joint-matrix element, 1e-5 m root position, and 1e-5 rad root
yaw. Maximum errors were:

| Clip | Position (m) | Normal (rad) | Joint matrix | Root position (m) | Root yaw (rad) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `idle` | 0.115687 | 0.091299 | 0.383627 | 0.007722 | 0.009570 |
| `walk` | 0.250483 | 0.290050 | 1.067419 | 0.056404 | 0.031743 |

All five measures fail for both clips. The conditioned tracks would require
1,932 keys against the 16,384-key cap, with 28 joints, 3,726 vertices, and two
clips, so count limits are not the blocker. The source also exceeds the current
separate-root-motion policy at tick 0: residual non-yaw rotation is 0.033546 rad
for `idle` and 0.183953 rad for `walk`, against the 1e-5 rad limit. Conditioning
therefore stops before publication or any schema/runtime change. The P7B
generation root and current pointer remain absent; the staged GLB and source
package hashes were rechecked unchanged. No receiving-engine qualification,
redistribution, or P7C claim was made.

## 2026-10-16 - Current-source installed API acceptance and recovery closeout

Complete with verified limitations on local main `279a537`: restored the three
isolated original recovery generations and removed the prior retained test
install, then tested a fresh owned candidate. All 507 implementation inputs
remain SHA-256 `114b2ff12a1153aabf9da5d935d6d20266a12ddbd2a9e987f2a6dbe3f2b2eef6`.
No implementation input changed during this pass.

Reused exact-source `verify` proof (643 units, 14 Rust verification steps).
The remaining sequential gates exited 0: `test:e2e -NoGenEye` (212),
`test:journey` (13), `test:visual-strict` (3), `retarget:runtime-proof`
(49 preflight, 18 sampler/24 refusals, 33 core/40 refusals, 34 advanced/30
refusals), desktop smoke's release build/14 native tests/18 IPC mocks, and
`package:windows`. Runtime: Node 26.5.0, PowerShell 7.6.6, Rust/Cargo 1.98.1.
Installer SHA-256: `91652a41783dbdd60e50c40bfe3ea15f25dfde42851de0c98c09809db1b2b1ea`.
Installed executable: `cad9b2e9143004cf84a9a47f85f7c4fcc54ff3fb5ae967bb009846d5f5d74695`;
all five resources match, GUI subsystem 2. Fourteen new required journey media
were retained; prior fixed-output bytes and nanosecond mtimes restored exactly.

The operator chose GenEye and APIs/Playwright, with no CUA or take over for the
continuation. Playwright 1.60.0 attached to the installed WebView2 over process-only
loopback CDP. Generated fixtures entered DOM inputs. Successful real native
preflight, bake, correlated cancellation and recovery requests were observed;
no IPC response was mocked and no retarget WASM loaded. Unselected native reads
still fail with `NATIVE_PATH_NOT_SELECTED`.

- Transfer preview/discard, Apply, undo/redo and continued editing passed.
  A DOM observer clicked the real Cancel control as bake preparation mounted;
  native cancellation succeeded and both clips remained.
- ZIP choice/Escape, malformed GLB/ZIP and missing-texture refusals preserved
  the model. A valid textured ZIP's native recovery project independently
  retained triangle positions and exact decoded 2x2 texture pixels.
- Two queued captures canceled during preparation and retained their rows through
  retry, with no native save issued. Actual destination saving remains unobserved.
- Ordinary Recover read the real Rust-written project, including after a new
  process. Rename/undo and autosave worked. Independent GLB accessors retained
  23 joints, raw influences, binds, hierarchy/material and expected rotations
  at 0/.25/.5/.75/1 seconds before and after restart.

GenEye's initial exact-HWND empty-editor compositor capture was usable. The later
candidate was minimized/offscreen, leaving native capture unavailable; its window
API ACL refusal was preserved. Separate Playwright motion screenshots were
reviewed by the host. Local GenEye feedback/index and docs/context checks pass;
Tulpa-box was not executed.

Both API trees (seven process identities each) and endpoints released. The
candidate executable/registration are absent after uninstall. All three original
recovery generations again match hashes, sizes, attributes and creation/write
times. Private profiles remain; no refused deletion was retried. The reliability
receipt's `windowsAcceptanceWork` and `windows-acceptance` evidence retain exact
argv, source, package/API/semantic checks and cleanup. Native file/source picker
selection, project Save/cancel/manual reopen and queue destination Save/cancel/
retry remain in TODO. No commit, push, version or public release changed.

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=installed-api-acceptance | change=recorded real native API proof, exact cleanup and remaining dialog limits -->

## 2026-10-16 - Review, recheck and GLB preparation cleanup

Read-only review began on main `279a537fb41e87d17af287bc03ea343189119149`
with 11 inherited modified paths. All 507 implementation inputs matched the
prior seven-gate source `a28b7baec2eb52e18dd95c38fb9ff3e8e21769a0387e67049b48cf24693c0b47`.
Coverage included history/Skin restores, captured UUID bindings, OBJ/DAE/GLB
resource ownership, portable retarget contracts and animal ancestry, ZIP/queue
consumers, tests and current docs. Prior reliability and missing-texture findings
remain closed for that source; installed acceptance remains unverified.

A new P2 regression injected failure during GLB geometry preparation. Parsing
had already allocated shared geometry, material, texture and skeleton resources;
all four disposal counts were zero instead of one. Cleanup now covers every
post-parse rejection through one scene envelope, preserving the original error
and node parents. Texture and preparation failures share the regression fixture.
The original negative control exited 1; baseline and repaired focused sets passed
72 and 73 tests. The final nine GLB cases pass. Test callback types were corrected
after TS7006; an invocation from the repo root could not resolve project-local
tsx and was corrected to the frontend directory.

Measured context rendering at 256 KiB emitted 82,051 and 98,306 bytes without
truncation for geometry preparation and current verification. The largest files
accounted for 27.4% and 30.3%, each routed three times; neither group includes
generated payloads. After deduplicating the fixture and shortening repeated
prose, their caps changed from 80 to 82 KiB and 96 to 98 KiB. Paths, defaults and
the 256 KiB ceiling are unchanged. Context validation and ten regressions pass;
APP_STATE now records the actual 84 KiB orientation cap and avoids stale journey
counts.

Final delta proof shares 507 inputs, SHA-256
`114b2ff12a1153aabf9da5d935d6d20266a12ddbd2a9e987f2a6dbe3f2b2eef6`.
`pwsh -NoProfile -File run.ps1 -Task verify` exited 0: 643 frontend units,
14 Rust verification steps, lint, app/test typechecks, build/chunk/dependency
guards and repository/context checks. From `source/frontend`,
`node ../node_modules/@playwright/test/cli.js test tests/interchange-reliability.spec.ts tests/archive-intake.spec.ts --workers=1`
ran with a unique `--output` directory: all 26 cases passed without retries,
skips or global errors. Node 26.5.0, PowerShell 7.6.6 and Rust/Cargo 1.98.1 were
used. The existing reliability receipt's `glbPreparationCleanup` owns exact argv,
attempts, source identity, bounded output and process ownership. Full journeys,
strict visuals, actual-WASM parity, desktop smoke and packaging were not rerun
for this delta; earlier evidence keeps its earlier source identity.

Read-only inspection of `output/windows-repaired-20261016/native-receipt.json`
found all eight recorded processes absent, with the test installation retained.
Three isolated recovery backups match recorded bytes, hashes, creation/write
times and attributes. Restoration is unrecorded; backups were not restored or
removed by this pass. TODO now orders journal/recovery reconciliation before
renewed current-source packaging and attended Windows acceptance. Earlier gates
and package remain bound to their earlier source. No installation, recovery,
profile, private asset, Original reference, Git index or publication was changed.

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=review-recheck-cleanup | change=recorded bounded GLB repair, source-bound checks and recovery handoff -->

## 2026-10-16 - Windows acceptance discoveries and repaired candidate

At `279a537`, native recovery editing, project Save/cancel/reopen and queue
Save/cancel/retry passed. Parsed files retain 23 joints, 24 vertices, influences,
materials and motion at 0/.25/.5/.75/1 seconds. Retry preserves completed bytes/
mtime. ZIP Escape restores Open focus; malformed GLB preserves the model.

A referenced missing GLTF texture instead loaded a gray replacement. Its new
browser assertion failed before repair. The loader now rejects swallowed texture
failures and disposes shared partial-scene resources once. Three focused browser
checks and eight GLB units pass. Windows release builds now use the GUI subsystem;
the queue drops browser-only download guidance.

All seven sequential gates pass on 507 inputs, SHA-256
`a28b7baec2eb52e18dd95c38fb9ff3e8e21769a0387e67049b48cf24693c0b47`:
verify (642 units, 14 Rust steps), browser (212), journeys (13), strict visuals (3),
native/actual-WASM parity, desktop smoke (14 native tests, 18 IPC mocks), packaging.
The first verification attempt passed tests but exceeded two route budgets;
shorter notes restored their limits. Original references and protected media match.

Repaired installer SHA-256:
`7bf64b6ea41203ec5d60c6d045d1cfe68797623f5e996f0d2ddc4ef25f0dd9ea`.
Its installed executable/resources match; GUI subsystem 2 launches without a
console descendant. Attended Transfer and repaired intake acceptance remain active.
The reliability receipt keeps separate `windowsContinuation`/`windowsRepair`
records. Three recovery generations were restored, then isolated for this session.
Automatic approval review blocked deletion of the inactive 77,797,149-byte profile;
it stays private without retry. Changes remain local; public preview unchanged.


## 2026-10-16 - Reliability recheck and owned cleanup

Read-only review matched all 507 implementation inputs to the prior seven-gate
source `89b60bab6fb79327a254cc1487365f9a304e7be2e7ca8d719d0bf6d8e9bb9e8e`.
The seven supplied findings remain verified closed for that source. Inspection
covered history/skin consumers, captured bindings, resource loaders, portable
retarget boundaries, animal ancestry and their behavioral tests.

A new injected geometry-preparation failure reproduced two disposals of an unused
OBJ texture. Unused-material release now follows successful preparation; failure
cleanup releases used and unused textures once and preserves the original error.
The negative control failed before repair; 70 focused units pass afterward.
Final source: 507 inputs, SHA-256
`f384ac60c21b86fd7d682b8c4f207cf34ac9b73cbcaac33f3e3e3bc4fbafc47c`.
`pwsh -NoProfile -File run.ps1 -Task verify` passes 641 frontend units and all
14 Rust verification steps. An earlier attempt passed units/Rust but failed
documentation budgets; shortening the notes restored the existing route limits.
No route ownership changed. Nine sequential `interchange-reliability.spec.ts`
browser cases pass on the same final source, covering delayed OBJ/DAE resources,
editable failures and independently sampled direct/queued roundtrips. The other
broad gates were not rerun for this delta; their earlier source identity remains.

All 20 required new media/captures, 14 restored fixed-path media and three strict
reference images retain their bytes. The nine owned native process identities
exited; `native.ps1 -Action Restore` and an independent metadata check confirm
all three original recovery generations exactly. The owned silent uninstaller
exited zero; test installation and registration are absent. Automatic approval
review refused deletion of the inactive WebView profile as blocked by policy;
76,674,781 logical bytes remain private. The earlier refused profile was untouched.

The existing compact reliability receipt retains this delta and original gate/
package identities. Installed Transfer/queue/recovery continuation remains
unverified; TODO selects an attended final-source Windows pass. No publication,
version, UI, Sable, ZIP/export contract or private-asset change belongs to cleanup.

## 2026-10-16 - Editing and interchange reliability accepted in source

Base main `7244351` plus 28 inherited dirty paths. The supplied seven findings
were implemented in priority order: shared redo invalidation and atomic skin/
history restores; zero-clip undo; structurally remapped captured UUID channels;
settled OBJ/DAE resources; explicit DAE fidelity refusals and named clips; private
retarget node identities, one-frame reference poses and consistent 512-bone
bounds. Animal ancestry stops at unknown, Spine and unrelated deform boundaries.
The final review also repaired a repeated-UUID prefix/index substitution case.

All seven sequential gates pass on 507 Git-clean implementation inputs, SHA-256
`89b60bab6fb79327a254cc1487365f9a304e7be2e7ca8d719d0bf6d8e9bb9e8e`:
`verify` (640 frontend units; 14 Rust verification steps), `test:e2e -NoGenEye`
(211), `test:journey -NoGenEye` (13), `test:visual-strict` (3),
`retarget:runtime-proof`, `desktop-smoke` (14 native boundary tests, 18 IPC mocks)
and `package:windows`. Runtime parity covers 49 preflight cases plus two size
refusals, 18 sampler/24 refusal, 33 core/40 refusal and 34 advanced/30 refusal
cases, with exact structure/codes and numeric tolerance 1e-6.

Six final Transfer captures were reviewed across the existing viewport/DPI
matrix. Original references are unchanged. Fourteen new required journey media
are retained; earlier fixed-path bytes and modification times were restored.
The compact `Compact_Evidence/RustSMF/runs/reliability-20261016/summary.json`
owns commands, source identities, attempts, captures and resource disposition.
The local unsigned installer SHA-256 is
`6b252063fa501b40a4c074b2096726c1e65f1762ed2a628ea24fcc366487f0b9`.
Version and public preview remain unchanged.

Installed acceptance remains partial: the executable and five bundled resources
match; real Open cancellation and generated 23-bone model/playback are observed.
The Windows controller twice refused the WebView-owned source-picker Open button;
operator action is requested with the generated path filled in. Native Transfer,
queue/project/recovery continuation is not inferred from browser mocks. The owned
session remains identified under ignored `output/reliability-20261016/` pending
that action; its three original recovery generations are isolated safely and must
be restored before session cleanup. The earlier Windows session restored all
three generations and removed its installation/processes; automatic approval
review rejected deletion of its inactive WebView profile, which remains private.

Existing footer cleanup omits unavailable model/effort fields and preserves known
attribution. New routes remain focused (62 groups; 83.7 KiB default). Sable,
ZIP/export fixes, original/private assets and owner work are preserved. Work is
local on main; no commit, push, version change or release publication.

## 2026-10-16 — Published animal-chain review and local cleanup

Clean main/live origin `7244351c7ff8bd4e5c5b8b7d0f58b4b03d7d80d4` matched the
published 500-input six-gate proof below. Review inspected shared preflight,
Transfer/profile consumers, independent fixtures, the ordinary journey and media.

A new `joint99` deform intermediate reproduced a false tail correspondence:
the independent expected body-only map failed before repair. Traversal now skips
only helpers/non-bone ancestors, leaving unknown deform segments explicit.
Source/target regressions join the helper positives and authoritative-map cases;
26 independent animal fixtures now feed 43 native/actual-browser-WASM cases.

Focused proof: `cargo test --locked --release --manifest-path
source/retarget-core/Cargo.toml --target-dir output/retarget-core/cargo-target
--lib` passed 32 units. `run.ps1 -Task retarget:runtime-proof` passed 43 preflight,
14 sampler/20 refusal, 29 core/40 refusal and 33 advanced/30 refusal cases, with
exact structures and numbers within 1e-6. The targeted animal continuity journey
passed ordinary preview/correction/discard/Apply/history/project/queued GLB checks,
independent motion/skin assertions and six viewport sizes. Rust formatting,
context/project validators and their 30 regressions pass. No new full six-gate or
installed-Windows acceptance is inferred. The published gate keeps its source.

The final focused runtime/journey source has 500 Git-clean inputs, SHA-256
`da9a44b31d9c5dac88af90565934f60894cc717ba3bd1edb6eb4221d967761eb`.
`guidance-publish-receipt.json`'s `animalChainReview` owns attempts, source/media
identities and cleanup. Earlier fixture whitespace was finalized by rustfmt;
the final runtime proof is recorded separately. Existing Summary Bank routes
cover the unchanged owners. Completed prose was condensed to retain their caps.
TODO selects attended current-source Windows Transfer/ZIP/queue acceptance next.
ZIP/export behavior, four Sable previews, Original and private inputs remain;
no version, installer, rig creation, publication or private-asset distribution.

## 2026-10-16 — Animal-chain assistance accepted locally

Base `e8cd39036170c51aa22524494442d95b2adc4d59` plus the preceding uncommitted
guidance cleanup. Shared Rust preflight adds reviewed fore/hind, tail and wing
correspondence through named anatomy, side and deform ancestry. Explicit maps
win; ambiguous, branched, unequal, conflicting and overflowing segments cannot
fall through to humanoid/normalized/fuzzy matching. Quadrupeds no longer infer
up from hips/head. No new controls, rig creation or solver replacement.

Twenty-four first-party cases have independent expected maps/refusals and
mutation controls. The ordinary animal journey checks all paired families,
correction/profile roundtrip, canonical preview/discard, Apply, undo/redo,
project reopen and queued GLB re-import. Parsed 30-degree motion and raw skin
influences survive. Six widths fit; desktop/narrow views are reviewed.

The final sequential `pwsh -NoProfile -File run.ps1 -Task` gate passed:
verify (624 frontend units, 32 retarget-core units, 14 Rust verification steps),
test:e2e -NoGenEye (197), test:journey -NoGenEye (13), test:visual-strict (3),
retarget:runtime-proof (41 preflight, 14 sampler/20 refusal, 29 core/40 refusal,
33 advanced/30 refusal), desktop-smoke (release build, 14 native boundary units,
18 mocked IPC cases). All share 500 Git-clean implementation inputs, SHA-256
`ab388944d9776e560dc0d9999e5c0b587d7d3522ec3622bb8b72dec8e834c1cd`.
An earlier verify passed before the final overflow/fixture review; it remains
superseded in the receipt. No acceptance gate was waived.

The complete lazy WASM is 919363 bytes, below the unchanged 1 MiB guard. An Idle
WebM joins the unchanged Walk/Run/Sit files; the combined GIF shows all four.
Actual playback/decoded model pixels establish motion; no private input is used.
Sable source, Original reference, private dummy and required earlier media
retain their hashes. The existing guidance receipt's `animalChain` section
owns source/media identities, attempts, captures, cleanup and disk disposition.
Installed Windows interaction and arbitrary animal quality remain unverified;
no publication, version or installer change belongs to this local batch.

After the gate, the requested disk cleanup used Cargo's offline dev-profile
clean for only the Tauri and retarget-core target directories. Dry runs, path/
reparse checks and process ownership preceded deletion. Cargo removed 13437
generated files (8.8 GiB logical); immediate C: free-space measurements rose
by 8354258944 bytes (7.78 GiB). Release/proof binaries, dependencies, source,
required media, recovery and private assets remain. D: was not modified.
The same receipt holds before/after measurements; implementation inputs remain
unchanged, and final document/context validation passed separately.

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=animal-chain-assistance | change=recorded final source-bound implementation proof -->

## 2026-10-16 — Published guidance and Sable preview recheck

Read-only intake found clean local/live main `e8cd39036170c51aa22524494442d95b2adc4d59`.
All 495 published implementation inputs matched the previous receipt; 21 bound
media/protected hashes matched, including four public previews, 14 required
journey files, the overview, Original and private dummy. Existing captures and
decoded-motion evidence remain attached to that source; no media was regenerated.

Local cleanup corrects lone FBX/DAE missing-texture warnings and source-aware
export wording, including GLB defaults and default-only fallback. Help has a
six-size browser assertion. Two stale Summary Bank notes now identify native
Rust/worker WASM production. TODO selects reviewed animal-chain suggestions with
independent fixtures, parity, explicit-map review and preview/history continuity.
Repeated closed-out notes were condensed to preserve existing context budgets.

Focused Chromium Help/render/export checks passed 25/25 without retries, skips
or unexpected errors; seven Sable units passed, including dense floor/loop and
mutation guards. Test typecheck, context/project validation and their 30
regressions passed. The browser build passed; no full release gate or new Windows
acceptance is claimed. `guidance-publish-receipt.json`'s separate `guidanceReview`
section owns commands, final local input identities and resource disposition.
The owned browser/server exited; private assets, recovery and prior evidence
remain protected. No commit/push, animal implementation or asset change occurred.

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=review-cleanup | change=rechecked published guidance and recorded local proof -->

## 2026-10-16 — Standalone guidance, concise copy and Sable motion

Base: published main `719d69b931f5658574d1ccd04eff12d0a9e000dd`.
README, Help, quickstarts and Modern hints use short action-first wording.
Optional sample authoring and batch-job details have separate developer guides;
front-facing instructions have no external-editor requirement or references.
Technical provenance remains accurate. Existing workflow limits stay visible.

Three silent 640×480 VP9 WebMs show Walk, Run and Sit, each 2.4 seconds. A small
GIF preview links to the WebMs. These are fixed-camera RustSMF canvas captures
of the distributed Sable GLB, with crop/labels/encoding only. Independent decoding
found 665/903/1899 moving model pixels respectively, excluding the labels. Public
media total 628967 bytes. Desktop/narrow Help and Escape/focus were reviewed.

The isolated sequential gate passed `verify` (624 frontend units, 14 Rust
verification steps), `test:e2e -NoGenEye` (197), `test:journey -NoGenEye` (12)
and `test:visual-strict` (3), using `pwsh -NoProfile -File run.ps1 -Task`.
The ten private publish-helper safety tests also passed. The first verification
found the shortened README had lost its required overview/format labels; a short
replacement passed the focused 20 checks and the complete rerun. No gate was waived.
`output/playwright/guidance-publish-receipt.json` owns the exact staged candidate,
commands, source/media hashes, publication and resource disposition. Only this
History evidence is finalized after the gate, with separate document validation.
Production Rust/WASM, Sable, ZIP/export implementation and Original
references remain unchanged. Private assets/recovery and prior proof stay local.
No release, installer or version change belongs to this batch.

## 2026-10-16 — Rust retarget production integration accepted locally

On local main `4475c9ea3e1fa1b32eb08f8a78a1552efd98dfb4`, desktop baking now
uses native shared Rust and web baking uses its lazy WASM inside the existing
worker. TypeScript remains the CLI/parity reference; no synchronous fallback,
controls, public formats, versions, installer replacement or publication change.
Typed reconstruction validates capabilities, complete atomic clips, bindings,
finite keys/buffers and reports. Job/revision progress, native window ownership,
120-second limits, cancellation, stale/replaced/disposed work and private
preview/Apply/history retain their owners.

Pinned Binaryen 132.0.0 optimization after wasm-bindgen 0.2.126 reduces the complete
production module to 903831 bytes, SHA-256
`9419b3d34c2a043137836ee26b6eed76a21bc6cbc6fa99b63ae5b9c0f4cc0020`, inside
the unchanged 1 MiB lazy-asset guard. Generated externref declarations narrow any
to unknown; the strict typing guard stays enabled. Crate archives/checksums bind
new WASM notices. Reproduced browser errors now identify missing endpoint clips
and pose-range bones/frames. A failing adapter regression also proved valid
constructor/prototype/__proto__ bone-name keys were refused; owned JSON cloning
now preserves them without prototype mutation.

All six commands exited 0 sequentially on the same 495 implementation inputs,
SHA-256 `ef240a202db11a26695ebcb25b5cc0e8025105041a92f2bda3f2fb4bf572c6d5`:
`pwsh -NoProfile -File run.ps1 -Task verify` (624 frontend units, 30 core Rust
units, all 14 Rust steps); `test:e2e -NoGenEye` (197); `test:journey -NoGenEye`
(12); `test:visual-strict` (3); `retarget:runtime-proof`; `desktop-smoke` (release
build, 14 native tests, 18 IPC checks). Each task uses that same launcher prefix.
Browser lanes have no retries, skips or unexpected/global errors. Runtime proof
compares native Rust, actual Chromium WASM and TypeScript at the unchanged 1e-6
relative/absolute tolerance: 17 mapping, 14 sampler/20 refusal, 29 core/40 refusal
and 33 advanced/30 refusal cases. The production advanced entry additionally
covers all 29 core positives and atomic progress-callback failure; the actual
production worker independently checks all 62 positive core/advanced cases.

`output/retarget-runtime-proof/advanced-motion-receipt.json`'s
`productionIntegration` retains commands, runtimes, source/changed hashes,
required media and resolved/superseded attempts. Later edits only close docs.
Six-size/DPR/coarse-pointer/keyboard checks and strict visuals preserve the quiet
UI and Original baseline. Existing Sable/ZIP/export fixes, showcase, private GLB,
Tripo drafts, borrowed references, recovery and older required media are preserved.
Native Rust execution, browser WASM, mocked IPC and installed Windows observations
remain distinct; no new installed-app acceptance or general animal compatibility
is claimed. TODO leaves animal-chain assistance next.

Owned processes/ports release. Automatic approval review rejected scoped cleanup
of the 108557891-byte optimizer trial cache and duplicate scratch WASM; the receipt
also names one interrupted helper-test scratch directory. These ignored/disposable
paths remain for owner cleanup; no alternative deletion bypass is attempted.
Previously protected evidence/scratch is retained. Paired closeout authorizes this
batch alone for main through the staged guarded helper; its isolated-candidate
gate, exact tree, commit and remote confirmation belong in the same receipt.
This source entry records pre-publication acceptance, not a release or installer.

## 2026-10-15 — Published advanced-motion recheck and integration handoff

Clean main and live origin match `8c231cbf91e1d4d037abd98f188d72ebe509f60c`, tree `43c80da8e701f1b380f52847b9e0272908460002`. All 29 publication working hashes, 14 retained journey media, runtime receipt and protected identities match. Prior native/actual-WASM parity and the five isolated gates retain their original source. The published bootstrap failure is identified: import integrity ran before ignored bindings were generated, although later npm checks created them.

Local cleanup generates WASM before launcher import checks and fails immediately if generation fails. A launcher contract regression guards order and failure handling. A separate worker regression demonstrates that NaN progress reached callbacks and accepted a later success; safe integral/range checks now reject nonfinite/fractional/invalid counts before callbacks and release workers. Valid progress still completes. Seven focused client tests, test typecheck, focused ESLint and 20 project-integrity tests pass. Fresh `pwsh -NoProfile -File run.ps1 -Task verify` exits 0 (617 frontend units, 28 retarget-core tests and all 14 Rust verification steps); the focused `retarget-transfer.spec.ts` and `native.spec.ts` browser command exits 0 with 32 passed, no retries/skips/global errors. Both commands retain unchanged source over 1322 canonical inputs at SHA-256 `8b77a7bd836fd3fb6157839ad8241459514145fa29321885461c3d28e61c7257`. The existing advanced receipt's `publishedReview` record owns exact commands, final documentation hashes and cleanup. Only completion prose follows fresh proof. Prior full journey/strict/native-WASM proof stays attached to publication; these suites were not rerun. Solver and styling inputs remain unchanged. Mocked native IPC remains separate from actual Rust and installed Windows evidence.

TODO now reflects publication and orders one production-integration outcome: delivery within the existing size guard, typed native/worker routing and ownership, then lifecycle/project/export acceptance. A focused Summary Bank route includes those owners; concise route notes preserve existing budgets. No Rust solver, UI, public format, version, installer, Sable/ZIP/export, recovery or private asset changed. The prior unlinked 44 MB snapshot remains retained after automatic cleanup rejection; no deletion is retried. This review/cleanup is local and does not authorize another commit or push.

The subsequent paired closeout/publication saves these nine reviewed cleanup
paths after verification of the exact staged source in a disposable public copy.
Its nested `publishedReview.publication` receipt records commands, base/tree,
guarded-helper outcome, confirmed remote main commit and owned cleanup. This
preserves verified progress; production Rust baking remains the next outcome.

## 2026-10-15 — Advanced motion review and bounded cleanup

Rechecked main `354542e` plus the unpublished 29-file advanced candidate. Every recorded final working hash, 14 media, protected asset/baseline identity and the prior native/WASM receipt matched. Reviewed portable ownership, advanced/natural/endpoint math, allocation/cancellation paths, comparator/build guards and the production worker/Tauri consumers. The earlier five-gate proof remains attached to its original candidate.

A new native reproduction accepted a 287602-byte profile with 512 repeated 16-point patches over 31 frames: 253952 cached contact-point samples, while the bone-sample guard counted only 372. Capture now applies a separate aggregate 200000-point limit before allocating offset/patch arrays. Exact-limit, cumulative patch, articulated-point and saturating-overflow units pass; the generated portable refusal checks native Rust and actual browser WASM without changing TypeScript behavior. The existing positive patch case remains in parity coverage.

Fresh focused proof: 28 Rust units, the advanced frontend corpus unit, test typecheck and focused ESLint pass. Sequential `pwsh -NoProfile -File run.ps1 -Task verify` and `pwsh -NoProfile -File run.ps1 -Task retarget:runtime-proof` exit 0 with unchanged source after each command: 615 frontend units, 28 retarget-core tests, all 14 Rust verification steps; 17 preflight, 14 sampler/20 refusals, 29 core/40 refusals and 33 advanced/30 refusals. The exact failing input now returns `ADVANCED_INPUT_INVALID` at `naturalMotion.anchor.limit` with no clips. Native/actual-WASM structures match exactly at 1e-6 numeric tolerance.

This fresh candidate binds 1322 canonical inputs at SHA-256 `b084ccaf01ec4af2ff5ea530a49367d5b29c228fff77afdc763b509aa4c06d77`. `output/retarget-runtime-proof/advanced-motion-receipt.json` under `review` retains fresh commands, source/final documentation hashes, protection checks and owned cleanup. The separate compact `advanced-review-runtime.json` has SHA-256 `af86b5898c7692d637855ddce55d91bbabd4c184a2cd35f818d72495fd723ea2`. Earlier gate/runtime/media proof remains intact. Browser/journey/strict suites were not rerun for this experimental-only guard; prior proof remains source-bound, and the production WASM hash remains unchanged at 785005 bytes. Only completion documentation follows fresh verification.

TODO orders production delivery before adapters/cancellation and final continuity/cutover: the reviewed full advanced WASM is 1372288 bytes, above the unchanged 1 MiB production guard. Production remains TypeScript. No UI, public format, Sable/ZIP/export, version, installation, recovery data or private asset changed; no commit/push belongs to this pass.

The subsequent authorized closeout/publication uses an isolated copy of the exact
staged public source and the full sequential advanced-motion gate. The existing
advanced receipt's `publication` record binds base/tree, final command results,
required media, private-asset protection, guarded-helper outcome and confirmed
remote main commit. Maintainer-only helper checks run in the original checkout;
the public copy explicitly skips those unavailable private checks. Production
integration and installer/release changes remain outside this saved batch.

## 2026-10-15 — Experimental advanced Rust motion — complete locally

Work starts on main at `354542e65d0f27f7969a9806c23dc54eb1c715ac`, retaining all seven review-cleanup files. The separate native/WASM advanced entry implements the nine advanced options/eight reports, including local pass ordering, calibrated head constraints, natural/contact/pelvis/swing solving and endpoint identity rebaking. Production remains TypeScript; UI, public formats, versions, installer and publication are unchanged.

Focused proof covers 33 positive advanced cases and 29 refusals against retained TypeScript, including active knee articulation in both calibrated-bend branches, independent planted soles, segment lengths, torso motion and endpoint positions. Initial parity exposed near-zero head diagnostic sensitivity; matching Three's quaternion operation order and interpolation weights repaired it without changing tolerance. A negative endpoint fixture initially sampled its valid first key; its invalid key is now placed at the actual endpoint. Core and shared refusals keep their own codes. Endpoint aliases now retain direct hierarchical paths while refusing object bindings. A transformed-parent/yaw case exposed near-zero diagnostic drift from JSON float parsing; the already-pinned serde_json now enables float_roundtrip, with a bit-exact rest-rotation regression and matrix-based endpoint conversion. The changed candidate invalidated the subsequent gate after its passing browser command; the final gate restarted on the repaired source.

The first broad verification rejected a 1371069-byte production WASM module against the existing 1 MiB limit. Release optimization alone was insufficient. Native APIs remain available; explicit WASM feature gating keeps advanced code in the separately generated experimental module used by runtime proof. The final production module measures 785005 bytes (SHA-256 `8db1d7d9efd9b270a79f1670713757424d66de86fb37a869b63fa6a5a5e52cc0`); the chunk guard rejects accidental advanced exports and oversized assets. No size limit is raised.

Final sequential acceptance passed on 1322 canonical inputs at SHA-256 `f7d0910be65f49d77bdf6401b1a8f35cc413ce3caa1eef99d91ac020bd43e6fb`, based on `354542e`. PowerShell 7.6.6 / Node v26.5.0 ran these public commands with exit 0 and unchanged source after every command:

- `run.ps1 -Task verify`: 615 frontend units, 27 retarget-core tests and all 14 Rust verification steps.
- `run.ps1 -Task test:e2e -NoGenEye`: 196 passed.
- `run.ps1 -Task test:journey -NoGenEye`: 12 passed.
- `run.ps1 -Task test:visual-strict`: 3 passed; no baseline updates.
- `run.ps1 -Task retarget:runtime-proof`: 17 preflight, 14 sampler/20 refusals, 29 core/40 refusals, 33 advanced/29 refusals. Exact structure and 1e-6 numeric parity across retained TypeScript, native Rust and actual browser WASM. Both WASM variants, static MIME routes, native cancellation/immutability and browser worker termination/replacement pass.

`output/retarget-runtime-proof/advanced-motion-receipt.json` retains earlier attempts and final source/command/resource records; `advanced-runtime.json` has SHA-256 `72d506a4015d86636f51ba87cf7efb33edcb7c2dc0b16afa2e47221d705305cb`. Required 14 hand-wave media are retained under the same owner. Only completion documentation follows the frozen gate, with final hashes recorded separately. Disposable gate/check helpers are removed after completion; owned gate processes have exited. Sable/ZIP/export, Original references, showcase and private assets remain unchanged. No recovery data, installation, UI, public format, version or publication changed; production integration remains next.

## 2026-10-15 — Published core baking recheck and advanced handoff

Clean main and live origin match `354542e65d0f27f7969a9806c23dc54eb1c715ac`, tree `afc42aec73e9d0dc875e3198b0394e3c1fb65c28`. Recheck matches 21 published blobs/working hashes, 14 media and the native/WASM receipt. Earlier gate evidence retains its original source; no runtime defect was reproduced. Production remains the TypeScript worker, with advanced Rust options explicitly refused.

Cleanup replaces a misleading fixture-clone ownership test with actual bake-adapter capture and bidirectional mutation checks for maps, decisions/roles, diagnostics and frame arrays. An isolated shallow-alias mutant fails the new assertion as required; both scratch files are removed. Known translation/quaternion anchors replace a superficial changed-object assertion. TODO orders advanced contracts/local passes, natural/contact/joint ownership, then endpoint rebaking/combinations, retaining current restrictions and separate production integration.

Fresh local proof: 52 focused frontend tests, 23 Rust tests, test typecheck, focused ESLint, context validation and 29 context/project tests pass. The focused runner initially used the absent frontend-local executable; it succeeds through the existing hoisted pinned runtime. An initial context budget check rejected verbose TODO text; the handoff was shortened without increasing the cap. Exact commands, source hashes and results extend `output/retarget-runtime-proof/core-bake-receipt.json` under `review`. Full browser/journey/visual/native-WASM gates are reused only for unchanged implementation; they were not rerun for these tests/docs. Sable/ZIP/export, Original and private asset identities remain unchanged. No owned processes remain; no commit/push belongs to this local pass.

## 2026-10-15 — Experimental Rust core baking

Implemented locally on main from `b2fc740f8938aa757dec43304c0427595211e2ce`, preserving the four existing review-document edits. The final gate binds 1313 canonical inputs at SHA-256 `70f3cf994dbd62fb09075356c3d7adda02e0657a28c3db16d9a22d2dc0738935`. Only completion documentation changes follow that gate; the compact receipt binds their final hashes separately.

The separate native/WASM `bake_json_v1` / borrowed `bake_v1` API emits actual target tracks and typed core reports. The copied envelope retains ordered decisions/roles, validation diagnostics and frame corrections. All 19 core options and 26 reports match retained TypeScript/reference anchors across helper/reference frames, directions, root travel/extraction, preserved rotations, float32/STEP/cubic timing and scale. Advanced/unknown options and mixed batches fail atomically. Native cancellation and actual WASM worker termination/replacement pass. Nonuniform helper decomposition and exact scale bindings retain Three.js behavior. Production stays in its TypeScript worker; no new UI, formats, version, installer or publication.

On PowerShell 7.6.6 / Node v26.5.0, these public commands ran sequentially against unchanged implementation inputs:

- `pwsh -NoProfile -File run.ps1 -Task verify`: exit 0; 614 frontend tests, 23 retarget-core tests and all 14 Rust verification steps, plus repository guards.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: exit 0; 196 passed.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: exit 0; 12 passed.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: final exit 0; 3 passed with unchanged references. One earlier run failed its browser-error guard on LineBasicMaterial shader/context loss. An isolated `npm --prefix source/frontend run test:visual-strict -- --workers=1` passed all three assertions but emitted a Node/libuv teardown assertion; it is diagnostic only. The fresh default run passed without either error. No assertion or baseline was weakened; the transient failure's cause is unproven.
- `pwsh -NoProfile -File run.ps1 -Task retarget:runtime-proof`: exit 0; 17 preflight, 14 sampler / 20 refusals, 29 actual core bakes / 40 refusals. Native Rust and real Chromium WASM match TypeScript with exact structures/order and 1e-6 relative/absolute numeric tolerance. This is separate from mocked IPC and installed-Windows evidence.

`output/retarget-runtime-proof/core-bake-receipt.json` consolidates candidate identity, commands, the superseded earlier attempt, failure evidence and cleanup. Required current journey media and protected publication evidence remain with their owners; test-owned current journey paths are regenerated by the public command. Nine disposable scratch files (1,526,409 bytes) were released; shared caches, recovery, private GLBs, Tripo drafts and borrowed references remain untouched. The private repaired GLB, public overview and Original baseline retain their prior hashes; no private/generated files are tracked. New source/proof routes validate with 57 groups and no warnings; measured route growth adjusts context-bank/quality caps to 112/132 KiB. TODO closes core baking locally and selects advanced motion. No commit or push.

The subsequent authorized publication verifies an isolated copy of the exact index through the same sequential gate. The existing core-bake receipt's `publication` record binds the reviewed base/tree, fresh results, confirmed remote main commit and owned snapshot cleanup. Private-helper checks run separately in the maintainer checkout; the public snapshot records their explicit skips.

<!-- AI-created: 2026-10-15 | agent=Codex/root | task=retarget-core-bake -->

## 2026-10-15 — Published backup showcase recheck and core-bake handoff

Reviewed clean main and live origin at `b2fc740f8938aa757dec43304c0427595211e2ce`, tree `3d36f71c6b3025e1a911a369465fef0ad86ab0c4`. All three publication blobs/working hashes, the private backup and named derivative, and the reviewed overview match. Independent reparse confirms only 38 names differ, with identical remaining JSON/binary data, six decoded JPEGs and twelve clips. Mapping fixture/alias hashes match. README retains the separate public Signal Robot quickstart; private/generated assets remain ignored and untracked.

Application source, Sable/ZIP/export guards and Original's reference remain unchanged from the previously verified sampler publication. That full gate and native/actual-WASM evidence are reused only at their original identity. Fresh PowerShell 7.6.6 / Node v26.5.0 checks passed: `node --import tsx --test --test-reporter=spec src/workers/retargetPortable.test.ts src/workers/retargetInventory.test.ts src/utils/boneAliases.test.ts` from `source/frontend` (8/8); `node --test --test-reporter=spec scripts/context-bank.test.mjs scripts/project-integrity.test.mjs` (29/29). Direct context/project validation and whitespace checks pass for the final documentation candidate.

Cleanup reconciles stale publication/asset statuses and retires duplicated historical Sable review details to their existing History/receipt owners. TODO selects experimental core baking for all 19 core options and 26 core report fields. Inspection identifies the first dependency: the sample envelope copies only the bone map, whereas baking consumes mapping decisions/roles, diagnostics and frame corrections. The handoff requires that metadata, a distinct typed bake result, independent known-value/native/WASM parity and actual baked output before acceptance. Advanced motion and production integration stay later; current production remains TypeScript. No baking, UI, format, version or installer changes belong to this review.

`output/playwright/dummy-showcase/receipt.json` under `backupRename.review` retains this local candidate, fresh checks and resource disposition. No new captures, compilers or persistent processes were launched. Referenced media, recovery, the private GLBs, Tripo drafts and borrowed references are preserved. No commit or push is requested by this review.

<!-- AI-created: 2026-10-15 | agent=Codex/root | task=review-cleanup -->

## 2026-10-15 — Backup dummy names and preserved textures

Selected the user-owned GuyGame backup as the new private showcase source. Its complete 38-node parent/role layout matches the existing SMF fixture. A names-only derivative applies the 24 established deform aliases from `boneAliases.ts` and descriptive names for all 14 helper markers. Independent reparse compares every other JSON field and the full binary payload exactly: original JPEG textures, UVs, geometry, skin, inverse binds, transforms, hierarchy and all twelve animation clips remain unchanged. No rig is replaced, no clips are retargeted, and the backup file is untouched. ASSET_PROVENANCE binds source and derivative identities.

An ordinary browser Open loads 38 bones and twelve correctly named clips without warnings/errors. One lightweight capture against the existing build shows Walk at 0.27 seconds with upright face/scalp and original clothing textures; Tools and helpers are hidden. The README overview is replaced with that actual capture. This establishes the pictured source and clip inventory, not exhaustive playback or export acceptance. `output/playwright/dummy-showcase/receipt.json`, under `backupRename`, owns the mapping, byte-preservation evidence, capture and local checks. The owned tab and identity-checked preview process exit, releasing port 53174. All GLBs, earlier variants, Tripo drafts and borrowed references remain ignored/private. No app code, fixture, strict baseline, installer or version changes. Subsequent authorized publication verifies the exact three-file staged candidate in an isolated public-source copy; `backupRename.publication` binds checks, base/tree, confirmed remote commit and owned scratch cleanup. The unchanged runtime retains its prior gate evidence.

<!-- AI-created: 2026-10-15 | agent=Codex/root | task=backup-dummy -->

## 2026-10-15 — Test dummy showcase

After sampler publication `7297e0e`, replaced the README overview with an actual Modern capture of the user-selected local named-bone dummy. The caption distinguishes the shown reference from the Signal Robot download still included with 0.2.1. The selected file has 25 named bones, ten clips and six embedded textures; two clip names are still generic. Asset identity and the private retention boundary are recorded in ASSET_PROVENANCE.

Ordinary Open, Animate/Tools clip selection, keyboard scrubbing, Play/Pause and helper visibility controls were exercised against the existing local production build. Walk playback time advanced; the canvas contains visible model pixels with grid, axes and rig hidden. No browser warnings/errors or document overflow were observed at 1280x720. Two rapid saved captures shared canvas pixels and are not used as motion proof. Existing regression footage remains `output/playwright/hand-wave-journey/hand-wave-journey.webm`, covering the separate SMF fixture's wave and torso/sleeve weight repair; its current run passed in the sampler candidate's 12-journey gate. The new screenshot does not establish GLB weight-repair parity with that fixture.

The user spotted an upside-down face before publication. A private derivative flips only the Face primitive's 27 V coordinates and updates their accessor bounds. Independent comparison preserves every other binary byte, all other JSON fields, rig, influences, clips and embedded images; ordinary browser review confirms eyebrows above the eyes. The original GLB is untouched. A new actual viewport capture replaces the rejected overview, with no browser warnings/errors.

`output/playwright/dummy-showcase/receipt.json` retains the screenshot/source identities, observed checks and resource disposition. No production code, fixture, strict baseline, installer, release download or application version changed. No new build or inference was launched for the capture. The subsequent authorized publication checks an isolated copy of the four-file staged candidate; its `publication` record binds checks, destination, confirmed commit and owned scratch cleanup. Source and corrected GLBs, Tripo drafts and borrowed references remain private.

<!-- AI-created: 2026-10-15 | agent=Codex/root | task=dummy-showcase -->

## 2026-10-15 — Portable retarget contract and Rust sampler

Completed the selected local contract/sampler slice on main `2343b08dafc39e67d3dfdc824cec7d10215ce9e1`, preserving the five initial documentation edits and all Sable/ZIP/export source fixes. Rust exposes a bounded versioned JSON/native request and a partial `sample-trs-v1` response; bake mode and every bake option refuse explicitly. The copied frontend adapter includes helper/rest hierarchy, explicit bindings, source/target references and endpoint clips. No production worker/client, UI, profile/project/export format, app/crate version or installer changed.

The shared sampler implements STEP, linear/SLERP, natural smooth vectors and glTF cubic TRS with float32 key/value behavior, endpoint holds and helper matrix composition. Six native sampler tests add cooperative cancellation during validation/sampling, no partial output, immutability, JSON/output bounds and numeric-error refusal. The exhaustive typed/AST inventory covers 28 options and 34 report fields, their defaults/adapters/refusals and existing guard files. A final inspection corrected the report's empty-object local-reference default and added an actual-solver regression. Three.js interpolation attribution and its exact MIT notice accompany the Rust port.

Independent anchors supplement native/WASM parity: Hermite position 0.59375, smooth position 1.25, helper world transforms and decoded glTF position/scale 1.25/1.3125. Actual Chromium WASM matches Three and native Rust across 14 positive cases, including constant/antipodal/small rotations, float32 STEP boundaries, irregular smooth keys and references. Twenty malformed/unsupported/bounded requests have exact error structures. An actual WASM worker is terminated after its sampling start signal; a fresh worker then succeeds. The original 17 mapping/preflight cases remain separate and passing.

Final PowerShell/Node commands ran sequentially on 396 unchanged implementation/runner inputs, SHA-256 `42b0783cff09b75e58dd0004bc92c0a0371a26dab9ea68db84b567e05f2b946e`:

- `pwsh -NoProfile -File run.ps1 -Task verify`: exit 0; 611 frontend units, 14 Rust verification checks (19 retarget-core tests), lint/type/build/project/context gates.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: exit 0; 196 passed.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: exit 0; 12 passed sequentially, including Sable/project/queued-export continuity.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: exit 0; 3 passed with no baseline updates.
- `pwsh -NoProfile -File run.ps1 -Task retarget:runtime-proof`: exit 0; 17 preflight / 14 sampler / 20 refusal cases, exact structures and `1e-6` relative/absolute numbers, plus actual worker cancellation/replacement.

Focused checks passed 11 tests before the added default regression; that two-test inventory lane also passed. Context/project validators and their 29 tests pass. Early receipt entries distinguish a producer path/console-encoding error, repaired Unicode transcoding, tight route-budget checks and the superseded inventory candidate from final acceptance. No acceptance threshold or context budget was raised. Retained proof is consolidated in `output/retarget-runtime-proof/sampler-pass-receipt.json`; the public runtime command keeps its own compact `receipt.json`. Earlier Sable publication/media keep their original identities. TODO selects experimental core baking, then advanced motion and complete production parity; raw drafts/borrowed references remain private. No commit or push belongs to this local pass. The subsequent explicitly authorized publication includes the preceding review/docs cleanup, repairs four remaining TODO dash transcodes, and verifies the exact staged tree in an isolated public-source snapshot. `output/retarget-runtime-proof/publish/receipt.json` owns that candidate, its final commands, confirmed remote commit and owned cleanup; private helper checks remain separate from public-snapshot skips.

<!-- AI-created: 2026-10-15 | agent=Codex/root | task=retarget-sampler -->

## 2026-10-15 — Published Sable recheck and migration handoff

Reviewed clean main and live origin at `2343b08dafc39e67d3dfdc824cec7d10215ce9e1`, tree `6bd8e0a35e83975f3798a4dea108bde8e3d38e91`. All 34 published blob IDs and working hashes, 14 required journey media and 32 reviewed captures match `output/original-assets-20261015/publish/receipt.json`. Original's reference is unchanged; no private/generated paths are tracked. That exact public candidate passed the isolated sequential gate: 605 frontend units / 14 Rust checks / 196 browser / 12 journeys / 3 strict, with nine public-snapshot private-only skips and ten separately passing maintainer-helper tests. These are reused publication results, not newly run full gates.

Fresh `node --import tsx --test src/utils/blackCatAsset.test.ts src/test/browserTestEndpoint.test.ts src/hooks/exportSnapshot.test.ts src/utils/materialPreview.test.ts` from `source/frontend` passed 30 tests, including terminal rotation/scale/interior-key negative controls and all 424 key/midpoint floor samples. Source inspection confirms private worker baking remains TypeScript; native Rust and actual browser WASM currently prove mapping/preflight only. The publication's portable Blender rebuild and registered views still bind to unchanged asset bytes.

`node scripts/verify-context-bank.mjs`, `node scripts/verify-project-integrity.mjs`, `node --test scripts/context-bank.test.mjs scripts/project-integrity.test.mjs` and `git diff --check` pass after documentation cleanup (29 validator tests; 55 groups within existing limits). Runtime: PowerShell 7.6.6 / Node v26.5.0. The full frontend gate is reused only for unchanged runtime/assets from the published tree.

Cleanup reconciles stale publication/rights status and retires completed Sable/export TODO entries to this history. The next bounded migration slice is a versioned portable bake contract and independently checked Rust sampler, then core baking, advanced motion and production cutover after complete parity. No runtime, asset, UI, baseline, version, installer or public format changed. Existing context routes remain accurate. `output/original-assets-20261015/review-receipt.json` owns fresh command results, final documentation hashes and retained-proof references. No processes were launched that require continued ownership, no protected data or media was removed, and no commit/push was requested by this review.

<!-- AI-edited: 2026-10-15T16:07:12-04:00 | agent=Codex/root | task=review-cleanup | change=recorded published Sable recheck and bounded Rust migration handoff -->

## 2026-10-15 — Sable animation guards and final polish

Completed the accepted local polish pass on main `0c7ab1d7aaea8b843f29b632ec74e7e4a125d54f`, preserving the existing 28-file working state and all five owner queue/snapshot/material source/test hashes. Read-only recheck matched the preceding 474-input gate, 28 working-file hashes and 14 required media. Its proof remains attached to its original source; the receipt's `polish` section owns this pass.

An in-memory terminal-tail rotation produced a 2.18 mm surface seam while joint origins still matched. Full normalized rotation, scale and independently skinned loop assertions now reject terminal rotation/scale and interior-key mutations. Dense sampling reproduced Run's 0.134 mm floor penetration; a Run-only 0.3 mm paw reserve repairs it without changing root/stride/timing. All 424 baked-key/midpoint samples retain the 0.1 mm floor tolerance; Run's minimum is +0.166 mm. Recovery/project/queued-GLB continuity now compares those times, raw positions and the specular material as well as existing UVs, texture pixels, influences and hierarchy.

Subdued Blender studio lights and asset-local roughness/specular settings preserve the charcoal coat and amber eyes. Reviewed evidence includes 20 registered orthographic rest/gait/Sit views, five beauty views, and ordinary desktop/narrow browser captures. A fresh alternate-output rebuild passes independent structural/decoded-texture/raw-skin/dense-motion comparisons; its GLB is also byte-identical to the polished asset. Blender files need not match bytes. Native audit confirms 24 joints, four retained actions, neutral opening, normalized weights, packed 1K PNG and no external dependencies. The guide leads with a safe separate output folder and distinguishes current source exports from the older installer.

Review also found the example profile selected Sit and replaced authored clips while dropping scale/non-root translations. It now creates non-destructive `Sable_Transfer_*` loop clips, excludes Sit and states its mapping-example limits. Lossless preservation uses all-clip GLB export. User-confirmed ownership of `guy.glb` is recorded; no exact matching file was found in the checkout, so its bytes remain unbound.

The first final verify rejected combined TODO field labels despite passing frontend/Rust checks; required fields were restored. A focused profile check rejected an empty optional replacement list; omitting it uses the existing non-replacing contract. A prematurely started gate was stopped by matching owned PID/birth/executable and is not acceptance evidence. The corrected final gate passed sequentially on 474 unchanged implementation inputs, raw aggregate SHA-256 `f4881108bc610ee9b89efad52cce1b8e443bcc751e1db5a64c1b1d5d0808fe6f`:

- `pwsh -NoProfile -File run.ps1 -Task verify`: exit 0; 602 frontend units, 14 Rust verification checks, lint/type/build/project/context gates.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: exit 0; 196 passed, no retries/skips/unexpected errors.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: exit 0; 12 sequential journeys passed.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: exit 0; 3 passed without baseline updates. Original remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.

Runtime: PowerShell 7.6.6, Node v26.5.0, Blender 5.2.1 LTS. Sable GLB: 1,805,456 bytes, SHA-256 `d3d5ad87506fe90c7eaf22e3a767924c4c7d6239cff51648361d88f2ad2d1f49`. Editable Blender source: SHA-256 `3e04572681b39020c55990561e5097a6bcdc5f15e2456b49d4a95c4bdfc43cdb`.

`output/original-assets-20261015/receipt.json` retains compact source/command results, rebuild comparison, media references and owned resource cleanup. Prior media, recovery, borrowed references and private drafts remain protected. Disposable duplicate rebuild outputs are retired after comparison; no shared caches or user browser are removed. TODO selects complete Rust solver migration next. New-pose/game-contact and installed-Windows acceptance remain separate; no stage, commit, push, installer, release or version change.

Publication closeout includes the explicitly authorized export cleanup. Git normalizes text, so the hashed Sable recipe is pinned to LF and its manifest uses canonical SHA-256 `ddea3910a2f001e6e3d5bba34123ef9daec80dc4fb196df0a0ae3552938c7d44`; a regression requires both LF bytes and the exact attribute. A portable save disables automatic repacking, uses the raw image-path setter and retains canonical packed paths without relative remapping; this removes missing-sidecar warnings. Canonical Blender SHA-256 is `f95dd4464bb9c22dcc78e6149588e0130f390299a31f40e669e95ba8eb77ef77`. GLB geometry/texture/animation bytes are unchanged. Exact staged-tree materialization, isolated public-source gate results, the separate ten-test private-helper lane, confirmed remote commit and cleanup are retained in `output/original-assets-20261015/publish/receipt.json`. Private helpers are absent from the public snapshot; its nine private-only skips are distinct from maintainer proof. No installer/release replacement belongs to source publication.

An unrelated project started a wildcard listener on 5173 during isolated verification; it was left running. Browser readiness/navigation/preview now share explicit IPv4 loopback and validated `RUSTSMF_PLAYWRIGHT_PORT` (default 5173). Archive and hand-wave contexts inherit that endpoint. Three unit cases guard defaults, bounds and invalid/injected text; publication proof uses port 53173. A fresh snapshot also needs the documented ignored WASM generation before project-integrity checks; the initial missing-generated-module failure is retained separately from the corrected gate.

<!-- AI-edited: 2026-10-15T19:18:00Z | agent=Codex/root | task=sable-polish | change=recorded animation repairs, rebuild, presentation and final gate -->

## 2026-10-15 — Sable original asset and animation pack

Implemented the selected asset outcome on local main from `0c7ab1d7aaea8b843f29b632ec74e7e4a125d54f`, preserving the initial 14-file owner state. The five queue/snapshot/material code and test files remain byte-identical to intake. No application controls, backend behavior, versions, installer or release assets changed.

The procedural cat passed technical checks but was visually rejected; that candidate is superseded. An original image edit followed the borrowed fox's actual near-profile stance/framing while retaining feline anatomy. One new Tripo Smart Mesh P2.0 model used 100 existing credits and texture refinement used 20 (2555 to 2435); no purchase, subscription change, online rig or borrowed motion was used. Pro entitlement observed for this generation and the applicable paid-output terms are recorded in ASSET_PROVENANCE and the private receipt. CAT-TRIPO-001 remains uncleared; all raw drafts, images and borrowed media stay ignored/private.

The finished MIT pack in `examples/black-cat/` contains editable Blender 5.2.1 source, a self-contained GLB, original 24-joint rig/normalized weights, explicit same-rig profile and original Idle/Walk/Run/Sit keys. Local mouth/sole repairs and final triangulation checks leave a closed 4249-vertex/8498-triangle body, with two separate closed eye surfaces. The complete mesh has 4721 vertices/9434 triangles. The Blender source retains four actions, packed texture and no linked libraries; rebuilding reads that finished scene, not a private draft.

Review corrected lifted front paws/seated deformation and two shared diagonals exposed only after export triangulation. The 2K lossless atlas exceeded real browser recovery quota despite successful playback/export; a 1K atlas reduces the GLB to 1,805,332 bytes. The journey now requires actual recovery writes before and after continued editing, plus independently parsed project/queue/re-import geometry, UVs, decoded atlas pixels, raw influences and sampled motion. Test assumptions about PNG alignment and renamed parent groups were corrected without relaxing image or continuity checks. New orientation prose was shortened to retain the 84 KiB context cap.

Final sequential PowerShell 7.6.6 / Node v26.5.0 gate passed on 474 unchanged implementation inputs, raw aggregate SHA-256 `2923bc90f8fcfb612afbe2b2fb75902b687caf101fd61f326562f38198f14527`. The receipt records the path/hash algorithm and changed inputs. All commands exited 0:

- `pwsh -NoProfile -File run.ps1 -Task verify`: 601 frontend units, 14 Rust verification checks and repository/lint/type/build/context gates.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: 194 passed.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: 12 sequential journeys passed, including Sable recovery/continuity.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: 3 passed without baseline updates. Original SHA-256 remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.

Sable GLB SHA-256 is `ec062eca6db065d84c09c25fee314a6559aca48846ca887eb4cfbd00b0df8d9b`; Blender source SHA-256 is `26a7a6e5f24c76fb62df958376296466b6ea35836c838ae3c3e22b9ed06a4323`. Registered native rest/mid/held-Sit views and clip captures, floor/paw samples, editable-source audit and ordinary browser captures supplement the six asset units. The global `tripo-asset-workflow` skill now records the observed export, topology, transform, texture, persistence and visual-acceptance pitfalls; its validator passes.

`output/original-assets-20261015/receipt.json` owns compact command/source results, required-media references, private provenance and resource dispositions. Signal Robot remains the installed quickstart; native Windows application checks and game contact/new-pose suitability are not claimed. Viewport repeat differs from pack loop declarations, and editor-only settings/history are not project state. TODO selects complete Rust solver migration next. Work remains local/uncommitted; no stage, commit or push belongs to this batch.

<!-- AI-edited: 2026-10-15T18:36:42Z | agent=Codex/root | task=original-assets | change=recorded revised asset, observed defects and final source-bound gate -->

## 2026-10-15 — Published export queue review and cleanup

Reviewed clean local main `0c7ab1d7aaea8b843f29b632ec74e7e4a125d54f`, tree `21122820a14b64338bf0e1e2ca74291cf3aa87b8`, before editing. The published receipt binds its isolated source and gate; the index was empty. Coverage followed Summary Bank through queue/snapshot/preparation, source-material display, save/recovery, format readers, tests and asset provenance. DAE naming, sequential destinations, cancellation/retry, reader registration lifetime and ZIP directory fixes retain their guards.

Six new regressions reproduced before their repairs: three array/image allocation undercounts, a display update replacing source materials during overlapping readers, omitted instance matrices, and shared instance morph pixels. Snapshot accounting now follows actual clone sites and backing allocations while retaining private interleaved sharing. Captures also own geometry metadata and instance morph resources; disposal leaves canonical resources intact. The last source reader applies the newest display settings. The focused ownership set passed 35 units; a new ordinary file/queue/re-import check independently parses first-party instance translations. No controls, styles, project/profile formats or version changed.

The first full verification attempt passed all 595 frontend units and Rust checks but caught a `Source<unknown>` type mismatch in the new DataTexture path. Type-preserving structured copying fixed it; focused compilation passed. The complete final gate then ran sequentially on 454 unchanged implementation inputs, normalized SHA-256 `397038433008367a8d11beacabb208ad3f18774c134473d16ae7bc78c2b3eef0`, with PowerShell 7.6.6 and Node v26.5.0. All commands exited 0:

- `pwsh -NoProfile -File run.ps1 -Task verify`: 595 frontend units, 14 Rust verification checks and repository/lint/type/build/context gates.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: 193 passed, no retries, skips or unexpected errors.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: 11 passed sequentially.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: 3 passed without reference updates; Original bytes unchanged.

TODO now selects original asset intake/rights, Blender anatomy/material/topology repair, original rig/weights and Idle/Walk/Run/Sit, then editable-source/self-contained-GLB acceptance. Completed duplicate records route to HISTORY; retained v0.2 criteria remain. The context bank fits its unchanged limits at 82.8 KiB default across 53 groups. APP_STATE, QA, export/test contracts, review and provenance are current. Signal Robot remains the public sample; CAT-TRIPO-001 and borrowed references remain private and ineligible for distribution pending acceptance. Installed Windows queue checks remain separate from mocked IPC.

`output/export-queue-review-20261015/receipt.json` consolidates source, failures, commands, required-media references and owned cleanup. All 14 current journey media, 14 published queue media, 14 published ZIP media and eight prior UI captures were hash-verified. Owned runners and port 5173 released; scratch was removed, with compact results and required proof retained. Work stays local and uncommitted; no asset/recovery data, installer, release or publication changes.

<!-- AI-edited: 2026-10-15T11:53:54-04:00 | agent=Codex/root | task=review-cleanup | change=recorded export recheck source, repairs and final proof -->

## 2026-10-15 — Export presets and queues

Implemented the selected TODO outcome on local main from `da98cba4de00f17594fdbb3219382fb4d716cad8`, preserving the initial nine-file ZIP review state. Export > Tools > Export queue captures explicit GLB/FBX/DAE/SMF presets, filename and clip inclusion. Eight rows/128 MiB of owned inputs and the existing 256 MiB result limit bound the session. Sequential validation and destinations share the foreground save owner with latest trailing recovery. Pending/preparation cancellation suppresses writes; issued native saves settle honestly. Successful saves/download requests never repeat on retry. Modern keeps options and format diagnostics disclosed; Original's diagnostic layout and strict references remain intact.

First-party exports exposed missing DAE joint `sid` values; named joints, hierarchy, raw influences and sampled motion now pass independent structural/accessor checks through re-import. A late source audit reproduced two material-reader failures: a nested capture restored opacity/texture preview before an async reader finished. Readers are now counted per registration, including overlap and material replacement. The earlier verify/192-browser attempt was superseded; the complete corrected gate below binds the final implementation. The focused set passes 32 units and 13 ordinary browser/mock-IPC cases. Decoded PNG pixels establish texture preservation without depending on encoder byte identity. SMF's generated names, byte weights and existing format limits remain explicit.

Final source: 454 implementation inputs, normalized aggregate SHA-256 `7ced1c3ab093de06a9feee2952575a40bab0e7c669464a1f2c3c528fb90ab3e1`; algorithm and exact working-input evidence are in `output/export-queue-20261015/receipt.json`. Sequential PowerShell 7 / Node v26.5.0 commands all exited 0:

- `pwsh -NoProfile -File run.ps1 -Task verify`: 588 frontend units, 14 Rust verification checks, lint/type/build/project/context gates.
- `pwsh -NoProfile -File run.ps1 -Task test:e2e -NoGenEye`: 192 browser cases, no retries or unexpected errors.
- `pwsh -NoProfile -File run.ps1 -Task test:journey -NoGenEye`: 11 sequential journeys, with required hand-wave media retained.
- `pwsh -NoProfile -File run.ps1 -Task test:visual-strict`: 3 strict cases, no baseline updates. Original SHA-256 remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.

Eight reviewed captures cover the established six sizes, DPR 1/1.25/2, 44px coarse controls, overflow, keyboard/Escape and focus return. The compact receipt retains command counts, source, required media, prior-evidence aliases and owned cleanup; scratch is released. A retention-script error accepted the mutable runner folder as its own preserved alias: three PNGs and one WebM from an older unpublished ZIP run were overwritten. Their hashes/results remain in the receipt; its other ten media have exact retained copies. All 14 published ZIP media and all current queue media are intact. The alias filter is corrected. ZIP source/test/contract bytes match the initial baseline. Closeout selects the same 37-file batch, including the ZIP fixes, for guarded main publication. The staged-only helper uses an explicit allowlist and reviewed base/tree, with an isolated staged-candidate gate. `output/export-queue-20261015/publish/receipt.json` owns those command results and the confirmed remote commit. Native queue evidence is mocked IPC; installed Windows dialogs, packaging and a queue installer remain separate. Version/release and private Tripo/borrowed assets are unchanged.

## 2026-10-15 — Published ZIP review, recheck and directory cleanup

Reviewed clean main `da98cba4de00f17594fdbb3219382fb4d716cad8`, tree `0bb91d6c031064fcdab52505bd63c93704948d2b`, before editing. Read-only project/context validators passed. Source and bound publication proof keep the earlier focus, queued native-read timeout, buffer ownership and private-asset findings closed. Coverage includes ZIP record/path/CRC bounds, worker lifecycle, browser/native selection, replacement/recovery, resource loaders, dialog focus and the existing single-flight export/save boundary. RustSMF owns this work; donor repositories and private media remain untouched.

An independently written/read fflate archive with an empty `model/` marker was rejected because DOS attributes were omitted. Optional attributes now work, while contradictory directory/file metadata, special files, nonempty directories and all existing archive bounds remain refused. A separate progress probe reported `1 / 2` for one file and one directory; progress now counts only ordinary files. New units exercise omitted/Unix attributes and mixed records, and the existing real-worker browser sidecar fixture now includes an explicit attribute-free directory. Before repair, the 12 parser tests passed nine and failed three new/updated expectations; afterward all 28 neighboring parser/client/format/resource checks passed.

On Windows, PowerShell 7.6.6 and Node 26.5.0, `npx playwright test tests/archive-intake.spec.ts --workers=1 --output=../../output/zip-review-20261015/browser` passed all 16 without retries. `pwsh -NoProfile -File run.ps1 -Task verify` passed 564 frontend units across 102 files, repository guards and all 14 Rust verification steps. All 447 recorded implementation inputs remained unchanged across those checks, SHA-256 `9d62f9b88695713f3cfad91a0e476e9757d595b62f2005219300b4939dc1bec1`; the receipt declares text normalization. Final doc/context and whitespace checks pass. Full browser/journey/strict results remain specific to the prior published candidate; no new installed-Windows acceptance is inferred from mocked native IPC.

Updated current-state, ZIP contract, review, focused context notes and TODO. The completed ZIP record moves here; the first executable outcome is export presets/queues with captured authoring/format state, bounded sequential work, explicit formats, truthful cancellation/write results, safe destinations and retry that preserves successful items. Its implementation remains pending. Orientation stays within the existing 84 KiB budget. `output/zip-review-20261015/receipt.json` consolidates source, commands, failures and owned cleanup. Existing captures and required media retain their owners; no redundant passing captures were generated. Task runners/port and scratch are released. The index remains empty and this nine-file cleanup stays local and uncommitted; no publication, version, installer, asset or recovery-data changes.

## 2026-10-15 — ZIP bundle intake

Selected the first open donor followup from clean local main `040feb32aa75826acfa4a17e3d0243a75b3915e2`. Open/drop now accept one bounded ZIP, expand it in a lazy worker and require an explicit choice when several supported models are present. Existing model/resource loading, unsaved replacement, history and project/export contracts retain their owners. The temporary picker uses flat theme tokens, keyboard focus wrapping, Escape and focus return; no permanent toolbar controls were added. Stored/deflated UTF-8 entries support relative sidecars. Record/path/CRC/actual-size guards reject unsafe or unsupported archives; ZIP_INTAKE.md owns exact limits.

Focused checks passed 27 parser/client/format/resource units and all 16 ZIP browser cases. Browser proof covers all six extensions, generated sidecars, independent geometry/raw skin/sample-motion assertions, explicit selection, project reopen/export continuity and continued editing after cancel/failure. Native IPC is mocked. A delayed-read timeout regression reproduced three native reads instead of two: expired queued requests could still start later. Terminal cleanup now aborts those requests, serializes remaining reads and transfers fresh native bytes without a duplicate. Both the repaired timeout and cancellation/retry checks pass. An issued Rust read still cannot be interrupted; its bounded late result is ignored.

On Windows, PowerShell 7.6.6 and Node 26.5.0, the final commands ran sequentially and exited 0: `pwsh -NoProfile -File run.ps1 -Task verify` (563 frontend units across 102 files, repository guards and shared Rust suites), `test:e2e -NoGenEye` (179, no retries), `test:journey -NoGenEye` (11) and `test:visual-strict` (3). All 447 source/runner inputs stayed unchanged, SHA-256 `233c833d47d41452f272e1a3c3cb25f63f87b1048adafb2fb6d72c707c372d51`; the receipt declares text normalization. The earlier passing gate is retained separately from the corrected final candidate. Six reviewed modal captures cover 1920/1440/1280/1024/800/390 widths, DPR 1/1.25/2 and coarse input. These prove layout; independent asset checks prove model content. Original SHA-256 remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`; no baselines changed.

Updated current-state, user/test guidance, QA, review, TODO and the focused ZIP Summary Bank route. `output/zip-intake-20261015/receipt.json` consolidates command results, earlier diagnostic failures, source identity, reviewed captures and owned-resource disposition. Prior referenced hand-wave bytes remain in `preserved-hand-wave-040feb3/`; current required media remains at its runner path. Task scratch and duplicate summaries are removed after consolidation; failure diagnostics and required captures remain. Final docs/context and whitespace checks pass. Work remains local and uncommitted with an empty index. Tripo drafts, borrowed references, native recovery data, app version and release assets remain untouched. No new installed-Windows acceptance is claimed. Export presets/queues are next.

The paired Closeout/Publish selects these 29 ZIP intake files for guarded publication to `Shoozes/RustSMF` main from `040feb3`. `output/zip-intake-20261015/publish/receipt.json` binds the literal path allowlist, reviewed index tree, isolated candidate checks, helper outcome and confirmed remote commit. The isolated export uses existing pinned dependency/compiler caches and its own Git index; it excludes private helpers, borrowed references and the Tripo draft. The publication receipt accounts for required media, released cache links, disposable source and owned processes. This source publication retains the application version, installer and release assets.

## 2026-10-14 — Cubic clip authoring integrity

Selected the first TODO outcome on local main `ff43a13fa73d43c011ea33f7e5c39745776a8f76`, preserving the existing 29-file review batch. Reproduced raw-cubic Trim start X `.5` instead of `.59375` and Retime midpoint X `1.5` instead of `1.25`. Retime now rescales cubic tangents inversely with time and retains imported sub-frame timing. Trim inserts vector/scale boundary values and derivatives, preserves held regions and recognizes decimal key bounds at stored Float32 precision. Cubic rotation cuts between keys, custom interpolation and smooth Trim are refused before mutation; existing rotation-key cuts and Retime preserve motion. Shared key readers honor actual cubic/step interpolation, with unchanged channel buffers and clip blend modes preserved.

Focused authoring/Transfer checks passed 45 units. Two ordinary chooser/pointer/keyboard browser flows prove independently derived motion, dirty-work refusal, single-transaction undo/redo, project reopen, continued editing and parsed GLB export/re-import. The independent accessor inspector evaluates cubic data through Bezier control points; known fixture polynomials provide a separate oracle. The initial browser probe failed because its rename drafts omitted Enter; the corrected scripts passed without an application change for that issue.

On Windows, PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1, all four commands ran sequentially and exited 0: `pwsh -NoProfile -File run.ps1 -Task verify` (546 frontend units across 100 files, repository guards and 14 Rust checks), `test:e2e -NoGenEye` (163, no retries), `test:journey -NoGenEye` (11) and `test:visual-strict` (3). All 443 recorded implementation inputs remained identical, SHA-256 `3bd88b8ab83592f21224cd11267a3cc72f9491c29ef9ccfc1423093d19303aa6`. Original's reference remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`; no baselines changed. No new installed-Windows or standalone native/WASM parity acceptance is claimed.

Compact results and source/ownership checks are in `output/cubic-authoring-20261014/receipt.json`. Required current hand-wave media remains under its fixed runner path; earlier `42cf945` media was moved intact to `output/review-cleanup-20261014/preserved-hand-wave-42cf945/` before regeneration. Current state, user/test guidance, review, QA, TODO and focused routes are updated. Measured authoring context is 237.2 KiB with a 240 KiB cap; the archived browser route is 168.9 KiB with a 170 KiB cap. Defaults stay narrow. Final doc/context, diff, private-asset exclusion and owned-process checks close the local batch. Native recovery, borrowed references, the Tripo draft, versions and public release remain untouched; the index stays empty and work remains uncommitted on main. ZIP intake is next.

The following paired Closeout/Publish selects the 35-file review-cleanup and cubic-authoring batch for guarded publication to `Shoozes/RustSMF` main from `ff43a13`. `output/cubic-authoring-20261014/publish/receipt.json` binds the explicit allowlist, reviewed index tree, isolated candidate checks, helper result and confirmed remote identity. Verification uses a disposable export of the staged index with the existing pinned dependency/compiler caches; private helpers are checked separately in the maintainer checkout. Borrowed references and the Tripo draft are excluded from the export. The receipt accounts for required hand-wave evidence, temporary source/cache links, owned processes and final owner/Git checks. This source publication does not change the version, installer, tag or release assets.

## 2026-10-14 — Retarget review, recheck and scoped cleanup

Reviewed clean local main `ff43a13fa73d43c011ea33f7e5c39745776a8f76` read-only before cleanup. Summary Bank routed transfer/core/profile, load/recovery, viewport and verification owners; native context/project guards passed. Previous Skin/Scene, task/draft/picker, keyboard, recovery and native-selection findings retain their implementation and regressions. No Git mutation or saved review artifact occurred during the review/recheck phases.

Reproduced glTF CUBICSPLINE corruption in the worker snapshot and the legacy source/reference sampler; parity alone hid the shared mistake. The first-party decoded fixture initially failed both new checks. Shared interpolation now preserves tangent triplets, endpoint values, normalized quaternion curves, reference options and opt-in scale. Unknown custom interpolation fails visibly. Three units and a real WASM/worker browser case check independent position/rotation/scale values, preview preservation, Apply/history, export and project reopen. Separate raw-clip Trim/Retime diagnostics still reproduce changed motion in the unchanged authoring helpers. TODO selects that bounded repair before ZIP intake; this cleanup does not claim those editing paths fixed.

Routine browser/journey/strict runs now retain a bounded compact JSON summary with native outcomes, final statuses, retries, skipped/unrun counts, errors and explicit omissions. HTML and passing review captures are explicit modes. Successful captures use the current test output owner instead of overwriting earlier evidence. Four disposable reporter units cover real native outcomes and discovery failures; two capture units cover the default and explicit modes. Strict pixel/baseline checks, failure diagnostics and required hand-wave media remain active. Prior referenced hand-wave bytes were preserved as 14 files (10,163,504 bytes) under the original retarget proof owner before regeneration; no bulk deletion occurred.

On Windows with PowerShell 7.6.6, Node 26.5.0, Cargo 1.98.1 and Playwright 1.60.0, final runner/source identity `42cf9452ceccbd4afefd11401f16f6e219ad31bc90e8b1c0e9d61f614408440b` covers 445 inputs. `pwsh -File run.ps1 -Task verify` passed (537 frontend units across 100 files; repository guards, private Git-helper regressions and 14 Rust checks). The remaining commands ran sequentially with unchanged inputs: `test:e2e -NoGenEye` passed 161 with no retries, `test:journey -NoGenEye` passed 11, and `test:visual-strict` passed three. Original's committed SHA-256 remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`. Existing responsive captures remain specific to the unchanged UI; optional capture mode also passed a real 390px/DPR2 check.

The first candidate passed verify but failed browser registration because Playwright's Babel transform rejected TypeScript `declare` fields in the new adapter. Compatible typed access passed full discovery before the corrected gate. One subsequent browser run passed 160 and failed initial navigation with `ERR_NETWORK_CHANGED`; the failing case then passed twice after local network recheck, and the complete suite passed without retry configuration changes. Compact results, both earlier attempts and bounded useful failure artifacts are retained in `output/review-cleanup-20261014/receipt.json` and its evidence owner. Rust verification reused its stable target roots with process-local `CARGO_INCREMENTAL=0`; no dependency pins or product profiles changed.

Updated current state, review, QA, test/user guidance, TODO and affected Summary Bank routes. Final doc/context, source/whitespace, private-asset exclusion and owned-process checks close this local batch. The index stays empty and changes remain uncommitted on main. Recovery data, borrowed references, Tripo draft, versions and public installer/release retain their previous scope; publication is not part of this request.

## 2026-10-14 — Retarget assistance and bounded original-asset trial

Implemented the accepted first pass on local main from clean `fc48c762d2ccb5b735660cb24da066e5e9a73e57`. Independent MIT `retarget-core` API v1 supplies native/WASM mapping and preflight for Mixamo, UE4, Unity humanoid and Rigify deform names, including fingers/helpers, explicit-map authority, ambiguity/numeric rejection and normalized proportions. The complete existing TypeScript solver runs in a cancelable worker with copied skeleton/clip inputs, revision correlation, phase timeouts and no synchronous fallback. Animate > Transfer keeps mapping/profile details disclosed, privately previews with independent playback, and applies once through history. Preview, discard, cancellation and stale completion preserve canonical saves/exports; undo/redo, project reopen and independently parsed exported motion remain covered. Public source setup now documents the required WASM target and installs its pinned generator locally. Versions and public formats remain unchanged.

One built-in image generation used the registered Mesh2Motion fox only for pose/framing. One Smart Mesh P2.0 generation consumed exactly 100 existing credits; no paid refinement or retry ran. Its private GLB SHA-256 is `4da5809b7fb0cdd26237feb36f5fd612ff39070f7c683c7aca4d44ee585f8003`: 5156 vertices, 10296 triangles, one gray material, no UVs, rig or clips. Four paws and an attached tail were observed. Raw indexed topology has 26 boundary edges, 10 non-manifold edges and two components; welded topology, anatomy, authored materials, deformation and distribution rights remain unaccepted. `ASSET_PROVENANCE.md` records source/revision/license and intended replacement. No borrowed or generated draft media was added to public frontend samples. The global `tripo-asset-workflow` skill contains instructions only and passes skill-creator validation.

On Windows with PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1, the final 440 implementation inputs hash to `a461e95349128c4d70aad4ba97f3075ce4c96eb9b9f0dd7a7c77614d9c1c71e3`. All six launcher commands ran sequentially and exited 0: `verify` (528 frontend units across 97 files; repository guards and 14 Rust checks), `test:e2e -NoGenEye` (160), `test:journey -NoGenEye` (11), `test:visual-strict` (3), `retarget:runtime-proof` (17 native/actual-Chromium-WASM cases, exact mappings/codes and numeric tolerance `1e-6`), and `desktop-smoke` (unbundled release build, 13 native boundary tests and 18 IPC mocks). Advanced solver fixtures also compare serialized worker baking against the unchanged reference. The initial final-gate attempt caught an unsupported test-only `replaceAll`; the equivalent target-compatible replacement passed test typecheck before this complete rerun. Earlier combined-source results were superseded.

Reviewed all six Transfer sizes, fractional DPI, DPR 1/1.25/2 and coarse-pointer coverage, including keyboard/Escape/focus and canonical preservation during preview playback/seek/speed changes. Strict references remain unchanged; Original SHA-256 remains `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`. Compact command/source receipts, captures, asset inspection and useful failure evidence remain ignored under `output/retarget-assistance-20261014/`; actual native/WASM parity also has `output/retarget-runtime-proof/receipt.json`. Final documentation/context and whitespace checks follow the gate without changing its implementation inputs. Owned runners/servers released, recovery data was untouched and the user's Tripo tab was retained. This batch remains uncommitted with an empty index; no installer, release or application-version change is included. TODO retains the five ordered followups, starting with ZIP intake. Native command tests and IPC mocks do not establish new installed Windows dialog acceptance.

The paired closeout/publish request rechecked all 71 task files against that closeout and confirmed live origin/main still at the reviewed base. The publication batch contains source, tests, notices and documentation only; borrowed reference media and the Tripo image/model draft remain ignored and private. Staged whitespace review caught and removed an extra blank line at the new crate manifest EOF before candidate verification. The guarded staged-only helper binds the explicit path allowlist, reviewed base and exact candidate tree. Isolated candidate gates and the resulting commit/confirmed remote identity are retained in `output/retarget-assistance-20261014/publish/`. This saves the bounded first pass; it does not complete the queued donor outcomes or replace the public installer.

## 2026-10-11 — Task-drawer source publication and generated-output cleanup

The paired closeout/publish selects the task-drawer and integrity batch on main from `1831bc92fcff182bedc46c71e5f5f3b1ae1ea4cd`, matching live origin/main at intake. All initial 44 files and 37 frontend inputs matched the prior receipt. Publication retains the explicit path allowlist, expected base/tree guards and exact isolated-index proof; command results, candidate/commit identities and remote alignment belong in `output/menu-publish-20261011/`. Private helper authentication stays owned by `gitpush.ps1 -StagedOnly`. Public source verification runs without private scaffolding. No version, installer, tag or release-asset change is included.

The first isolated tree `1a4571ebaf1b0db75ecfa7acc674376ba35d3b23` passed verify, then its browser gate failed one raw-Enter picker-event wait (143 passed, one failed). Local pinned Playwright enables chooser interception asynchronously; the guard now subscribes, checks actual focus and presses the named button. Focused tests also reproduced Space stealing button activation for playback and R/S typing changing rig transform mode. The keyboard owners now respect handled events/native controls and editable input, while positive assertions retain viewer playback and tool shortcuts. The three paths passed eight repeats each (24 checks in 22.9 seconds). Failure logs/captures and initial candidate identity remain retained; this diagnostic proof does not substitute for the refreshed 46-file, 39-frontend-input isolated gate.

The user also authorized removal of unneeded RustSMF-generated files. Cargo's scoped offline/locked cleanup removed 730 native dev-package artifacts (714.5 MiB logical); remaining native/Pose incremental caches, completed frontend reports/build output and two obsolete temporary native-test executable/PDB files were removed by checked literal paths. The observed C: free-space increase was 632.1 MiB; logical bytes and physical reclaim differ. Reviewed captures, failure proof, release installers, recovery backups, native/Pose proof binaries and referenced isolated snapshots remain retained. Protected installer, release executable, transition-proof executable and Original image hashes matched afterward. Bounded metadata review found no identifiable RustSMF-owned output in the inspected D: areas; unrelated and unknown owners remain protected. Exact selected paths, measurements, activity checks and exclusions are recorded in the cleanup receipt. Brief compiler activity ended before action; no unrelated process was stopped.

The source-publication gate uses the canonical staged tree in an isolated copy, with pinned dependencies/Tauri caches and a private Pose target. The initial shared Pose cache refreshed its default example executable during Cargo verification; that cache slot already differed from the historical default receipt before this task. The separately retained custom native/WASM proof artifacts still match their accepted hashes. The refreshed copy keeps its Pose artifacts isolated. The four frontend commands remain sequential; original implementation proof is source-specific, and isolated results are recorded separately. Borrowed junctions and the passing disposable copy are released after use; failure evidence and earlier referenced snapshots remain retained. TODO, current state, review and QA distinguish current source from the unchanged public Windows preview.

Refreshed tree `d79b956064fce12d0c3977f6bfb7dc7465eb0d9a` passed all four isolated commands sequentially: `run.ps1 -Task verify` (520 units across 95 files, source/docs/context guards and nine Rust checks), `test:e2e -NoGenEye` (146), `test:journey -NoGenEye` (11), `test:visual-strict` (three). The separate private guarded-Git suite passed all ten disposable-repository cases without production credentials. Neighboring menu checks passed 21/21. All strict references remain unchanged. Final documentation reconciliation changes only TODO, review and this history; unchanged code/test inputs reuse their isolated browser/journey/visual evidence, while isolated verify is refreshed against the final index. The final tree/commit, source preservation and remote identities are recorded in the publication receipt.

## 2026-10-11 — Task-drawer review, recheck and integrity cleanup

Reviewed local main `1831bc92fcff182bedc46c71e5f5f3b1ae1ea4cd` plus the uncommitted task-drawer batch in priority order: read-only review, read-only recheck, then scoped cleanup. All 42 initial files matched the prior closeout receipt; all 35 previously tested frontend inputs matched their saved gate evidence. Source and consumer sampling covered task/action integration, focus, drafts, authoring tests, load/replacement/recovery freshness, native payload and bounded read authority, export/worker ownership, launcher cleanup, manifests and public guidance. Read-only context/project validators passed. Prior findings remained closed; this review does not certify arbitrary external assets or a new installed package.

Reproduced hidden Skin unsaved state at 1440 and 390 px after an ordinary Auto Skin edit followed by Scene. Scene hid the brush card and unmounted the Skin panel. Shared state now appears above the Scene switcher, keeps export blocks as alerts and leaves brush sliders hidden. Both repaired screenshots were reviewed. The initial nearest-segment setup already matched the fixture's weights; the test now confirms a change-producing edit before checking the reproduced failure. Useful setup/failure evidence is retained.

Added five durable browser cases for arrow wrapping/Home/End, roving tab stops and named panels, focus traversal/Escape return, unfinished clip/profile drafts, keyboard file selection with empty-selection cancellation, collapsed profile errors, Skin state/history continuity, and 44 px coarse-pointer symbols/tabs across all four workspaces. Three render units guard clean/dirty/blocked state. Browser picker cancellation remains distinct from real Windows dialog evidence. Existing domain and journey assertions continue to check geometry, influences, motion, history and persistence.

On Windows with PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1, the focused five browser checks and three units passed. The final four commands ran sequentially on 37 unchanged frontend inputs: `run.ps1 -Task verify` passed (520 units across 95 files, repository guards and nine Rust verification checks); `run.ps1 -Task test:e2e -NoGenEye` passed 144; `run.ps1 -Task test:journey -NoGenEye` passed 11; `run.ps1 -Task test:visual-strict` passed three. Committed references remain unchanged, including Original SHA-256 `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`. Commands, exit codes, source hashes, repaired captures and cleanup are retained under ignored `output/menu-integrity-20261011/`. Previous referenced hand-wave frames/video were retained before regeneration.

Updated current-state, review, QA, user/test guidance, TODO and existing Summary Bank routes. The measured two-doc orientation grew to 73.2 KiB under a 74 KiB cap; Skin's new notice tests fit a 154 KiB cap. The default route and 256 KiB generation ceiling remain unchanged. The final doc/context and whitespace checks pass. The 32 initial files outside this cleanup remain unchanged; only named cleanup files and two new tests differ from the starting candidate. The index remains empty and the 44-file combined batch stays local and uncommitted. Generated output remains ignored. Owned runners and preview ended; no unrelated processes or owner files were removed. Existing recovery data, public release assets, versions and Original presentation retain their previous scope and identity.

## 2026-10-11 — Modern task drawers and symbol actions

Implemented the user's selected Task tabs mockup on local main from clean `1831bc92fcff182bedc46c71e5f5f3b1ae1ea4cd`. Model, Rig, Skin and Animate expose three named tasks each, existing Phosphor symbol actions with accessible names/tooltips, keyboard tab navigation and secondary disclosures. Inactive task contents stay mounted so clip/profile drafts survive switching. New animation opens on demand and returns focus to its trigger. The Skin brush card appears with Tools closed, avoiding duplicate sliders. Errors, unsaved work and the detached-bone notice stay visible where needed. Original uses the existing unwrapped controls; palette, formats, versions and backend algorithms are unchanged.

The final source-bound gate ran sequentially on Windows with PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1: `run.ps1 -Task verify` passed (517 frontend units across 94 files, repository guards and nine Rust checks); `test:e2e -NoGenEye` passed 139; `test:journey -NoGenEye` passed 11; `test:visual-strict` passed three. All committed strict images remain unchanged, including Original SHA-256 `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`. Integration rechecks follow ordinary tabs/disclosures instead of assuming every control is simultaneously visible; geometry, hierarchy, materials, raw influences, sampled motion, failure protection and history/persistence assertions remain intact. The touch review reproduced 36 px icon widths despite 44 px heights; the scoped override now provides 44 x 44 px targets. Early runner-path and immediate-toggle observations were corrected in the harness; useful failure evidence is retained.

Reviewed 32 task/responsive/touch captures cover all twelve task views and the six required sizes. Fractional DPR, canvas backing sizes at 1/1.25/2, named actions, overflow, profile errors after disclosure closure, keyboard file selection/cancellation, preserved drafts, focus wrapping and Escape return were observed. Full commands/results, 35 changed frontend input hashes, reviewed images and the focused keyboard receipt remain under ignored `output/menu-polish-20261011/`. Summary Bank now routes the shared tasks separately; the theme cap accommodates measured owner-source growth without widening the default budget.

The batch remains uncommitted on main with an empty index. Generated artifacts remain ignored. Owned browser/server/compiler runs ended and port 5173 released; pre-existing Codex CUA host processes were preserved. No native application was started and recovery data was untouched. An empty directory from an initial runner-path mistake remains after automatic approval review blocked its removal; its evidence was moved into the task output. Prior referenced hand-wave frames/video were retained before regeneration. Public installer/tag, packaging and native-OS acceptance keep their previous identities. Final documentation/context, whitespace, source-identity and resource checks are recorded in the compact closeout receipt.

## 2026-10-11 — Frontend integrity source-publication closeout

Closeout/publish selects the fourteen-file frontend integrity and installed-Windows acceptance batch on main from reviewed base `9885311e8aa4fc57fa169db8f35998f73e71330f`. The existing frontend and ten-case installed-app receipts remain bound to their recorded source inputs. Final polish corrects the launcher's journey help and current publication wording; application, test, resource, version and strict-reference inputs remain unchanged from the native acceptance run.

The source-publication gate uses an isolated copy of the exact selected index and sequential `verify`, `test:e2e -NoGenEye`, `test:journey -NoGenEye`, `test:visual-strict`, `desktop-smoke` and `package:windows`. The compact candidate, command/results, installer identity, retained native-proof binding, scoped cleanup and guarded `.tools/gitpush.ps1 -StagedOnly` outcome belong to ignored `output/frontend-integrity-publish-20261011/`. Publication constrains literal paths, reviewed base and tree; remote advancement stops it before commit.

The native-tested local installer remains SHA-256 `3af4c69b796e1c150b1bb1c32e06aafd5839f32c1b0422d9b28f5e5b803e99b7`. Original recovery generations and prior referenced evidence stay protected. This source publication keeps the public `v0.2.1-preview` tag and installer at their existing identities; it adds no release, signing or other-platform acceptance claim.

## 2026-10-11 — Local Windows acceptance of frontend integrity fixes

Dropin/work rechecked the supplied feedback against main `9885311e8aa4fc57fa169db8f35998f73e71330f` plus the preserved fourteen-file local cleanup. The frontend fixes and four frontend gates were verified complete; the packaged/native candidate was the next actionable distribution boundary. No active research-inbox note added scope. Version, formats, theme and Original references remain unchanged; publication and unrelated cleanup were excluded.

The eight changed runtime/test/launcher inputs matched the previous final receipt. Its sequential `verify` (517 units), normal browser suite (139), journeys (11) and strict visuals (3) remain valid. On Windows 11 Home x64 build 26100, PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1, `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke` passed its release build, 11 native Rust boundary tests and 17 IPC cases (exit 0, 74.37 seconds); `pwsh -NoProfile -File .\run.ps1 -Task package:windows` passed (exit 0, 22.57 seconds). Command/source input bindings and results are retained under ignored `output/windows-integrity-20261011/` alongside the previous frontend receipt.

The local installer is `package/RustSMF_0.2.1_x64-local-integrity-setup.exe`, 2,244,421 bytes, SHA-256 `3af4c69b796e1c150b1bb1c32e06aafd5839f32c1b0422d9b28f5e5b803e99b7`. Its installed executable is SHA-256 `99d5cce4e2af1412671dd32c47627c695097bfdce2357a0f7d8ba90ef2fd569c`; all five installed license/sample resources matched. An initial test assumption compared that executable directly with the unbundled build. Byte comparison and pinned Tauri source confirmed the sole three-byte `UNK` to `NSS` bundle-marker change; the corrected check validates all remaining bytes exactly. A recovery assertion initially assumed a separate `gltf` source enum; the existing format contract deliberately groups GLTF under `glb`. Both were verification corrections, with no application change or installer rerun.

Ten actual installed Windows UI/cleanup cases passed, separately from browser mocks and human-attested evidence: visible geometry/animation; ambiguous and sidecar-only selections before dirty replacement; continued undo/redo; real Open/Save cancellation; dirty replacement cancel/discard; project save/reopen/continued editing; native GLB export/re-import; model/buffer/PNG sidecars; fresh-session recovery; offline Help/Escape/keyboard focus return; and restoration/owned cleanup. Independent parsing checks geometry, hierarchy, materials, raw normalized skin weights, both two-second moving sample clips and edited Head transforms. Recovery checks retain the embedded 32x32 PNG, both fixture joints, the moving 0.5-second clip, metadata/selection and a subsequent FixtureTip edit from X 0.1 to 0.2. Two reviewed GenEye captures use explicit main-window handles and usable compositor pixels. Controller geometry initially included a tiny helper image; selecting the observed main-window image resolved it without altering the app.

The silent uninstaller exited 0; the test installation and HKCU registration were removed. Both recorded eight-process app/WebView trees released, as did port 5173. All three pre-test recovery generations match original SHA-256, length, precise UTC modification time and attributes. Their backups, compact native/asset receipts, gate logs, installer and reviewed captures remain ignored; prior release/failure and hand-wave evidence are protected. The existing public installer remains SHA-256 `cfa9bbf7f14f80a4ec18a9561ab3c180d62b26e935b21148a2815e1c5f0188ab`, with its original `05a32fe` source/tag. Current docs, TODO and the preview Summary Bank route distinguish this completed local candidate from that public artifact. The batch remains uncommitted on main. Unsigned Windows acceptance does not certify other platforms or arbitrary third-party assets.

Final `run.ps1 -Task context` passed with 47 groups, 71.2 KiB defaults and zero warnings; `git diff --check` passed. Final scope remains the same fourteen named dirty paths, with an empty index, ignored generated artifacts and all eight runtime/test/launcher input hashes unchanged. The compact final receipt records those checks and the verified cleanup.

## 2026-10-11 — Review, recheck and scoped frontend integrity cleanup

Read-only review/recheck started on clean main `9885311e8aa4fc57fa169db8f35998f73e71330f`, aligned with live origin. Native Summary Bank content routing and source reads covered load/save/replacement/recovery, native file authority and bounded/staged I/O, worker disposal, Help/status/render evidence, semantic journeys, verification and public source/release metadata. The application source still matched `05a32fe`; previous preview/public-source findings remained closed. Integrity/context checks passed; current developer docs contained stale release/version/journey/render-policy claims.

Four regression checks reproduced silent browser recovery refusal, native multiple-model acceptance, and missing/extra IPC reply handling (command exit 1, four failed and two controls passed). Cleanup adds an actionable Save Project error for refused recovery, current-retry clearing limited to autosave-owned errors, exactly one model before native read/replacement, and exact payload count/byte validation. Ordinary UI checks prove prior recovery bytes and dirty roots survive, continued editing and undo/redo work, independently decoded manual saves retain edits, valid native retry succeeds and successful autosave preserves unrelated errors. Load-error guidance now works for installed/browser users without a source-folder path.

Focused proof passed: `node --import tsx --test src/backend-client/binaryPayload.test.ts` (5/5) and the owning native/recovery browser suites (19/19). The compact receipt, failing-case evidence, exact changed-file input hashes and broader sequential frontend command/results are retained under ignored `output/review-cleanup-20261011/`. The native bridge route measured 98.3 KiB after adding its cases, so its focused cap is 104 KiB; the DAE route now relies on its direct code/tests and user guidance, leaving the shared cross-feature test policy in `tests__quality` instead of widening DAE's cap. Current docs, review and TODO are reconciled; retained v0.2 criteria stay closed.

The final frontend gate ran sequentially on Windows with PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1: `run.ps1 -Task verify` passed (517 units across 94 files, repository guards and nine Rust checks); pinned Playwright `test` passed 139 browser cases; `test --config=playwright.journey.config.ts` passed 11 sequential stories; `run.ps1 -Task test:visual-strict` passed 3. Browser/journey commands used task-owned output directories and direct project-pinned CLI invocation without GenEye; the receipt retains exact arguments. An initial verification exited 1 for the added autosave callback's missing `ui` dependency; the dependency was corrected and focused lint plus full verification passed before browser gates. Only closeout doc evidence changed afterward and the context gate was rerun. Original remains SHA-256 `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`; strict reference files are unchanged.

The previous current hand-wave generation's 13 PNGs and WebM were copied once into the task's `prior-hand-wave/` with matching hashes before the existing producer replaced its declared output. Its video differed from the already retained publication snapshot, so this copy protects that prior evidence. The new journey frames/video and useful failing-case captures/logs remain ignored. Runner-owned preview processes release port 5173; no native app or installation was started. The final receipt binds the uncommitted source inputs and owned-resource disposition.

This batch stays local and uncommitted. App version, project/profile formats, palette and strict references remain unchanged. The public installer/sample and `05a32fe` release tag keep their original identity and native acceptance; browser mocks do not establish new Windows-OS/package acceptance for these fixes. No app installation, recovery-data replacement, Git cleanup or publication belongs to this pass.

## 2026-10-11 — Public source scaffolding cleanup

Removed the 19 tracked files under `.tools/`, `.agents/`, the two root Python inventory/controller scripts and the old GLBtoSMF inventory-generator copy from the public main tree, starting from clean `d57ce823f6dd8a4915e97b34d456a2260a49b101`. Local copies remain ignored, including the guarded maintainer helpers. The active independent-FBX fixture generator/validator remain public.

Public context routes and developer instructions now use the existing Node tools and launcher without requiring private agent/helper files. The Git regression always checks public exclusions and route portability; all nine private transaction checks still run with local helpers installed, explicitly skip with all helpers absent, and fail for incomplete local installations. The local lane passed 10/10 tests, including partial staging, rejected candidates, remote advancement and failed-push retry. Context validation passed with 47 groups, 66.1 KiB defaults and zero warnings; project integrity and whitespace checks passed.

The exact staged public snapshot, isolated `run.ps1 -Task verify` command/result, protected local-file checks and guarded main-publication alignment are retained in the compact receipt and log under ignored `output/preview-0.2.1/public-source-cleanup/`. Application code, rendered preview image, installer and sample are unchanged. This removes files from current public source; historical commits and the existing `v0.2.1-preview` source tag are preserved.

## 2026-10-11 — Public preview download and quickstart review

Reviewed the signed-out GitHub repository, 0.2.1 release and sample file view from clean main `d2ee99eb62b97d64376a1c81e150db5200239e65`. The README's download was below the large product image, the sample opened a binary file page, the release repeated its title and plain filenames, and the user guide began with source-launch commands.

Moved the download and direct sample links above the existing Modern image, added explicit Open/Animate/Tools/Play/Save/Export steps, separated installer downloads from source archives, and put requirements, checksums and build records behind disclosure. The user guide starts with the installed app; source-launch details live in developer docs. The release presentation uses the real product image, direct links and the same quickstart. The repository description and release shortcut are scoped presentation changes.

Whitespace and project-integrity checks passed (289 frontend source/test files, 11 durable docs); context validation passed with 47 groups, 65.8 KiB defaults and zero warnings. An initial context-budget overflow was resolved by removing duplicated launch prose and retaining its developer owner, without raising budgets. Application code and strict visual images are unchanged. The native-tested installer remains SHA-256 `cfa9bbf7f14f80a4ec18a9561ab3c180d62b26e935b21148a2815e1c5f0188ab`; the sample remains `749527c997ac44e34a5e4d45e7860df5a9db5eb0977e4957cfb6b82a84acf9c7`. Only release notes and their checksum entry are revised; the original published notes/checksums remain in retained local release evidence. Source tag `v0.2.1-preview` stays bound to `05a32fe`.

The compact review receipt and before/after screenshots under ignored `output/preview-0.2.1/new-user-review/` record the exact documentation candidate, publication results, rendered page checks, download identities and owned browser cleanup. This is a documentation/download review; it adds no installed-application acceptance claim.

## 2026-10-11 — 0.2.1 preview polish and sharing readiness

Implemented from 2026-10-09 and closed out locally on main from clean base `0973968a3db7c5ac29d7830b4fce2cf8d7abc0a3`. The 35-path implementation source/config/notice manifest used for the automated and native run is bound to SHA-256 `8f730726ebfa764754126cb0b8cfbe6542c233baffb2bf3c67d0baf36698940a`, retained under `output/preview-0.2.1/`. Closeout documentation and Summary Bank notes are finalized separately; the publication receipt binds the exact staged tree and isolated verification snapshot.

- Added offline More > Help with keyboard wrapping, Escape/close focus return, version/license and disclosed action details. Ordinary successful load status keeps the filename; resource warnings and fallback reasons remain visible. Preserved the compact flat Modern shell and Original's styling/image.
- Replaced screenshot byte-size smoke with decoded canvas pixels excluding HTML overlays. Negative tests reject an empty canvas even when chrome makes the PNG exceed the previous threshold. Six-size checks disable grid, axes and rig helpers and prove actual model pixels. The blank README image was a capture/evidence issue; no production renderer change was required.
- Added the project-generated Signal Robot GLB, generator and raw geometry/skin/material/motion checks. Its ten primitives use three materials, five bones and two moving two-second clips. The sidecar browser case now uses a generated non-collinear Float32 triangle, UVs and decoded PNG; the fixed nine-byte native IPC/hash fixture is unchanged.
- Added first-party MIT licensing, manifest metadata, fixture provenance and pinned upstream notices. The Windows package includes license/notices and the sample. Updated source/contribution/preview docs and a focused sharing route. The closed-out bank validates 47 groups, 65.8 KiB defaults and zero warnings.
- Synced frontend/Tauri app Cargo/Tauri config and lock metadata to 0.2.1; the independent pose-contact crate remains 0.1.0.

The 2026-10-09 gate ran sequentially on Windows 11 Home with PowerShell 7.6.6, Node 26.5.0 and Cargo 1.98.1. All six commands exited 0: `run.ps1 -Task verify` (514 frontend tests across 94 unit files, nine Rust verification checks and repository gates); `test:e2e -NoGenEye` (134); `test:journey -NoGenEye` (11); `test:visual-strict` (3); `desktop-smoke` (release build/native tests and 13 IPC mocks); `package:windows` (NSIS). Required six-size model/Help captures were reviewed, including fractional DPR; existing DPR/coarse-pointer checks passed. Original remains SHA-256 `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.

Native-tested installer: `output/preview-0.2.1/package/RustSMF_0.2.1_x64-setup.exe`; unsigned; SHA-256 `cfa9bbf7f14f80a4ec18a9561ab3c180d62b26e935b21148a2815e1c5f0188ab`. This identified package, compact receipt/command logs and reviewed images are retained in existing ignored output. A fresh isolated candidate build reports its own artifact hash in the publication receipt; native observations remain bound to the tested package and payload. Prior published hand-wave bytes remain recoverable in their retained publication snapshot; the shared journey directory is the test producer's current-run output.

The real installed Windows run passed on 2026-10-11 through local `@oai/sky` UI automation, separately from browser/IPC mocks and without inferring a human-attested checklist. Silent NSIS install exited 0; Help showed 0.2.1; five installed notice/sample resources matched source hashes; installed executable SHA-256 was `3a406143fd9fe76a4d8cae38cce2ec46652a3f5041b2908cab2291dd0858cb5f`. Visible Wave/Turn motion, native Open/Save cancellation, sidecar texture/rig/clip readiness, edited project save/reopen/continued authoring, GLB export/re-import and close/relaunch recovery passed. Independent exported bytes proved ten primitives, five bones, three materials, raw normalized influences, both two-second moving clips and the continued Head pose. Windows rejected the read-only destination before a Rust write; its bytes and the current model remained intact. The malformed failure fixture was corrected into a valid scene for the distinct missing-buffer case; no production defect was inferred from invalid fixture bytes.

Two useful native compositor captures and a compact case receipt are retained in `output/preview-0.2.1/native-test/`. Both app/WebView process trees released, the owned installation and HKCU registration were removed, and all three original recovery generations match bytes, lengths and precise UTC timestamps. A newer recovery copy found when resuming the earlier handoff was preserved separately. The ignored restoration helper now parses JSON dates as strings to retain subsecond timestamps. No signing, tag or public release is included. Authorized main publication uses the guarded staged-only helper, an explicit file allowlist and an isolated candidate gate; its receipt records the reviewed tree, command results, artifact identity and resulting remote alignment.

Closeout preserves exact upstream notice bytes through a root-path `.gitattributes` rule for `THIRD_PARTY_LICENSES.txt`: no line-ending conversion and only its upstream trailing spaces exempted. A disposable Git regression proves archive byte preservation and rejection of ordinary source trailing whitespace. The helper's whitespace, size, branch/base/tree and remote safeguards remain active.

The isolated publication gate exposed a cancellation-helper miss in the Skin journey: blind probes could drag empty canvas and orbit the camera before reaching the mesh. The helper now shares paint's probe targets and requires a real hover hit before starting the canceled gesture. Three complete Skin journey repeats and five neighboring cancellation checks passed on 2026-10-11; raw influence/history assertions remain intact. The failed trace and focused results are retained with the publication proof. The final exact staged candidate uses all six sequential gates, with its tree, commands and exit codes recorded in the publication receipt.

## 2026-10-08 — Frontend coverage and Modern simplification

Completed locally on `main` from clean baseline
`0eef1a961734e031a21c4f1b59ad8e9dde6fbcc9`. The final frontend/tests/routes
manifest contains 43 changed files with source SHA-256
`a106cdd985c2bbe8ce4358da5a57479f58244a87a053bcc9629aef53bfd7dab8`.
It is retained at `output/frontend-polish-20261008/final-candidate-source.json`;
the source identity was checked unchanged after the full gate. Documentation
and the curated overview were finalized separately and reverified.

- Added the supported-feature evidence matrix and five authoring journeys for
  profiles, rig structure/metadata, IK and keyed animation, Skin influences,
  and Model/material editing. The ten journey files now run eleven sequential
  stories. Existing stories gained independent geometry, hierarchy, material,
  skin, duration and sampled-motion checks, plus malformed project/recovery
  preservation. The hand-wave capture and targeted command remain available.
- Repaired rig metadata reconciliation through creation, rename, deletion and
  undo/redo. FBX export now converts working-space diffuse/emissive colors to
  sRGB without mutating materials and preserves emissive intensity. Default
  export fallback keeps its explanation visible. Known fixture values and
  deliberate oracle corruption exercise the assertions themselves.
- Followed the user's request to reduce text and buttons: one compact icon
  strip, one workspace chooser, Tools closed on load, a flat More list, and
  four Skin tool icons plus two sliders. Removed duplicate history/paint
  actions, permanent instructions, the empty hero and renderer/format startup
  text. Original keeps its visual baseline. The drawer owns one scroll, visible
  errors, keyboard selection/focus, dismissal and focus return. Touch controls
  have a 44 x 44 px floor; desktop supporting actions have a 32 px floor.

The final gate ran sequentially on Windows with PowerShell 7.6.6,
Node 26.5.0 and Cargo 1.98.1. All commands exited 0:

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: context/project/process/Git
  guards, lint, app/test typechecks, build/chunk gates, 510 frontend tests across
  92 unit files, and the nine Rust verification checks passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 124 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey -NoGenEye`: 11 passed
  sequentially, including the recorded hand-wave and continued saved editing.
- `pwsh -NoProfile -File .\run.ps1 -Task test:visual-strict`: 3 passed.

Reviewed Modern at 1920x1080, 1440x900 (including DPR 1.25), 1280x800,
1024x768, 800x900 and 390x844: closed tools, selected Rig, invalid profile
feedback and Live Skin warnings. DPR 1/1.25/2 backing-size checks and the
coarse-pointer lane passed. Accepted only the intended Modern loaded-SMF and
export snapshots. Original remains unchanged at SHA-256
`e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.
The README overview was refreshed from the test-owned model capture.

Retained exact results/logs and 28 UI captures under
`output/frontend-polish-20261008/`; the hand-wave frames/WebM remain under
`output/playwright/hand-wave-journey/`. The owner receipt records the preview
lifetime and teardown; port 5173 was released. Generated output remains
ignored. The four v0.2 outcomes stay closed. After local review, the operator
authorized Closeout and Publish for this same 50-file batch. Publication uses
the guarded staged-only helper with an exact base/tree and literal path
allowlist; the isolated staged candidate and results are retained under
`output/frontend-publish-20261008/`. Browser/mocked IPC, supported bounded
fixtures and existing fidelity limits define acceptance; real OS dialogs,
fighter acceptance, packaging, version changes and deployment were excluded.

## 2026-10-07 — Review and scoped boundary cleanup

Reviewed clean `main` at `30e531bb8d5e672e9da3128c08ea52431e631f37`,
the previous verified closeout commit. No later source changes were present.
Coverage included routed verification and runtime-proof owners, native read/
write/recovery contracts, load/replacement/save ordering, worker cancellation,
texture readiness, manifests, and project/context integrity. Review and recheck
were read-only; the explicitly requested cleanup then repaired these findings.

- With `CARGO_TARGET_DIR` pointing to a separate cache, the old transition
  proof exited 0 but compared the previous default-directory artifacts.
  The runner now selects the exact crate/example outputs from Cargo's JSON
  artifact messages and supplies those paths to browser parity and final
  hashing. Missing, ambiguous, unrelated, or non-native outputs fail before
  browser execution. Existing source and artifact-drift checks remain active.
- Native bundle metadata could fit the aggregate limit while observed reads
  grew beyond it. A small two-reader fixture reproduced eight observed bytes
  against a seven-byte bundle limit. Reads now consume the remaining aggregate
  budget; the same fixture passes at eight bytes and rejects growth at seven.
- Both workspace manifests and their lockfile metadata now declare
  `^22.13.0 || >=24`, matching the pinned tooling. Node 22.0 contradicted those
  requirements; 22.13.0 and 24.0.0 satisfy every locked Node engine. This is a
  metadata compatibility check, not a run of the suite on those two runtimes.

The existing verification route now includes the shared Rust gate and runtime
proof owners. The project-integrity route measured 85.6 KiB after regression
coverage grew; its focused budget increased from 84 to 88 KiB. All 44 groups
validate with zero warnings; defaults remain orientation-only. Current docs
and the review snapshot describe the repaired contracts.

Verified the local cleanup candidate on Windows with PowerShell 7.6.6,
Node 26.5.0 and Cargo 1.98.1. These commands exited 0:

- `node --test scripts/rust-verification.test.mjs`: 13 regressions passed.
- `cargo test --manifest-path source/src-tauri/Cargo.toml tests::native_bundle_reads_bound_observed_growth_across_files -- --exact --nocapture`:
  the focused native growth regression passed after reproducing the failure.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task verify`:
  documentation/context/process/Git guards, lint, typechecks, production build,
  all 92 frontend unit files, 13 Rust-gate regressions, nine Cargo checks,
  11 Tauri tests, and 16 pose-contact tests passed.
- From `source/frontend`, `npm.cmd run test:e2e -- tests/native.spec.ts --reporter=line`:
  13/13 native IPC mock browser tests passed.
- `node source/pose-contact/tests/transition-runtime-proof.mjs`, once with
  the default target and once with `CARGO_TARGET_DIR` set to the task-owned
  `output/review-cleanup-20261007/cargo-target`: both passed nine corrected
  frames and fingerprint `61931913f4cced0d`, with the reported paths pointing
  to the respective Cargo outputs.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task context`
  passed after the evidence/documentation edits; `git diff --check` passed.

Both final runtime receipts bind pose-contact source-tree SHA-256
`3615f55f08f6924e48d94336a4eb3ba5adb17d56891f6ff3f3d02645fc78fb67`.
Default native artifact SHA-256:
`065b44648d0e7734832e7b21f029bcb2e874de8e81d181ed4bd349fbb2655a64`;
custom-target native SHA-256:
`0a0d897537370e01b7e0deee53640b8f7f53fc465fe9a2553da86faef81d24eb`;
both WASM SHA-256:
`8e89d0dacef45bb13002b5f4c52c0400c7033c7294f78ab4c0da4faf7a458ccd`.

Logs, receipts, ownership state and custom-target probe artifacts are retained
under ignored `output/review-cleanup-20261007` for local candidate review.
The owner state records their purpose and scoped cleanup route. Browser/native
mock checks do not add attended OS-dialog or installer evidence. Full browser,
journey, strict visual and Windows package results remain the 2026-10-04 record;
those release lanes were not rerun for this cleanup.
The final process check found no workspace-owned build/browser process or
listener on port 5173. At that local closeout, the changes were unstaged for review.

The follow-up dropin/work assessment classified all three findings as verified
complete. The current pose-contact source inventory/hash and both artifact
hashes matched the passed default/custom receipts; workspace engine metadata
matched the lockfile. No unprocessed research-inbox items or additional
in-scope implementation remained, so the existing gate evidence was reused.

Publication closeout checked an isolated filesystem snapshot of the exact
staged candidate. `node --test scripts/rust-verification.test.mjs` passed all
13 regressions there. A direct `rustc --test` harness containing the staged
native reader functions and their existing aggregate-growth regression passed
that one case; this scoped check supplements the earlier full Tauri gate.
Both project-integrity and context-bank validators passed in the snapshot.
The unchanged application/proof sources retain the full verification, native
IPC, and default/custom runtime evidence above. Scoped publication logs and
the explicit 16-path allowlist are retained in ignored task-owned output.

## 2026-10-04 — Bind transition proof hashes to compared artifacts

The browser parity step now hashes the WASM bytes passed to Chromium and checks
the native executable hash before and after running it. Receipt generation
requires those hashes to match the final artifact files and rejects a missing or
failed browser comparison. This closes the gap where an artifact changed during
parity could have received a passing receipt with a later, unrelated hash.

Verified locally on `main` at `4aeb34d1831154a85405c0161c329ff15141672d`
with the unpublished Rust-verification and transition-proof working-tree changes:
`node --test scripts/rust-verification.test.mjs` passed 10 tests;
`npm.cmd run verify:rust` passed those 10 regressions and nine Cargo checks
across both crates (10 Tauri and 16 pose-contact tests);
`npm.cmd run transition:runtime-proof` rebuilt both artifacts and passed native/
Chromium parity on nine frames with fingerprint `61931913f4cced0d`;
`node scripts/verify-context-bank.mjs` passed 44 groups with zero warnings;
`node scripts/verify-project-integrity.mjs` passed. Every listed command exited
0. The runtime receipt recorded pose-contact source-tree SHA-256
`b5e0bfb073b106a3f23b73145c8a970cda04296a2008a63277f7132b436054f6`,
native artifact SHA-256
`065b44648d0e7734832e7b21f029bcb2e874de8e81d181ed4bd349fbb2655a64`,
and WASM artifact SHA-256
`8e89d0dacef45bb13002b5f4c52c0400c7033c7294f78ab4c0da4faf7a458ccd`.
The browser-reported hashes matched both final files.

The same unpublished working-tree candidate then passed the full local gate on
2026-10-04, in order. Each command below exited 0; `-ExecutionPolicy Bypass` was
process-scoped because this host blocks unsigned PowerShell scripts by default.

- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task verify`:
  project integrity (17 tests), context bank (44 groups and 10 tests), Git main
  safeguards (9 tests), lint and typechecks, production build, the frontend
  unit suite (92 files), and the shared nine-check Rust gate passed.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task test:e2e -NoGenEye`:
  105/105 browser tests passed.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task test:journey -NoGenEye`:
  all five sequential journeys passed, including the hand-wave capture.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task test:visual-strict`:
  3/3 strict tests passed. The Original snapshot remains unchanged at SHA-256
  `e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task desktop-smoke`:
  unbundled release executable built; 10 Rust boundary tests and 13 native IPC
  mock browser tests passed.
- `pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Task package:windows`:
  built `source/src-tauri/target/release/bundle/nsis/RustSMF_0.2.0_x64-setup.exe`
  (2,204,325 bytes), SHA-256
  `696889acfe85324f6a83b3cee399e4e45a5cbd8da716e3d6ecc89fe922bc7113`.
  A separate file hash matched the launcher report.

The six Modern viewport screenshots (1920x1080, 1440x900, 1280x800,
1024x768, 800x900, and 390x844) and the 1440x900 DPR 1.25 capture were
reviewed. File/product commands, workspace tabs, viewport controls, and status
remained visible or reachable without clipping; no baseline was updated.
Playwright's native IPC mocks are separate from attended Windows OS-dialog
evidence. The installer was built and hashed, but not installed or launched.
Only this evidence and review prose changed after the six gates; the context
bank and project-integrity validators passed again. No application or proof
source changed after the gate.

The installer and Playwright captures remain under ignored build/test output
for this candidate's local review; a later scoped cleanup may remove them after
their hashes and visual decisions are no longer needed.

## 2026-10-03 — Bounded game-ready PNG/JPEG handling

The Node Three runtime now encodes the requested PNG or JPEG format with a
matching MIME type and payload signature, and rejects unsupported formats.
Shared image preflight checks MIME signatures and dimensions before decoding or
allocating canvas pixels: images are limited to 8192 pixels per edge and
16,777,216 pixels (64 MiB decoded RGBA) each, with a 256 MiB aggregate budget
for decoded images and another for canvas allocations. JPEG decoder memory is
capped at 128 MiB. Embedded GLB validation decodes image payloads, checks image
buffer views and texture/material indices, and allows only up to three zero
bytes of PNG alignment padding after IEND.

The preserve-existing CLI proof now roundtrips asymmetric PNG and JPEG textures
through export and reimport, checks MIME/signature agreement and representative
orientation pixels, and verifies distinct texture assignments on two materials
with the same name. Producer identity and the game-ready dependency guard now
cover the shared image policy.

Local proof: app and test typechecks, ESLint, production-`any` guard, game-ready
dependency guard, frontend production build, entry-chunk check, context route
validation, and all 509 frontend unit tests across 92 files passed. The full
suite includes the PNG/JPEG CLI export/reimport proof.

## 2026-10-03 — Runtime cleanup and clean Git reproduction

Removed workspace-generated builds, installed dependencies, test output, stale
candidate/proof checkouts, Playwright captures, and one-off diagnostic output.
Local model inputs and `runtime-data/publish-paths.json` remain; the latter is
static publisher policy. Existing main-worktree edits were preserved. The
temporary reproduction checkout and its generated outputs were removed after
verification.

A fresh shallow checkout of upstream `main` at
`c7b5f3e7cdd7b46c816e6a4ac218cbc6ae941bdb` passed:

- `pwsh -NoProfile -File .\run.ps1 -Task setup` — exit 0.
- `pwsh -NoProfile -File .\run.ps1 -Task verify` — exit 0; project/context
  guards, lint, typechecks, production build, 500 frontend unit tests, and 10
  Rust tests passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye` — exit 0; 105/105
  browser tests passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey -NoGenEye` — exit 0; all
  five product journeys passed.
- `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke` — exit 0; optimized
  Windows executable built, 10 Rust boundary tests and 13 native IPC tests
  passed.

Setup reported six high-severity npm advisories. Its installed npm version
removed 15 `peer` metadata flags from the temporary lockfile without changing
resolved package versions; no dependency updates were applied.

## 2026-09-28 — Unified Rust verification and transition runtime proof

Moved Rust verification into `scripts/verify-rust.mjs`. The workspace's
`npm run verify:rust` and `run.ps1 -Task verify` now reach the same owner, which
preflights both crate manifests and runs formatting, Clippy, tests, and native
checks for `src-tauri` and `pose-contact`, plus the pose-contact wasm32 check.
Missing crates or Cargo and any failed check return a nonzero result. Regression
tests cover the full command plan, missing-crate handling, pose-contact test and
WASM failures, and the routing from both entrypoints.

Added `npm run transition:runtime-proof` as a separate release-qualification
command. It builds both transition artifacts before running browser parity and
emits JSON with the Git revision, pose-contact source-tree SHA-256, native and
WASM artifact hashes, and comparison result. The browser test consumes the
built artifacts; compile-only Rust verification remains separate.

Local proof on 2026-09-28: `pwsh -NoProfile -File .\run.ps1 -Task verify`
passed project-integrity (17 tests), context-bank validation (44 groups and 10
tests), launcher/process guards (11 tests), frontend unit tests (500), Rust
gate regressions (9), all 10 Tauri tests, and all 16 pose-contact tests. The
separate `npm.cmd run transition:runtime-proof` passed on Chromium
148.0.7778.96 with fingerprint `61931913f4cced0d`. Its source revision was
`c7b5f3e7cdd7b46c816e6a4ac218cbc6ae941bdb`; source-tree SHA-256 was
`18c9154e8a31935217d1f9cdc1e17303684c75f80beab7b85fef1a1deefc74fc`, native
artifact SHA-256 was
`2e0b3292d1d7535edb275761564b5a745b53da31eba449468277ad6a02545bc3`, and
WASM artifact SHA-256 was
`8e89d0dacef45bb13002b5f4c52c0400c7033c7294f78ab4c0da4faf7a458ccd`.

## 2026-09-25 — Portable pose-contact v1

Added `source/pose-contact`, a generic Rust library that corrects an evaluated
parent-first local-TRS pose for zero, one, or two calibrated support targets.
It returns the complete corrected pose and world joint orientations, bounds
shared pelvis correction, preserves segment lengths and bend-plane sign, and
reports reach, clamp, sole residual, and ground-height diagnostics. It owns no
contact schedule, anchor, root travel, clock, or persistence policy. V1 accepts
direct hip/knee/ankle chains with positive uniform local scale; two indexed
limb subtrees must be independent. Invalid topology, calibration, or numeric
input returns an explicit error.

Fixed the degenerate-pole fallback: when the target direction aligns with the
calibrated bend pole, the solver now reconstructs the pole from the target
direction and previous plane using the signed `pole × direction` convention.
A regression verifies the knee does not flip. A deterministic-output assertion
and a final diagnostics finite check also cover successful results.

The canonical `source/pose-contact/src/v1.rs` module was copied verbatim into an
ignored standalone consumer-shaped crate. Its copied SHA-256 matches the
canonical source: `9398bf533e50eb6a5fcaadc50a6e6b2594ab4ecfb1def4a2e96e67f275b8540c`.
Native and wasm32 builds executed the same four fixtures for root-pelvis
correction, zero-weight identity, partial rotated sole support, and an already
satisfied bent pose. All 548 numeric outputs matched exactly (maximum absolute
delta 0). The isolated crate passed formatting, Clippy, all ten integration
tests, and wasm32 compilation. The integrated `npm.cmd run verify:rust` from
`source` passed, including all ten Tauri tests, all ten pose-contact tests,
Clippy, formatting, native checks, and the wasm32 check. The standalone module
remains consumer-vendored; no receiving-game checkout or runtime policy was
changed.

`pwsh -NoProfile -File .\run.ps1 -Task context` passed with 17 project
integrity checks, ten context-bank tests, and 44 validated groups. No root
license/notice file or Cargo license declaration exists in this checkout;
`POSE_CONTACT.md` records source attribution while explicitly requiring license
confirmation before redistribution.

## 2026-09-25 — RustSMF v0.2 productization closeout

Completed the four v0.2 outcomes: Modern visual refresh, UI hierarchy, five
product journeys with regression guards, and Windows release/LTS evidence. The
Modern Lumen Alloy theme owns its neutral graphite, off-white, and restrained
brass palette; the shared stylesheet owns layout and behavior. The Modern
toolbar keeps file/product commands on row one and Model/Rig/Skin/Animate/Export
on row two, with camera/display controls in the viewport, one contextual drawer,
and a slim status region. Required CSS viewports were visually reviewed. The
intended Modern `loaded-smf-bone-flow` strict snapshot was updated; the Original
strict snapshot remains unchanged at SHA-256
`e5ee611a6b1b3fced0c152eacf42d4797fa084ab4f621476075297581a111846`.

The sequential journey command passed the retained hand-wave story and the four
new stories for SMF-to-GLB roundtrip, project edit/save/reopen continuity,
external-texture readiness with skinned/animated FBX roundtrip, and preservation
of dirty work through failed or canceled replacement. All 62 Pitfall Ledger
entries have stable `PL-001`–`PL-062` IDs and exact existing Guard files;
project integrity also checks palette ownership, Original selector scope, and
frontend/Cargo/Tauri version sync. Semantic Three.js rig, selection, and
diagnostic colors remain documented rendering exceptions.

The version was advanced to `0.2.0` across frontend, Cargo, and Tauri only after
the acceptance gate passed. The configured NSIS package is
`source/src-tauri/target/release/bundle/nsis/RustSMF_0.2.0_x64-setup.exe`,
SHA-256 `1512226323e76aa60e1591c1bdc0e968c5306e3699971168c2ceb27c811fb34f`.
This pass built and hashed the installer; it did not install or launch that
artifact. The desktop smoke used native IPC mocks, not real Windows OS dialogs.
Earlier attended Windows dialog acceptance remains recorded in the 2026-09-07
entry below; this pass did not repeat that manual journey.

Immediately before retirement, fresh `origin` heads matched the reviewed tips:
`main` `6be43c41d21b3677e1d00119d03ce04c6e7c4e8d`; Copilot integrity
`a4dac7631336e018c087d9bdfeb0b57bbdaa6cbf` (main ahead 112, branch unique 0);
Copilot review `ac2d06307b1f15efe6982b3b2af71265c0b30fdf` (105, 0); execute-plan
PR1 `fc17d7ffdc0f8f601611bc3b5d1a78ffe6faf55e` (109, 1); execute-plan PR2
`3c98f851c42c707e27d23a32f2cc369fcbc7b489` (109, 3). Pull refs #1 and #2
matched the Copilot branches and were confirmed merged; no pull refs or retention
dependency matched either execute-plan branch. Current `main` contains the
non-SMF-to-SMF conversion and application wiring, with broader exporter,
roundtrip, native, and browser coverage. The execute-plan tips' unique commits
were limited to test precision or already-integrated behavior. All four refs
were deleted with `--force-with-lease` pinned to those exact tips; a follow-up
`git ls-remote --heads` confirmed they are absent. No code was pushed.

Verification:

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed after the final
  screenshot-test changes; 17/17 project-integrity, 9/9 context-bank, 2/2
  synchronization, 2/2 process-ownership, 495/495 frontend unit, and 10/10 Rust
  tests; lint, both typechecks, production/dependency guards, build/chunk, and
  Rust checks passed. Context bank: 43 groups, 58.7 KiB default orientation,
  zero warnings.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 105/105 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey -NoGenEye`: 5/5 passed
  sequentially.
- `pwsh -NoProfile -File .\run.ps1 -Task test:visual-strict -NoGenEye`: 3/3
  passed; Original snapshot hash remained unchanged.
- `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke`: release executable,
  10/10 Rust tests, and 13/13 native IPC mock browser tests passed.
- `pwsh -NoProfile -File .\run.ps1 -Task package:windows`: built the 0.2.0 NSIS
  artifact at the path and SHA-256 above. No installer install/launch result is
  claimed.
- Closeout Summary Bank route check: `pwsh -NoProfile -File .\run.ps1 -Task context`
  passed 17/17 project-integrity and 9/9 context-bank tests. The
  default remains 43 groups and 58.7 KiB; the five-journey route now includes
  the four product specs and shared sidecar/interaction helpers, measures 97.2
  KiB under its 104 KiB cap, and has no skipped paths. The integrity route
  measures 71.4/80 KiB, the Pitfall Ledger route 179.7/192 KiB, and the theme
  route 195.0/200 KiB; all selected routes have no skipped paths.
- The six responsive viewport screenshots and the 1440x900 DPR 1.25 shell
  capture were reviewed; targeted checks passed 6/6 matrix cases and 1/1 DPR
  case. The Modern loaded-state snapshot SHA-256 is
  `8298475f4f0f1ac664cb4598b92cd847719d04c9f6145d7ca479c096b725170`.

### Selective publication proof

The Git blocker was whole-worktree staging in the publish helper, not branch
divergence. Added the explicit staged-only path/tree/base contract, preserving
partial-file owner edits and all existing default-mode safeguards. Failed pushes
retain one exact candidate commit for an idempotent retry; remote advancement
stops without a rebase. The selected batch excludes the unfinished bone-scale
retargeting implementation, its user documentation, and its mixed-file hunks.

An isolated Windows checkout verified candidate tree
`e07693f49e25b769c87cbe11dafcf61d4ac63b2c` on base `6be43c4`.
The app source subtree is `db2fe5179af7df9fd23e31f49488ee1402aeb9ab`.
Node 26.5.0, PowerShell 7.6.6, and Cargo 1.98.1 ran the following commands
sequentially through `pwsh -NoProfile -File ./run.ps1 -Task <task> -NoGenEye`:

- `verify`: exit 0; 17 integrity, 10 context, 9 Git safety, 2 process ownership,
  488 frontend unit, and 10 Rust tests passed, plus lint, typechecks, build,
  chunk/dependency guards, fmt, Clippy, and cargo check.
- `test:e2e`: exit 0, 105/105 passed.
- `test:journey`: exit 0, 5/5 sequential journeys passed.
- `test:visual-strict`: exit 0, 3/3 passed; no baselines changed.
- `desktop-smoke`: exit 0; unbundled release build, 10 Rust tests, and
  13 native IPC mock browser tests passed.
- `package:windows`: exit 0; the selected candidate installer is retained at
  `source/src-tauri/target/release/bundle/nsis/verified-main/RustSMF_0.2.0_x64-setup.exe`,
  SHA-256 `0574369d11dd3f6fe1f6c4edc63c5b29a4fb3c571c952b62514aaae115eed38b`.

The initial isolated check exposed CRLF-sensitive test matching and context
budget accounting. The launcher assertion now exercises LF and CRLF, and context
rendering normalizes line endings without rewriting sources or raising budgets.
The complete gate above passed after those fixes with ordinary Windows checkout
line endings. The selected bank validates 43 groups, 58.4 KiB default, no warnings.
All six responsive screenshots and the DPR 1.25 capture were reviewed again.

The earlier 495-test result and installer hash above describe the combined dirty
workspace; this 488-test candidate excludes owner retargeting work. Only this
evidence record and review prose changed after the release gate; final context
validation covers that documentation delta. Logs, the allowlist, preservation
receipt, and saved screenshots are retained under ignored
`runtime-data/selective-publish/`; the isolated proof checkout location is
recorded there. Installation and live OS-dialog acceptance were not repeated.

## 2026-09-23 — Rig-helper scale and DAE texture readiness

A real `Warrior Idle.dae` repro showed helper geometry covering most of the
viewport. Its root scale was 0.01 and average world-space bone spacing was
about 0.0011; the helper's fixed 0.1 world-unit minimum made transverse
geometry and joint markers much larger than the model. `ModernSkeletonHelper`
now sizes from measured world-space links and falls back to model bounds for
degenerate links. Its clickable metadata, scale-invariance, and bounds-fallback
tests now live beside the helper instead of inflating the SMF coordinate-loader
route.

The same DAE showed a project-autosave error because `ColladaLoader` starts
sidecar image loads asynchronously while `loadDAE` immediately released its
temporary resource URLs. Shared `textureImageReadiness.ts` now waits up to two
seconds for FBX/DAE image readiness and removes/reports unavailable maps before
mount or export. With the selected sidecar loaded, the repro mounted with 25
bones, one clip, and 3,330 vertices; its first autosave completed without the
GLTFExporter error. The browser had zero console errors and two warnings.

The current-state/user docs, external-resource pitfall, summary-bank routes,
and review snapshot were reconciled. The active backlog remains empty because
both repo-owned findings were implemented and verified; no new deferred work
was introduced.

Verification:

- `npx.cmd tsx --test src/utils/modernSkeletonHelper.test.ts src/utils/textureImageReadiness.test.ts src/loaders/dae.test.ts src/loaders/fbx.test.ts` from `source/frontend`: 13/13 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: project integrity 12/12, context-bank 9/9, 42 groups, 52.1 KiB default orientation, zero warnings.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 488/488 frontend unit tests, 10/10 Rust tests, lint, both typechecks, production/dependency guards, build/chunk checks, and repository safety gates.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 105/105 Chromium tests passed.

## 2026-09-23 — App-state documentation and progress-log consolidation

The root README and architecture ownership map now list the supported DAE/
Collada loader alongside the other model formats. The pitfall ledger review date
now reflects the DAE/FBX image-readiness update. The review snapshot was reduced
to current findings and durable limits; detailed completed narratives remain in
this history. Four closely related 2026-09-21 interim progress sections were
consolidated into one final record, preserving their completed contracts,
external-evidence boundary, and final verification without repeating stage-by-
stage backlog and test snapshots.

The root README's supported-format overview is now covered by a project-
integrity regression that reads the source-format registry, so new formats
cannot be added without updating the user-facing list. The repository remains
free of production stubs, unresolved relative imports/re-exports, and unresolved
Rust modules. The measured context bank has 42 valid groups and a 52.2 KiB
default route; no route changes or additional physical module split were
warranted.

The follow-up backlog and inbox sweep found no active tasks or architect/
research drop-ins; `docs/research-inbox/` contains only its policy indexes. The
source scan found no production TODO/FIXME/unimplemented stubs or skipped tests;
Rust `expect()` calls are confined to the test module. Existing model-authoring
guards and user guidance already cover animated-target rename/duplicate/delete,
so no speculative feature or backlog item was added.

The animated-target rename restriction is a deliberate safety contract, not an
implementation stub: object track names cannot be retargeted safely without
keeping base clips, edited clips, playback, and undo/redo in sync. The rejection
now explains the binding risk, and the Outliner test covers both direct and
hierarchy-qualified targets such as `Body/Armor.position` in
`source/frontend/src/utils/modelAuthoring.ts` and
`source/frontend/src/utils/modelAuthoring.test.ts`.

Verification:

- `pwsh -NoProfile -File .\run.ps1 -Task context`: 13/13 project-integrity,
  9/9 context-bank tests, 42 groups, 52.2 KiB default, zero warnings.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: 13/13 project-integrity,
  9/9 context-bank, 2/2 main-sync, 2/2 process-ownership, 488/488 frontend,
  and 10/10 Rust tests; lint, both typechecks, production/dependency guards,
  build, entry-chunk, and Rust checks passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 105/105
  Chromium tests passed in 56.5 seconds. Negative-path console diagnostics were
  asserted; Node also emitted non-blocking `DEP0205` and `NO_COLOR`/`FORCE_COLOR`
  runner warnings. After cleanup, ports 5173 and 1420 were clear and no process
  command line referenced this checkout.

## 2026-09-21 — Repository, deferred-contract, and acceptance closeout

The four repo-owned gaps identified during the same-day integrity and backlog
review are now closed. The source-workspace `verify` script includes the
game-ready dependency guard already enforced by `run.ps1`, with project-
integrity coverage locking the frontend script, workspace wrapper, and verify
composition. Lazy Tauri-client initialization shares one in-flight import and
clears rejected initialization so later calls can retry; direct tests cover
concurrent callers and retry.

The Animate quadratic option is explicitly metadata-only: SMF preserves the
setting while Three.js previews linearly, and the control explains the boundary.
SMF scene-object authoring controls are disabled with the source-owned reason;
the same-texture action is diagnostic-only and performs no UV or material
ownership mutation. Unit and browser coverage lock each contract.

Caller-owned humanoid skin/contact and receiving acceptance remains outside
RustSMF's completion boundary. The frozen review artifacts are hash-bound to
generation `50364735b61e4744bf486af660f9b60730dc746f642724af588d8171e681ea90`,
model `0c440cb5ca48f1546eaed133b2b066f5bfc6e70978050577db919950cde430a1`, and
profile `c58f2a04784e3e0e5eb35d5c6aaa1ddc16c101ca43321bcb2725c91bbadfea95`.
Their angular/source scope explicitly does not prove all-triangle/all-frame
self-intersection or receiving-game acceptance. Reopen only when fight-game-
study supplies an attended, hash-bound receipt identifying a reproducible
RustSMF defect, then add a bounded noncombat fixture and repository-owned test.

Evidence locations, all outside tracked application sources:

- `output/verification/review6-v8-body-review.md`
- `output/verification/review6-v8-body-range-report.json`
- `output/verification/review6-action-final-dispositions.json`
- `output/verification/review6-release-receipts.log` (capture log, not the
  missing attended receiving receipt)

RustSMF retains responsibility for the tested and reproducible tool behavior
and neutral fixtures. Fighter-specific appearance, pair spacing, and receiving
acceptance remain consumer-owned. The current TODO stays empty.

Verification for this final same-day state:

- `node scripts/verify-context-bank.mjs`: 42 groups, 53.5 KiB default
  orientation, zero warnings; `node --test scripts/context-bank.test.mjs`: 9/9.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: 12/12 project-integrity,
  9/9 context-bank, 2/2 main-sync, 2/2 process-ownership, 483/483 frontend,
  and 10/10 Rust tests; lint, typechecks, production guards, build/chunk, and
  Rust checks passed.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 105/105
  Chromium tests passed; runner-owned ports were clear after cleanup.
- `npm.cmd ls --workspaces --all --depth=0` and
  `npm.cmd audit --omit=optional --audit-level=low`: passed; zero vulnerabilities.

## 2026-09-20 - Supplied Mixamo pair source-inspection closeout

Completed the optional RustSMF-side visual/source acceptance for the two
user-supplied Mixamo Collada archives without modifying either original. The
animation-only archive `Ready Idle.zip` has SHA-256
`FBA1DDF25CBC61133FC44E675DD655263B96298BB77A06C2E0C35069277AE7B2` and
remains geometry-free. The with-skin archive `Ready Idle (1).zip` has SHA-256
`DB2AEEDC0D41FEDB371FBE64C11082ACB35BB28D6D0B6B10002B854B0C60F071` and
loaded as 33 bones, one 2.50-second clip, and 3,726 vertices.

Both extracted DAEs matched on Y-up, 0.010000 meter units, 28 animation
channels, 76 timing samples per channel, and the same joint IDs. Their matrix
output samples had equal cardinality and stayed within 4.9e-5 maximum absolute
numeric difference. The browser review covered the with-skin idle at start,
midpoint, and endpoint in single perspective and quad Top/3D/Front/Side views;
with the new reversible Display > Hide rig control, the shaded silhouette was
readable and no leg/torso deformation failure or self-clipping was observed.
The animation-only DAE loaded cleanly with one clip, zero bones, and zero
meshes. Browser console errors were zero; the two remaining warnings were
Three.js GLTFExporter type/material advisories from the existing internal
snapshot path, not load failures.

The viewport now exposes `Hide rig`/`Show rig` separately from `Rig fade`, and
`shell-model.spec.ts` covers both state transitions and canvas opacity telemetry.
This closes the supplied-pair RustSMF inspection condition only; it does not
approve a caller-owned game, retarget, contact, or reusable humanoid skin job.

Verification:

- `npm.cmd run build`, `npm.cmd run typecheck`, and `npm.cmd run lint` passed
  from `source/frontend`.
- `npm.cmd run test:e2e -- tests/shell-model.spec.ts --reporter=line` passed
  12/12 Chromium tests.
- Manual Chromium review loaded both extracted DAEs, inspected the complete
  2.50-second loop at start/mid/end in single and quad layouts, and reported
  zero browser errors.
- XML parity check passed for axes, units, joint IDs, channel count, and timing
  arrays; source archive hashes were re-read before this entry.

## 2026-09-20 - Project source-format registry parity

The repository-wide integrity pass found that `.rsproj` decoding used a stale
hand-maintained source-format allowlist. DAE is a supported model format, but a
project saved from a DAE model failed closed when reopened. Project validation
now reuses `MODEL_SOURCE_FORMATS`, and the focused codec regression round-trips
every supported source format. The user guide and current-state contract now
document that source-aware editing/export state survives project reopen; the
existing project-recovery context route already owned all affected files, so no
new summary-bank group was needed.

Focused verification:

- `npm.cmd run test:unit -- --test-name-pattern "project codec"` passed: 88
  tests across 86 discovered frontend unit-test files, including the new
  all-format round-trip regression.
- `npm.cmd run typecheck:test` passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context` passed with 42 groups, 52.4
  KiB default orientation, zero warnings, and 11/11 project plus 9/9
  context-bank tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify` passed with 480/480 frontend
  unit tests, 10/10 Rust tests, lint, both typechecks, production-`any`, build
  and entry-chunk checks, project/context integrity, main-sync and
  process-ownership guards, and the game-ready dependency guard.
- `npm.cmd run test:e2e -- tests/export-formats.spec.ts --reporter=line` passed
  all 17 Chromium format/project-flow tests.

## 2026-09-19 - Neutral game-ready CLI proof and caller-ownership boundary

Completed SMF-01 with a small caller-owned noncombat fixture. The new
`source/frontend/src/utils/gameReadyCli.test.ts` creates source/target GLBs with
two named motions (`Idle`, `Reach`), a caller-supplied manual map and explicit
retarget settings including a scoped direction-transfer constraint, then invokes
the actual `scripts/game-ready-cli.ts` through the repository's hoisted `tsx`
runtime. It verifies the saved generation's resolved mapping, sampled motion,
material repair and decoded embedded texture, clip names/durations, exact skin
indices/weights, re-imported target bones/tracks, provenance and immutable
manifest. It also runs the copied tool from a clean temporary Git workspace
whose root contains no fight-game-study or GaimEngine checkout. The CLI now
permits partial logical attachment maps for non-humanoid rigs while the mapping
utility remains strict by default for complete humanoid resolution and rejects
missing explicitly supplied overrides.

The same proof exercises malformed mapping, missing source clip and an
interrupted publication. Each failure leaves the prior current pointer,
published generation and caller input hashes unchanged. The ignored receipt
contains the concrete generation/model hashes and is written to
`source/frontend/test-results/game-ready-neutral/receipt.json`.
The targeted `source/frontend/scripts/check-game-ready-dependencies.mjs` guard
rejects undeclared fight-game-study/GaimEngine checkout references from the
game-ready production route and package manifests; `run.ps1 -Task verify` owns
that guard.

Verification for this implementation:

- `npm.cmd run check:game-ready-dependencies` passed.
- `npm.cmd run typecheck:test` and `npm.cmd run typecheck` passed.
- `npm.cmd run test:unit -- --test-name-pattern "neutral saved job runs through the CLI|logical attachments"` passed from `source/frontend`: 86 files discovered, 88 tests passed.
- Existing publication, job-schema and validation tests remained green in the
  focused run. `pwsh -NoProfile -File .\run.ps1 -Task context` passed with 42
  groups, 52.3 KiB default orientation, zero warnings, and 11/11 project plus
  9/9 context-bank tests. `pwsh -NoProfile -File .\run.ps1 -Task verify` passed
  with 479/479 frontend unit tests, 10/10 Rust tests, lint, both typechecks,
  production build/chunk checks, project/context integrity, main-sync and
  process-ownership guards, and the game-ready dependency guard.

The caller-ownership TODO is complete and removed from `TODO.md`. The remaining
active items are the reusable humanoid action-range/skin review and optional
supplied DAE visual/source acceptance; neither is a RustSMF consumer-ownership
condition.

## 2026-09-19 - Repository integrity, context routing, and browser contract reconciliation

Reconciled the current documentation and context routes with the shipped DAE
path and the load/orchestration test ownership. The focused orientation route
was measured at 52.6 KiB, so its cap moved from 52 KiB to 56 KiB while staying
well below the 256 KiB generation ceiling. Added the DAE unit test, store test
and README, and Vite ambient type declaration to their owning context groups.
The user guide now lists `.dae` in the primary supported-open flow.

The full browser run exposed one stale assertion that expected an FBX-style
`Loaded DAE:` prefix even though DAE intentionally uses the shared generic
`Loaded: <name> | bones | clips | verts` status contract. The assertion now
checks the shared contract; no product status behavior changed.

Verification completed on the local working tree:

- `node scripts/verify-context-bank.mjs` passed (41 groups, 52.6 KiB default).
- `node --test scripts/context-bank.test.mjs` passed (9 tests).
- `node scripts/verify-project-integrity.mjs` passed (253 frontend source/test files and 11 durable docs checked).
- `node --test scripts/project-integrity.test.mjs`, `node --test scripts/dev-process-ownership.test.mjs`, and `node --test scripts/git-main-safety.test.mjs` passed (11, 2, and 2 tests).
- Frontend lint coverage, ESLint, both typechecks, production-`any`, build,
  entry-chunk check, and unit tests passed; the unit runner discovered 85 files
  and passed 476 tests.
- `npm.cmd run test:e2e -- --reporter=line` passed all 104 Chromium tests.
- `npm.cmd run verify:rust` passed formatting, Clippy, 10 Rust tests, and cargo
  check.

No broken relative imports/re-exports, unresolved Rust modules, production
stubs, or source TODO comments were found. The three existing backlog items stay
active because they require external asset, neutral-fixture, or caller-owned
evidence.

## 2026-09-15 - Collada DAE import/export

Added a first-class DAE/Collada path across browser/native file selection, format
detection, the model loader barrel, toolbar export commands, and the generic
source-aware export flow. Import uses Three.js `ColladaLoader` with the existing
bounded sidecar bundle resolver. Export writes a 1.4.1 Y_UP visual scene with
materials, triangle geometry, skin controllers, inverse bind matrices, hierarchy,
and matrix animation channels. Before save, exported bytes are parsed again and
mesh/clip counts are checked; duplicate joint names, non-triangle geometry, and
zero-influence vertices fail safely. DAE image maps are intentionally not embedded;
GLB remains the texture-fidelity export path, and ZIP archives remain containers.

Verification completed on the local working tree:

- `npm.cmd --prefix source/frontend run typecheck` passed.
- `npm.cmd --prefix source/frontend run test:unit -- --test-name-pattern "modelFormat"` passed (89 tests discovered, 89 passed).
- `npm.cmd --prefix source/frontend run build` passed.
- Focused Chromium export test passed: generated skinned GLB -> DAE download ->
  browser re-import, preserving 2 bones and 1 clip.
- Read-only Chromium checks passed for the supplied archives: animation-only
  `Ready Idle.zip` DAE loaded as geometry-free, and with-skin `Ready Idle (1).zip`
  DAE loaded with a non-zero skeleton and animation clips. Measured archive hashes
  remain `FBA1DDF25CBC61133FC44E675DD655263B96298BB77A06C2E0C35069277AE7B2` and
  `DB2AEEDC0D41FEDB371FBE64C11082ACB35BB28D6D0B6B10002B854B0C60F071`.

The supplied pair still needs full-loop visual/self-clipping acceptance before it
can be selected as a production retarget source; that remains active in `TODO.md`.

The supplied with-skin archive was also reviewed in the app with local storage
cleared, at start/middle/end scrub points, in quad orthographic layout, and with
wireframe/rig/mesh display controls exercised. The run passed the load gate
(`Ready Idle.dae`, 33 bones, 1 clip, 3,726 reported vertices), but the source
still renders as a dense helper-only view without a trustworthy shaded silhouette;
the left-leg and self-clipping questions therefore remain unresolved. This is
recorded as an external asset-visual blocker, not an import success claim.

The DAE loader now computes missing vertex normals and reports that normalization
in its load summary; the focused geometry-normal unit test passes.

## 2026-09-14 - Repository integrity and acceptance-doc reconciliation

### Follow-up integrity and bounded sequence review

The import checker incorrectly accepted an explicit `./leaf.js` when only
`leaf/index.ts` existed. Removed that directory fallback; a regression preserves
valid extensionless indexes and explicit JavaScript-to-TypeScript substitution.
The focused integrity suite passed 11 tests. PowerShell 7
`run.ps1 -Task verify` passed on the local working tree: 475 frontend tests,
10 Rust tests, lint, both typechecks, build, process/Git-helper safety and context
checks. Log: `output/verification/review6/integrity-followup-verify.log`.
The context bank passed 40 groups with a 51.9 KiB default route before doc edits;
existing issue/solver/workflow groups cover all changed owners, so no route or
budget expansion was needed. No production TODO/FIXME/unimplemented markers or
broken relative imports were found; Rust expect calls in the scan were tests.

All 37 admitted e76de8f3 target quarter frame sheets were inspected for coarse
sequence/skin continuity. `output/verification/review6/role-visual-dispositions.md`
records exact role ranges, media pattern and all 34 retained flag counts. No new
within-clip defect was established at sheet resolution; attack4–7 wrist/helmet
occlusion remains unresolved. This does not establish normal-speed perception,
complete source/side review or all-mesh collision clearance. Prior sole-center
cast failure remains historical; current corrected special owns that evidence.
The receiving owner separately confirmed startWalk0 and walk4 cast-entry seams;
exact mirrored packets are required before authoring their explicit handoffs.
Start/stop acceptance tracking is consolidated into the receiving-transition
task instead of repeating an outdated start-shortlist task.

At session close the receiving owner supplied
`C:/DevStuff/fight-game-study/.artifacts/fighter-authoring/wolf-natural/review6-v29-unbanked-cast-packet.json`.
Four canonical controlled cases cover startIdleToWalk0 (sourceTarget entry7,
sample0) and ordinary walk4 (no sourceTarget), each in both mirrored facings.
Entry speed is 24.000000953674316, entry displacement is
0.045584896291355245 and final cumulative travel is 0.31909428949660423 model
units. Separate observed live paths contain collision-dependent travel and must
not replace canonical cases for baking. The closing-session instruction arrived
before any bake or new script/profile was created: e76de8f3 remains unchanged,
and both cast banks remain open. The owned role-review browser and sheet server
were closed; no RustSMF publication was requested by this coordination.

### Ground-cast support and interruption evidence

The action inventory independently bound 37 roles/1,073 tracks across the
transferred baseline, recorded stop-bank asset and model160bf28. Existing target
front/side loops remain reusable. The private action-sequence packet adds27
full Brawl/target side-and-quarter comparisons,764 output frame identities and32
retained flags; idle/aerialLanding account for the other two. Secondary jab/tilt
timing uses actual STEP sample identities. Captures are not blanket visual or
self-collision acceptance.

Grounded special16 exposed a sole-center diagnostic error: the rear toe supported
the pose despite its center marker being high. Actual foot geometry nevertheless
showed front-foot lift and rear-toe penetration absent from native SpecialN support.
Optional interval-local point/descendant and fixed authored patch contacts now
preserve animated ankle orientation through the existing solver and shared saved
job/profile path. Point residuals and actual mesh clearance are reported separately.

The private cast-entry-v29 candidate changes only ordinary special and appends
castFromStagedReverse0; 50 other clips/2,165 tracks, raw mesh, weights, binds,
materials and timing are preserved. Model SHA-256:
`e76de8f3aa0026aea986e8ced3b8cd13e69dd5a616d5c977b6c0e6d942c9a618`.
Fullcast mesh minimum improves from -0.0304373 to -0.000376665 model units;
release16 actual foot minima are within4.6e-8 of ground. The 16-sample startup
matches staged-reverse0 and corrected special16, with mirrored exported endpoint,
support and fixed-length proof. No release/event timing or specialAir changes.

Seven left/two right authored patch points describe toe/heel/edge support, including
one reviewed heel-rim deformation bound for vertex3398's shin blending. The patch
is fixed across frames, not a per-frame mesh-minimum fit. The original1mm clearance
threshold was not widened. Full before/after side/quarter sequences and11 boundary/
release/recovery snapshots live under ignored output/playwright; the private bank
and action-sequence-review manifests own exact paths. Receiving-game and exhaustive
appearance acceptance remain separate from these producer results.

Verification: `run.ps1 -Task verify` passed475 frontend tests,10 Rust tests,
lint, production/test typechecks, build and context. The focused contact/profile/
endpoint suite passed57 tests; the new browser profile import/export/invalid-patch
test passed. Replaying the prior V26 job produced byte-identical160bf28. The
private cast-entry-v29 selection manifest seals57 references. Capture servers
and browsers were stopped; no publication or Git mutation was performed.

The subsequent four-family V26 slice appended exact interrupted-stop and band
change candidates to model71882f23. Final model SHA-256 is
`160bf28e2a44933dbaaddccb05776f082cf1eb702e414487c1e7b18f6d651fa2`.
Incoming interrupted poses are stopFromWalk7/frame9 and stopFromWalk9/frame10,
both reversed into walk16; ordinary changes are walk12 to walkSlow45 and
walkSlow4 to walk18. Saved jobs/profiles preserve the exact mirrored packet
travel, 16-sample timing and explicit sourceTarget metadata without idle-pose
substitution. No new production code was needed. The ignored
`output/verification/review6/four-transitions-v26/selection.json` binds jobs,
profiles, contacts, source packets, exported proof and48 visual receipts;
`DECISION.md` owns replay and scoped visual observations.
Two complete CLI builds replayed byte-identically at all four stages. All 1,858
prior tracks and raw asset surfaces are preserved, bone-length delta is zero,
both-facing entry/exit position errors are below2.88e-8/1.41e-8 model units,
and per-plant drift below8.89e-8. Worst mesh minimum Y is -0.000704677. All16
poses in each clip were inspected front/side in both facings without obvious
wide splits, inversion or new self-intersection in those views. High-foot
landing and the long slow-to-fast stride remain normal-speed judgment points.
Eight normal-speed videos and32 boundary images are supplied, not receiving
appearance selection. Four exported proofs and34 focused tests passed; earlier
unchanged production verification is retained rather than relabeled as rerun.

A subsequent bounded staged reverse design authored intermediate idle-based
poses at frame 6/yaw90 and frame 10/yaw25, with alternating left/right/left/right
plants and four swings inside the unchanged 16-sample V25 contract. Candidate
`71882f23cec8e773f8d65b3905b45f7c6369f3c442f27fe68fcb4227670ce7f0`
is a review candidate, not a receiving selection. Saved `intermediatePoses`
and repeated non-overlapping descendant swing envelopes now run through shared
profile/job/CLI/frontend behavior. The latter removes a reproduced 0.02243
model-unit toe penetration from the incomplete extra-step envelope.
The completed candidate preserves all 1,774 tracks and raw asset surfaces;
bone-length delta is zero, both-facing entry/exit position errors are below
2.59e-8/9.89e-9, and per-plant drift below 5.94e-8. Mesh minimum Y is -0.00023173.
CLI replay is byte-identical. All 16 front/side poses were inspected: the earlier
lateral split is absent, but the crouched mid-turn lunge and final two-frame
foot lift remain normal-speed judgment points. Recording and boundaries are
bound by `output/verification/review6/staged-reverse-v25/selection.json`;
`DECISION.md` owns replay and limitations. Full verify passed 472 frontend and
10 Rust tests; 34 focused tests and the browser intermediate/yaw apply/export/
undo test passed. Accepted eight-entry assets remain unchanged. No duration
alternative, engine change, publication or additional motion search was made.

The V25 reverse-start investigation added optional bounded endpoint
`rootYawDegrees` through the shared job/profile/CLI/frontend workflow. It
preserves the prior-facing whole pose in the newly faced actor without changing
child offsets. Twelve exact 16-sample two-stance recipes were probed; exported
span12/landing6 and span9/landing4 trials were rejected for a conspicuous lateral
split during the turn. Numerical support alone did not justify selection.
`output/verification/review6/reverse-start-v25/DECISION.md` owns the specific
constraint and replay; `selection.json` is explicitly a rejection receipt.
Accepted model8f6e9eee and its sealed bank are unchanged. Diagnostic7092cf34
preserves all1,774 tracks and raw asset surfaces; both facing entry/exit errors
are below 3.00e-8/9.89e-9 model units, with zero bone-length drift. Repeated CLI
export is byte-identical. Full verify passed470 frontend/10 Rust tests;
32 focused tests and the browser endpoint-yaw apply/export/undo test passed.
This does not prove every16-sample turn impossible; the tested two-stance
recipe needs a different turn/footfall design before visual admission.

The subsequent three-band start slice appended `startIdleToWalkSlow`,
`startIdleToWalkMiddle` and `startIdleToWalk` to selected stop bank 4df8d3f7.
Final GLB SHA-256 is
`8f6e9eeec1f862b35bae597ef7f5bf520229c92a76235be91426b088acd30118`.
`output/verification/review6/start-bank-v23/selection.json` binds saved jobs,
path-free profiles, exact receiving trajectories, exported proof and 18 visual
receipts. `DECISION.md` owns replay commands and the bounded shortlist decision.
Only idle0/speed0 same-facing starts at sticks 8/26/80 are covered. All have
16 STEP samples at 60 Hz; sample15/tick17 resumes walking16 at tick18.
The receiving owner confirmed a further root step on exit, so saved envelopes
use negative entry displacement and positive next-step exit displacement.

Two three-stage CLI builds produced byte-identical models at each stage. All
1,522 stop-bank tracks and raw geometry/weights/binds/materials/images/topology
are preserved; bone-length delta is zero. Maximum entry/exit position error is
below 2.57e-8/1.17e-7 model units, rotation below 6.40e-6 degrees; support height
and planted drift are below 5.57e-8/1.03e-7. Minimum mesh Y by slow/middle/fast
is -0.000225458/-0.000225453/-0.000285476. All 48 STEP poses were inspected
front/side without obvious leg inversion or self-intersection in these views.
Fast frames7–10 retain a long trailing stance and frames14–15 close into the
deep walking16 swing bend. Normal-speed recordings are supplied, not treated
as receiving acceptance. Focused endpoint/swing/natural/job tests passed 30,
exit 0; final exported proof passed all three. No production solver changed.

The receiving game owner subsequently reported bounded V23 stop-bank acceptance
for model4df8d3f7/packagec34c724a: 347 native/WASM/JS ticks, 160 mirrored target
samples, actual-Three planted drift below 5.46e-7m and 28-bone endpoint step
below 4.42e-7m; 13,148 attachment samples at 30/60/120/144 Hz; and a 1,312-frame
CPU fight ending in KO with exact Windows real-time replay. Original37 motion
event tables and existing collision rows were preserved. The reported raw mesh
ground diagnostic reaches -0.003404m; this is not universal collision clearance.
Evidence is owned by the receiving game's private `review6-v23-*` reports.
Broader starts, band changes, interruptions, paired contact and action-loop skin
acceptance remain open rather than being implied by the bounded stop result.

The subsequent V21 producer slice baked a five-entry stop bank for exact walk
phases 0/2/7/9/29 at speed 24, using independently supplied mirrored 16-sample
receiving trajectories including entry displacement. Final GLB SHA-256 is
`4df8d3f7414a7f90fc050947f4d18646310c09e86e74fad47ba20966bb33836c`.
`output/verification/review6/stop-bank-v21/bank.json` owns five saved reproducible
jobs/path-free profiles and clip names `stopFromWalk0/2/7/9/29`; `DECISION.md`
owns the bounded visual decision and replay commands. The existing natural-return
controls remain unchanged: 16 STEP samples, walk-phase entry with displacement
compensation, idle16 exit, 0.15 pelvis bound, +0.1 height and 8/6 endpoint spans.
No production solver, baseline action, admitted timing, mesh or weight changed.

Two five-stage CLI runs produced identical model bytes at every phase. Final-bank
proof preserves all 1,102 baseline tracks and raw geometry/weights/binds/materials/
images/topology, with zero bone-length drift. Worst entry error is below 8.10e-8
position and 2.47e-5 degrees; exit below 1.50e-8 and 1.71e-6 degrees. Full-weight
support height is below 5.98e-8 and planted drift below 1.07e-7. Minimum mesh Y by
phase is -0.000689572/-0.000386312/-0.000205403/-0.000216694/-0.000227592;
these are explicit nonzero ground residuals. Mid-stop knee bend remains 63.90–65.07
degrees. All 16 poses per clip were inspected in front/side contact sheets with
no obvious self-clipping observed; phases 0/2 have the largest early landing from
their inherited raised rear foot. Full-sequence fixed framing replaced initially
cropped captures. Normal-speed walk-entry/stop/idle videos and boundary images
are hash-bound by `selection.json`. Receiving-game admission and final appearance
acceptance remain separate. Focused endpoint/swing/natural/job tests passed 30
tests; exported bank proof passed all five cases. Owned browser/server closed.

The subsequent bounded action review completed all 34 worst-component
dispositions against baseline 0c440 and unchanged profile c58f2a04. The replayable
`output/verification/review6/action-final-dispositions.mjs` emits
`output/verification/review6-action-final-dispositions.json`: each row records
native fractional frame, calibrated axes/reference, source/target geometry,
individual skin observation, and front/quarter full/joint capture hashes.
Seven model identities and 18 captures are bound to the report. All 14
elbow/knee component cases retain native segment bend within 1e-5 degrees.
DamageN2 LeftHand12 retains source/target axial roll -138.14/-138.12 degrees;
the visible cuff remains continuous and the optional half-share stays unselected.
DownStandU10 and rebound1 source/target ankle-to-toe bend measurements are
146.89/132.10 and 156.94/146.56 degrees respectively: the source already contains
deep recovery flexion. No target-only over-bend correction was justified by these
observations. No asset, track, limit, locomotion or transition bake changed.

All flags remain visible. Static worst-frame observations do not prove complete
loop or all-triangle collision freedom; full-loop skin acceptance stays in TODO.
The last capture page has two labeled rows; unlabeled lower framebuffer remnants
are excluded from evidence. Focused pose-range, CLI, forearm-twist and retarget
timing tests passed 13 tests, exit 0, recorded in
`output/verification/review6-action-final-focused.log`. The generator rechecked
all model/profile/capture identities and inventory coverage, exit 0.

Reviewed the local main working tree at base
`9a5d017f6485e669b9cc0416a9859e5f07531ebc`, preserving existing changes.
Two new regression tests first failed with missing expected exceptions:
swing foot validation accepted arrays/objects through string coercion, and
endpoint baking accepted shared irregular timestamps while resampling at 60 Hz.
The shared parsers now reject these cases before output, and a third regression
proves valid next-down float32 schedules remain unchanged. No new solver,
dependency, calibration limit or asset change was introduced.

Consolidated review.md into findings rather than another implementation history.
App State now links the existing fitted-rig contract instead of repeating its
command/receipt detail. Split the broad motion TODO into independently verifiable
action/skin, braking and receiving-game acceptance tasks, each with what, why,
where, when, how, done-when and verification fields. The optional Mixamo derivative
remains separately gated. The current baseline inventory is 34 components across
17 roles, not just the earlier 33 action-only components; idle RightForeArm is
included. Hash-bound numerical evidence is
`output/verification/review6-action-final-axis.json` for model
`0c440cb5ca48f1546eaed133b2b066f5bfc6e70978050577db919950cde430a1`
and profile `c58f2a04784e3e0e5eb35d5c6aaa1ddc16c101ca43321bcb2725c91bbadfea95`.
This inventory does not close per-component skin acceptance.

Verification used Node v26.5.0 and PowerShell 7.6.6:

- Focused endpoint/swing/job/profile/retarget tests passed 38 tests after the two
  fixes; the additional next-down case is included in the full gate below.
- `pwsh -NoProfile -File ./run.ps1 -Task verify` exited 0: 468 frontend tests,
  10 Rust tests, lint, typechecks, production build and repository guards passed.
  Log: `output/verification/integrity-20260914-verify.log`.
- After documentation edits, `pwsh -NoProfile -File ./run.ps1 -Task context`
  exited 0: 40 groups, 51.9 KiB default, zero warnings, 10 project-integrity tests
  and nine context tests. The initial expanded backlog exceeded 52 KiB; removing
  duplicate App State prose restored the existing budget without widening it.
  Log: `output/verification/integrity-20260914-context.log`.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye` exited 0:
  all 102 Chromium browser tests passed in 54.4 seconds, including format
  roundtrip, replacement/async lifecycle and retarget/comparison coverage.
  Log: `output/verification/integrity-20260914-browser.log`.
- Final `git diff --check`, context route validation and project-integrity
  validation passed after the documentation reconciliation.

Production-marker scans found only an actual UI placeholder attribute, not an
unfinished implementation. Rust expect calls occur in tests; relative frontend
imports/re-exports and module guards pass. These checks are not exhaustive
skin, third-party format or platform acceptance. No publication was performed.

## 2026-09-14 - Endpoint and anchor integrity evidence

Receiving-game proof subsequently verified both initial stop trials through 520
native/WASM/JS ticks and exact GFP3 admission/fallback, but actual-game visual
review rejected both 3593c6e0 and e15d260c for sharply folded knees and crowded
legs. Passing pins did not close motion acceptance.

An existing-controls-only follow-up produced generation 7a9c729c / model 2f063469
(`output/verification/review6/runbrake-natural-return`). The job retains 16 travel
samples and the same stance handoff, raises the raw hip target by 0.1 within the
unchanged 0.15 correction bound, expands entry/exit envelopes to 8/6 samples,
reduces swing lift to 0.015 and lateral arc to 0.04. No engine API, role, travel,
fallback frame or production code changed in this follow-up. Maximum knee bend
over samples 4–12 falls to 64.38 degrees. Front/side inspected frames are materially
less compressed; actual-game visual acceptance remains pending.

Fresh exported-asset proof retains 1,102 carried tracks and raw structure exactly,
zero bone-length drift, endpoint position residual below 1.5e-8 and rotation below
3e-6 degrees, support height below 5.1e-8 and planted drift below 9.8e-8. Minimum
mesh Y is -0.000227592, explicitly retained rather than labeled zero penetration.
All 16 frames' joint/sole proof is in
`output/verification/review6-stop-natural-all-joints-feet.jsonl`; normal-speed
recording is `output/playwright/stop-natural-entry-front-side-normal.webm`.
Prior full code gates remain applicable; the follow-up changed only ignored jobs,
diagnostics and this evidence record.

Subsequent authorized stance-handoff work fixed partial-contact budget coupling:
the raw shared pelvis bound is no longer reduced merely by an incoming half-weight
foot while another foot is fully planted. Added shared, strictly parsed offline
swing trajectories, finite lift/lateral arcs, bounded travel timing, optional toe
descendant rotation envelopes and explicit swing reach diagnostics. Unit tests
cover bounded/malformed input, endpoint preservation, signed travel, profile
roundtrip, actual-core determinism and mixed contact weights. Final verify passed
465 frontend and 10 Rust tests plus build/type/lint/context gates; log:
`output/verification/review6-swing-final-verify.log`.
The final browser gate passed all 102 tests in one minute, exit zero; log:
`output/verification/review6-swing-final-browser.log`. Context validation passed
40 groups with zero warnings; the default pack is 51.7 KiB.

Left support 0–2 and right landing at 3 make the same 16-sample braking trajectory
feasible within the original 0.15 pelvis bound. No gameplay velocity, role or
event was changed. Contact shortlist 6a692f0b / model 3593c6e0 retains all 1,102
carried tracks and raw asset structure, with zero bone-length drift, sole drift
below 5.4e-8 and minimum mesh Y -0.000226788. Upright/lateral shortlist 9000e68e /
model e15d260c retains the same preservation, sole drift below 6.2e-8 and minimum
mesh Y -0.000229641. Both match walk29 entry and idle16 exit; swing reach residuals
are below 1e-15. Mesh minima are explicit residuals, not zero-penetration claims.

Normal-speed front/side entry-stop-idle recordings and exact-frame captures are
under `output/playwright/stop-entry-front-side-normal.webm` and
`output/playwright/stop-upright-entry-front-side-normal.webm`. All 16 frames' 28
joint poses and both soles, including airborne feet, are recorded in
`output/verification/review6-stop-contact-all-joints-feet.jsonl` and
`output/verification/review6-stop-upright-all-joints-feet.jsonl`. Static visual
review favors the upright variant's less crowded mid-stop knee silhouette, but
its high-knee settling and receiving-game playback remain unaccepted. Switchable
comparison controls preserve 6a as the visual baseline. The receiving-game owner
is testing the exact walk29/speed24/same-facing admission only.

Integrity closeout on local main at base `9a5d017f` passed
`pwsh -NoProfile -File ./run.ps1 -Task verify` (463 frontend tests, 10 Rust
tests, typechecks, lint, build and context gates) and
`pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye` (102 tests, 56.7s).
Final context validation checked 249 frontend source/test files and 11 durable
docs; all nine context tests passed. Commands exited zero. Logs:
`output/verification/review6-integrity-final.log`,
`output/verification/review6-integrity-browser.log` and
`output/verification/review6-integrity-context.log`. Added future-anchor signed
travel and invalid-interval regressions; the owned source preview PID was stopped.
Changes remain local and uncommitted; no publication was performed.

Added offline endpoint envelopes and explicit pre-contact anchor frames through
the shared job/profile/core path. The anchored stop diagnostic (generation
a2147615, model 2419f652) preserves all 1,102 carried tracks, raw asset structure
and bone lengths. Entry walk29 and exit idle16 positional residuals are below
2.18e-8 model units; angular residuals are below 3.42e-6 degrees.

The candidate is NOT accepted: its proof fails with maximum support height
0.061273, planted drift 0.243986 and minimum mesh height -0.085144 model units.
These are not baseline-scale shoe residuals and must not be hidden by widening
tolerances. Evidence: `output/verification/review6-runbrake-anchor-proof.jsonl`
(first line is the report; subsequent lines contain the failing assertion).
Matching endpoints does not establish a valid path between them. The existing
fighter acceptance item remains open; baseline 0c440 is unchanged.

Follow-up in-memory feasibility checks isolated the failure: left full-weight
support frames 3–11 exceed the 0.392777 model-unit maximum leg reach (segment
lengths 0.185030 and 0.208120 at five-degree minimum bend). At frame 11 the
corrected hip still requests 0.636762 reach. The incoming half-weight right
contact also halves the shared pelvis budget to 0.075. Existing diagnostics
correctly report nine clamped left samples and unreachable support. Penetrating
vertices belong to the swinging right shoe early and left shoe at frame 13.
Eight bounded parameter checks retain endpoints; increasing correction to 0.8
fixes sole drift but leaves mesh minima between -0.109393 and -0.069806.
No new asset was published. Evidence: `output/verification/review6-stop-feasibility.jsonl`.
An earlier stance handoff or revised settling/root path requires receiving-game
coordination; fixed sole points alone do not constrain swing-shoe geometry.

## 2026-09-14 - Sampled root travel and separate stop diagnostic

Implemented optional `naturalMotion.rootTravelSamples` through shared saved-job,
portable-profile and CLI/frontend validation. Cumulative source-clip-keyed
translations compensate displacement since contact entry, with zero-origin,
finite/bounded tuple, exact 60 Hz STEP coverage, constant-travel exclusion and
non-wrapping guards. Legacy omission preserves serialization; a matching constant
trajectory produces exact legacy animation values. Nonlinear deceleration,
invalid samples, interval offsets, profile roundtrip and actual core coverage
regressions pass. Full `run.ps1 -Task verify` passed: 459 frontend tests, 10 Rust
tests, context, lint/typechecks, production build and Rust gates; log:
`output/verification/review6-travel-verify.log`.
The independent browser gate passed all 101 tests in 54.9 seconds; log:
`output/verification/review6-travel-browser.log`. Final context checks pass.

Extracted native RunBrake through the existing pinned x86 Brawl path into fresh
ignored output. The adapter verified 63 bones with maximum native matrix error
1.47e-6. Source frames 1–23 were retimed to 16 output samples. The separate
stopDiagnostic asset (generation 7d9790b0, model 6d477eb5) matches recorded
intra-clip travel at ticks 481–496; the first 22.5000009537 game-unit movement
into sample zero is separately recorded as 0.04558489629 target model units.
Its 1,102 carried tracks and raw geometry/weights/binds/materials/images remain
exact; pre-existing duplicate non-joint name normalization remains documented.

This trial is NOT transition-ready. Planted sole-point height and drift are below
4.4e-8 model units, yet full skinned mesh minimum height reaches -0.05006. Entry
against walk pose 29, including first-tick translation, differs by up to 0.59644
model units and 120.69 degrees; terminal against actual fallback idle pose 16
differs by 0.17280 and 48.14 degrees. Idle pose 15 is also mismatched. Source
entry phase, per-bone differences, exact travel, contact rows and raw proof are
in `output/verification/review6-runbrake-proof.jsonl` and the saved ignored jobs.
Contact support cannot replace offline endpoint/whole-shoe clearance authoring.
The game owns the still-unselected transition contract; model 0c440, its roles,
events and turn/start schedule are unchanged.

## 2026-09-14 - Integrity reconciliation and opt-in wrist allocation

Completed the shared `clipForearmTwist` saved-job/profile path and added five
focused tests covering mirrored geometry, palm-world preservation, quaternion
antipodes/winding, transactional invalid-input rejection, strict profile parsing
and actual retarget integration. Invalid reference quaternions now fail closed.
The browser test covers incompatible-policy errors, profile export, application
and undo. No automatic clamping, range widening or collision correction is added.

The damageN2 frame-12 anatomical wrist twist is about -138.14 degrees natively
and -138.12 in Wolf; the saved-reference measurement is -146.90. Source fidelity
does not settle deformation quality. DamageHi2 frame 0 also concentrates source
wrist twist; specialAir frame 30 is primarily a swing concern and was not changed.
The fresh damageN2-only half-share candidate (generation 4b945907, model e9d4b943)
is private and not visually accepted. Its 25-frame proof preserves 1,073 unrelated
tracks exactly; maximum bone-position error is 2.71e-8 model units and non-forearm
world rotation error 8.88e-6 degrees. Raw geometry, weights, binds, textures,
materials and topology match. Nine existing duplicate non-joint wrapper names
are uniquified by import; exact metadata-name identity is not claimed. At frame
12, 396 forearm-influenced vertices change, at most 0.05775 model units; vertices
without that influence differ by at most 1.82e-8. This cannot separate fighters.
Evidence: `output/verification/review6-wrist-preservation.log` and
`output/verification/review6-wrist-basis-audit.jsonl`.

Fixed front/side/quad captures show the expected cuff/forearm surface change at
damageN2 frame 12 and adjacent frames, without a clear visual-quality preference.
Keep the half-share asset separate; do not promote it into the game's independent
contact candidate. The bounded inspection and limitations are recorded in
`output/verification/review6/wrist-visual-decision.md`; still frames do not accept
full-loop self-intersection or paired-fighter clearance.

Reconciled APP_STATE, review and TODO with the corrected comparison-seek evidence
and remaining skin/contact acceptance. Completed work remains here rather than
duplicated task lists. Added the wrist module/tests to the profile context route;
split natural-motion leaf solving from the over-budget retargeting route without
raising budgets. Context now has 39 groups, a 50.5 KiB default and zero warnings.

Verification on local main based on 9a5d017f (uncommitted working diff), Node
26.5.0 / PowerShell 7: `run.ps1 -Task verify` passed 456 frontend tests, 10 Rust
tests, lint, typechecks, build, Rust fmt/clippy/check and synchronization guards;
its initial aggregate exit was nonzero solely for the context route budget.
After the route split, `run.ps1 -Task context` passed, including document/TODO,
relative-import and Rust-module checks. The initial browser run passed 100 tests
and rejected the new fixture's missing rotation track; correcting that fixture
made all five saved-profile browser tests pass. Final lint and test typechecking
also pass. Logs: `output/verification/review6-integrity-latest-verify.log`,
`output/verification/review6-integrity-latest-context.log`, and
`output/verification/review6-wrist-browser-focused.log`. The final full
`run.ps1 -Task test:e2e -NoGenEye` passed all 101 browser tests in 54.0 seconds,
exit 0 (`output/verification/review6-integrity-final-browser.log`).
No secrets, publication, gameplay events or frozen assets changed.

## 2026-09-14 - Comparison terminal-frame seek repair

The receiving game found identical mesh pixels in tilt side-view frame 7/8
captures despite changed controls. Sampling the terminal frame had left Three's
LoopOnce action paused; subsequent explicit seeks updated the receipt but not
the pose. `applyPose` now resumes the action before setting mixer time. A decoded
canvas-pixel regression failed before the fix and passes afterward, including
terminal-to-earlier seeks in front, side and quad views. All seven comparison
browser tests, lint and test typechecking pass. Log:
`output/verification/review6-preview-seek-browser.log`.

Earlier `tilt-landmark-facing*` capture batches are superseded as visual proof.
The 52 corrected `tilt-seek-fixed-facing*` images retain the frozen 50364735
generation/model 0c440cb5. Frame 7/8 differences below the first 100 image rows
are verified in both views/facings, including 67,695 changed candidate-region
pixels for facing +1 side. Evidence:
`output/verification/review6-tilt-seek-fixed-pixels.jsonl`. Controls or requested
frame receipts alone are not proof that the displayed mesh reached that pose.
No retarget, gameplay event, frozen asset or publication changed in this repair;
live gameplay visual acceptance remains separate.

## 2026-09-13 - Repository integrity and GLB roundtrip identity

### Action calibration and authored weight preservation follow-up

Reviewed all 33 remaining action range groups against native Brawl, raw transfer
and conditioned output. Private per-group dispositions are retained in
`output/verification/review6-action-dispositions.json`; flags remain visible.
Mapped native hinge geometry explains the apparent elbow/knee axis flags; this
does not establish whole-mesh collision freedom. Native SpecialN/SpecialAirN
cast with LHandN, not RHandN, at output frame 16. The receiving game owns that
attachment correction and transition/facing acceptance.

Added optional shared job/profile `rootMotionScale` and
`directionAlignmentBones` calibration controls with strict validation. Mapping
the rebound toes can now preserve the prior root scale and alignment constraints
without adding ankle alignment. Rejected broader alignment experiments remain
private diagnostics. The final toe-only derivative (generation a8c98147, model
025a1e78) changes only two rebound toe quaternion tracks; all 1,100 other tracks,
including 116 locomotion tracks, remain exact. Front/side, both-facing frame
comparisons favor source forefoot articulation over the prior flattened toe;
continuous receiving-game visual acceptance remains a separate requirement.

Strict receiving caught 16 changed raw WEIGHTS_0 components (maximum 1.1642e-10)
from Three's unconditional load-time normalization. The loader now snapshots
authored weight accessors before mesh construction and restores valid unit-weight
attributes (finite components in [0,1], sum within 1e-6); malformed weights retain
Three's repair. Three-cycle regression coverage proves both paths. The regenerated
candidate has exact raw and loaded weights, geometry, binds, materials and embedded
textures. Saved normalized jobs replay to the same model SHA-256. Report-only
runtime UUIDs still vary between runs, so immutable generation IDs are not a
model determinism claim. Evidence lives in
`output/verification/review6-toe-only-{raw-weight-proof,preserved-proof}.json`
and `review6-preserved-replay{,-repeat}.log`.

Browser verification exposed a scale-fixture measurement race: the test paused
after hiding the playback controls. It now resets both animated fixtures to exact
frame zero before comparison. A one-pixel lower coverage-bound allowance accounts
for a fractional raster boundary; scale parity tolerances are unchanged. Three
consecutive focused runs pass. After the loader fix, `run.ps1 -Task verify`
passed 451 frontend tests, 10 Rust tests, lint, typechecks, build and Rust gates;
its context gate alone failed because the orientation pack exceeded 52 KiB.
Removed the redundant developer-doc index from default routing, without deleting
the document or raising the budget. `run.ps1 -Task context` then passed, exit 0.
`run.ps1 -Task test:e2e -NoGenEye` passed 99 browser tests in 59.9 seconds, exit 0.
Logs: `output/verification/review6-preserved-{verify,browser}.log` and
`output/verification/review6-final-context.log`. No commit or push was performed.
The receiving game independently reports a8c981/025a1e78 passing 1,733 grid/end
samples, 1,102 tracks and exact loaded geometry/skin/bind/material/image checks;
maximum bone-length error is 4.22e-8 and replacement weight error is zero.
Live fight acceptance remains with the game owner; no further pose changes are
part of this frozen handoff.

Confirmed repeated skinned GLB load/export growth: a four-node fixture became six
nodes in one pass. Reused the loaded scene envelope and Three's scene-export path
without reparenting source objects, removing the synthetic-root construction and
duplicated static/skinned return paths. Four repeated skinned and three static
cycles now retain topology, skin/inverse-bind data, animation and scene metadata.
Authored AuxScene/GLB_Root names are not flattening heuristics; transformed and
animated scene roots remain real nodes. Existing accumulated wrappers stay intact.

A matrix-only transform with stale TRS components was silently dropped when
exporting animation. The shared exporter now rejects that unsupported combination
with an actionable message; non-animated matrix export and ordinary root motion
remain covered. The initial regression and follow-up proof are retained in
`output/verification/integrity-wrapper-{before,after}.log` and
`integrity-root-matrix.log`. Eight focused GLB/project tests pass.

No production TODO/FIXME/stub marker was found in frontend/Rust source; inspected
Rust expect calls belong to tests. Autosave and FBX timing paths retain owned
cleanup and bounded waits. Relative frontend import/re-export and Rust module
checks pass. Current docs now describe the export boundary, history owns completed
work, and existing TODOs keep explicit what/why/where/when/how/done/verification.
Added a focused GLB identity context route, removing those files from the broad
export pack rather than increasing its budget. No asset, dependency, credential,
branch or remote changes are part of this local integrity pass.

Verification on PowerShell 7.6.6 / Node 26.5.0 / Rust 1.98.1, source 9a5d017 plus
the local reviewed diff: `run.ps1 -Task verify` passes 447 frontend tests, 10 Rust
tests, lint, app/test typechecks, build, fmt/clippy/check and repository guards.
`run.ps1 -Task test:e2e -NoGenEye` passes 99 browser tests in 53.7 seconds. Both
exit 0; logs: `output/verification/integrity-final-{verify,browser}.log`.
Context validation passes 38 groups, 51.9 KiB defaults, no warnings.

A private 10f3645b-model geometry-only diagnostic retains 61 nodes, 28 bones and
38 clips across three cycles. Geometry, inverse-bind and animation arrays remain
identical; Three's existing load-time skin-weight normalization produces at most
1.1642e-10 measured weight drift. Node has no canvas encoder, so this diagnostic
excludes texture/material proof; the full browser gate owns textured exports.
Receipt: `output/verification/integrity-actual-cycles.log`. No input model was
rewritten and no generated asset is tracked. Full fighter visual acceptance and
the optional supported-format Mixamo derivative remain the existing gated work.

## 2026-09-13 - Normalized saved-job replay follow-up

The receiving game reported that generated jobs could not replay: omitted
targetChainCurls normalized to an empty array, which the same parser rejected.
Explicit empty arrays now mean no curl corrections; malformed entries retain
their validation. Removed the frontend-only workaround that dropped empty curls.
The regression failed before the fix and 13 focused job/profile tests pass after.
The private b07ff5ba job re-parses identically and imports/roundtrips as a path-free
frontend profile. No input assets were modified. SHA-verified model 9d83294a
independently reproduces the reported tilt, downBounceD and downStandU range flags
at exact output frames. These require a separately reviewed synthesis design;
this replay repair does not clamp rotations or change detection thresholds.
Receipts: `output/verification/review6-replay-{before,after,candidate}.log`.
The full replay verification gate passed, exit 0 (440 frontend units and 10 Rust
tests), before the separately authorized neck/head synthesis slice below.
This follow-up is local-only and has no commit/push authorization.

The game owner then authorized per-clip neck/head redistribution under existing
calibrated limits. Added a bounded two-joint solver, strict shared job/profile
schema, pre-contact integration, correction/residual reports and mirrored,
antipodal, seam, impossible-intent and unrelated-track tests. Initial generation
8c88c0e / model 10d584d5 clears the re-imported tilt/downBounceD neck/head flags,
leaves downStandU unchanged, and retains the reported elbow/ankle flags. It is a
frozen comparison, not final acceptance. The game also reported repeated identity
ancestor wrappers across GLB passes; total node count alone does not prove a rig
change. Wrapper cleanup is outside this neck/head slice.

Final candidate generation 10f3645b / model 3b25eac1 preserves 38 clip identities,
all timestamps, 1,096 unrelated tracks exactly, and geometry/skin/inverse-bind
arrays. Exact-frame re-import comparison limits head-world drift to 0.000007041
degrees. Tilt retains only its two ankle-twist flags, downBounceD has none, and
downStandU retains its elbow/knee/ankle flags. Normalized-job/profile replay passes.
The 99-test browser gate passes (56.8 seconds, exit 0), including a generated
three-bone source rejected before synthesis and accepted/undoable afterward.
The first full gate passed 444 frontend and 10 Rust tests plus code checks;
two context packs exceeded budget after fixture growth. Removed duplicated
generic fixture loading from the archived combined browser and fitted-rig routes.
No route budget was raised. Receipts: `output/verification/review6-neck-` logs
for tests, verify, browser, preservation, final-reimport and final-candidate.
Final `run.ps1 -Task verify` passed, exit 0, with 444 frontend tests, 10 Rust
tests and all repository gates; receipt: `review6-neck-final-verify.log` in that
directory. Context validation reports 37 groups, 51.9 KiB default, zero warnings.
App/test/preview processes exited; Codex tooling and game-owned sessions remain.

## 2026-09-13 - Review6 timing, contact and reference closeout

Fixed exact output-frame mapping before float32 source evaluation. Regressions
exercise the real retargeter at the 62-frame/two-cycle boundary, nonuniform
landmark holds and adjacent STEP keys while preserving next-down output times.
Natural contacts now accept independent ramp overrides and explicit terminal
plant continuity into the same-foot opening pin. Tests cover root-relative
travel, loop position/orientation, malformed intervals and protected solved legs.
Optional local reference calibration preserves animated quaternion deltas rather
than freezing wrists or widening limits; strict profile import/export/reapply
uses the shared parser. Sparse quaternion arrays now fail validation.

Private slow-v1 failed its seam check (0.128 m). Slow-v2 generation d1cc48f6,
model cdb08091, passed 91 exact-frame receiver samples with zero unsupported or
penetrating samples; maximum endpoint displacement was 0.000125 m. The game
owner's 1x front/side playback confirmed improved frame-22 support with retained
swing, not full fighter acceptance. Jab-reference-v1 generation 5efc4a88, model
50a47e2a, passed 19 samples/17 joints with unchanged angular limits after measured
bind-to-idle wrist correction. These immutable outputs predate final producer
validation edits and remain diagnostic comparisons, not a final receiving recipe.
Middle/fast, other actions, coherent final metadata and moving-host acceptance
remain in TODO. No private model, job, screenshot or video is published.

Closeout proof on Windows/PowerShell 7, Node 26.5.0 and Rust 1.98.1, based on
5b120ae plus this reviewed source diff: 41 focused tests passed. The first
`run.ps1 -Task verify` passed 439 frontend tests, 10 Rust tests, lint, both
typechecks, production build, Rust fmt/clippy/check and integrity checks; only
the default context budget failed (52.4/52 KiB). Removed duplicated documentation
routing instead of raising the budget. `run.ps1 -Task context` then passed:
37 groups, 51.9 KiB default, zero warnings. Logs are under
`output/verification/review6-closeout-{focused,verify,context,browser}.log`.
The complete browser gate (`run.ps1 -Task test:e2e -NoGenEye`) passed all 98 tests
in 54.8 seconds, exit 0, including calibrated profile export/reapply/undo.
No RustSMF-owned app/test/preview PID remained afterward. Codex tool processes
and the game owner's independent frozen-artifact comparison session were preserved.
Final `run.ps1 -Task verify` passed, exit 0, after the context repair; receipt:
`output/verification/review6-closeout-final-verify.log`. Closing-session review
authorizes guarded main publication of application code, not fighter acceptance.

## 2026-09-13 — Ankle heading follow-up after d86718d

The game user's explicit feet/ankles review found an orientation conflict:
the jab pelvis turns about 86 degrees while the contact correction held both
feet at their neutral world headings. This produced about 99-degree ankle
twist/swing relative to calibration. Added opt-in contact animated-heading
orientation through the shared job/profile/core; defaults remain unchanged.
Mapped toes inherit the corrected foot, while planted contacts retain entry yaw.

Jab generation 0d7ba7bb / model 63543c3c has no ankle flags in 19 samples with
unchanged limits; the right wrist still flags. Four-locomotion generation
f055c36b / model ef3befba has no ankle flags and passes 234 planted samples
(maximum sole drift 1.024e-7 m). Front/side/bones-on game captures show the
specific ankle correction. Slow-walk support gaps, remaining damage/tilt ranges,
and full fight visual acceptance remain open; these are diagnostic candidates.

`pwsh -NoProfile -File ./run.ps1 -Task verify` passes 430 frontend units,
10 Rust tests and the repository gates. Three retarget-profile browser tests
pass after the build, sequentially. Focused tests cover mirrored/rotated heading,
quaternion antipodes, singular fallback, and plane-following versus planted
entry heading. Logs: output/verification/review5-ankle-{verify,browser,types,lint}.log.
Closing-session review authorizes this follow-up for guarded main publication.
Fresh focused natural-retarget, retarget-core and job-parser tests pass; the
unchanged code retains the full verification and three-browser proof above.
Receipt: `output/verification/ankle-closeout-tests.log`. No RustSMF-owned app,
preview or test processes remained at closeout; game process cleanup belongs to
the concurrently closing game task.

## 2026-09-13 - Integrity and source-format review

Closing-session review authorized publication of this verified application snapshot
on main using the guarded helper. Fighter visual/contact acceptance and Mixamo
conversion validation remain explicitly open; publication does not accept private
fighter assets. The unchanged code retains the 429-unit/98-browser evidence below.

Consolidated completed review narratives here and replaced the obsolete source-choice
backlog with selected-Brawl acceptance and optional Mixamo source validation. Brawl
rest-reference selection does not accept later candidates: the game owner reports
rejected leg appearance, unresolved ankle/torso angular flags and changing-speed
contact coverage. Its standalone scan of 38 clips flagged 36 clips/167 issue groups;
the source idle passed. These are game-owner diagnostics, not independently repeated
visual acceptance in this audit. Explicit clip replacement, visual phase landmarks,
shared-pelvis contacts, mapped toe correction and calibrated body-range review are
local implementation work; their reusable contract is in HUMANOID_POSE_REVIEW.md.

Inspected the supplied archives without extracting or changing them: Ready Idle.zip
contains one 410,525-byte DAE with 33 joints, 28 channels and no geometry/controllers;
Ready Idle (1).zip contains one 515,863-byte DAE with the same joint/channel counts,
one geometry and one skin controller. Both declare Y_UP. This confirms the
without/with-skin distinction, not playback or conversion fidelity. DAE and ZIP
are absent from supported model extensions; added an explicit format regression
and user guidance rather than claiming compatibility.

Fixed an invalid CP1252 apostrophe byte in APP_STATE.md and added a fatal UTF-8
durable-document check with malformed/valid Unicode regressions. Narrowed load/editor
context routing by removing store-specific tests/prose and removed the broad app-state
document from the external-resource issue pack; implementations and direct tests remain.
Added a focused pose-review route without private artifacts or higher generation caps.

Baseline verification at HEAD d99074a plus the existing dirty working tree:

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: application gates passed, including
  427 frontend units, 10 Rust tests, lint, both typechecks, build and Rust checks;
  overall nonzero because load/editor context expanded to 186.1 KiB over 186 KiB.
  Log: `output/verification/integrity-20260913.log`.
- Focused model-format regression passed. Follow-up context checks include the new
  encoding regression; final results are recorded below after code-owner handoff.

Final local gate after the code owner completed CLI identity/output hardening:

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; 429 frontend units,
  10 Rust tests, 10 project-integrity tests, 9 context tests and both synchronization
  and process-ownership suites passed, along with lint/type/build/Rust checks.
  Log: `output/verification/integrity-final-20260913.log`.
- Context: 37 groups, 51.4 KiB default pack, zero warnings. New CLI tests exercise
  exit 0/1/2, raw/loaded identity ambiguity, external-resource refusal, existing-output
  preservation and deterministic terminal-inclusive reports.
- Runtime: Node v26.5.0, PowerShell 7.6.6, rustc 1.98.1 on Windows. Source identity
  remains d99074a plus local reviewed changes; no commit or push was requested.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: final exit 0,
  98/98 passed in 53.5 seconds. Log: `output/verification/integrity-browser-serial-20260913.log`.
  The first run passed 94/98; four initial tests could not mount the app and reported
  asset 404s while the two gates' production builds overlapped. Running browser tests
  after verify completed passed every case without code/assertion changes. The test
  contract now requires sequential gates sharing the same production output.
- Final context and diff checks passed. This is local application/integrity proof,
  not new native-dialog, private fighter visual or Collada conversion acceptance.

## 2026-09-13 - Review5 solver and comparison corrections

Corrected torso coordinate spaces and upward/antipodal direction limits. Actual
retarget regressions cover rigid/combined motion, rotated references, head
compensation and calibrated bend transfer. Existing jobs retain their defaults.
Comparison aliases preserve source names and duration checks. See APP_STATE.md
for the contracts.

Local verification: `npm run test:unit` passed 415 tests; the focused
`tests/rig-comparison.spec.ts` browser lane passed six tests. Production/test
typechecks, touched-file ESLint and `git diff --check` passed. Logs are in ignored
`output/verification/review5-*`. This records implementation proof, not Wolf
visual acceptance; old contacts still introduce prolonged extension. Work is
local and unpublished under the active game-led goal.

## 2026-09-13 - Portable retarget profiles and proportion-sensitive gait diagnosis

- Added a collapsed Saved retarget profile workflow to Animate. It imports complete v2 game-ready jobs or strict `rustsmf.retarget-profile.v1` JSON, strips source-model paths, preserves editable state across panel unmounts, exports through the existing save boundary, and applies explicit numeric maps, references, clip selection/naming, direction, preservation, natural-motion, timing, and recovery settings as one undoable animation transaction. React and CLI callers share `profileClipOptions` instead of duplicating that translation.
- Added target-length torso distribution, target-reference anatomical frames, two-bone leg solving, calibrated sole contacts, declared root travel, and per-clip target-pelvis leg-direction/minimum-swing-bend limits. Strict schema validation rejects unknown fields, invalid ranges, and contact/limit declarations for unselected clips. Reports retain requested/constrained leg angles, bend ranges, contact residuals, pelvis correction, clamping, and reachability.
- Diagnosed the remaining left-leg error as proportion-sensitive motion transfer rather than texture, side mapping, import, or export corruption. The earlier late-walk leg reached about -70.45 degrees sagittal in target-pelvis space. The conditioned frame 24 hip-to-foot vector became approximately `[-0.1106, -0.3052, -0.1577]`, removing the nearly horizontal pose while contact authority faded the limit out at planted feet.
- Extended the hash-bound three-state viewer with strict manifest mapping coverage, cyan mapped versus amber unmapped/target-only skeleton overlays, reversible mesh opacity, and a selected target joint's local axes plus parent-joint-child bend plane/normal. The receipt records the selected diagnostics. The compact Diagnostics disclosure keeps the existing animation light table primary.
- The final producer generation is `f8eed413a73ceffb71c964439ff83d77fe3f44943e88cb9417d5f59920f57f5b`; its model SHA-256 is `aa5a50b43f3ffa7a0e234198bbca7d1e9cc8921c030624228431fa441f4d867d` (2,294,080 bytes, 28 bones, 38 clips, 37 verified 60 Hz STEP roles, three embedded textures, zero external resource URIs). Producer identity now binds the executable local dependency list and package manifests so imported-helper changes cannot retain an older generation ID.
- The receiving game independently verified final-producer manifest/report/job/mapping integrity and byte equality with its selected corrected package, then passed structure, gait/contact limits, all 37 roles, 3,108 attachment samples, Windows/web, native/WebAssembly, actual Chrome, KO/reset/checkpoint, live animation, and 30/60/120/144 Hz presenter schedules. These technical results do not override art review: the operator rejected the full-loop video because the left leg still reads stiff and the motion is not show-ready. The rejected immutable candidate is preserved; Melee/Brawl skeleton-and-motion comparison is the active P1 rather than further unclassified clamping.
- Removed the owner-specific sole-calibration script from the publishable source tree and retained it only with ignored local evidence. Generated Playwright CLI/front-end output was likewise moved below ignored repo output. No production TODO/FIXME/stub marker or broken relative import/export seam was found.

### Verification

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; 9/9 project-integrity, 9/9 context-bank, 2/2 main-sync, 2/2 process-ownership, 413/413 frontend unit, and 10/10 Rust tests passed; lint coverage, ESLint, app/test typechecks, production-`any`, production build, entry chunks, Rust fmt, clippy, and check passed.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: exit 0; 95/95 browser cases passed, including the saved-profile import/error/export/apply/undo flow and five strict comparison-viewer cases.
- `pwsh -NoProfile -File ./run.ps1 -Task context`: exit 0; 9/9 project-integrity and 9/9 context-bank tests passed; 36 groups, 49.3 KiB default orientation, zero warnings. `git diff --check` passed before publication review.
- Corrected visual evidence is retained under ignored `output/playwright/wolf-leg-limit/`; the immutable producer generation remains under ignored local verification output. Private source assets and receiving-game packages are not published by this repository.

## 2026-09-13 - Strict fitted motion and immutable game-ready generations

- Fitted-rig verification now requires exact requested clip identity and duration, samples an explicit 60 Hz regular grid plus terminal, and fails on incomplete coverage. It separates source float32-frame evaluation from fitted next-down-key evaluation and reports requested/completed/rejected samples with the worst clip, time, mesh, vertex, positions, and influences. Focused regressions cover terminal-only corruption, shortened and delayed clips, missing clips, and ordinary-grid displacement.
- The comparison viewer now refuses clip intersections and minimum-duration fallbacks, advances a remainder-preserving explicit-rate animation clock, and cleans up partial loads. Its three synchronized states support equal-height and exact nested game transforms; Quad orthographic shows top/quarter/front/side together. Every draw produces a clip/frame/time, model-hash, camera, and raw/applied-transform receipt. The minimal olive/cream layout keeps the animation light table primary and diagnostics behind compact disclosure.
- The game-ready v2 job publishes immutable content-addressed generations instead of independently replacing sibling files. Canonical producer/source identity and ordinal-role/NFC-name/input-hash sorting derive the generation ID. `model.glb`, normalized `job.json`, resolved `mapping.json`, and `report.json` are staged and fsynced before a last-written hash manifest and one directory rename; an optional direct-child current pointer changes only afterward. Competing publication, every staged-file failure point, manifest hashes, ordering, and prior-generation preservation have focused tests.
- One global relative/absolute direction-transfer setting now handles the common case without repetitive per-clip syntax; clip overrides remain for exceptions. The saved mapping distinguishes manual input from the exact resolved rig report, while legacy asset/report aliases continue to agree with the v2 artifact table.
- The private six-sequence fitted job completed 233/233 samples with no rejection and maximum world-space vertex error `6.091180994014376e-7`. Source and fitted Mario aligned in the strict viewer. Idle, walk, attack, special, jump, and damage Quad/exact-game checks showed coherent Wolf joint bends and no obvious sampled self-intersection; the longer-limb silhouette remains an operator art/gameplay decision.
- The unconditioned absolute-transfer v2 Wolf generation is `64567c3787ee56cc237b394010dc0c5719916f4cad45795cca0b22aba6d51a07`; its model SHA-256 is `bb550398fc80b2776956d007919ec3e6d5e413ddd4891416dcdb56229787f32e`. The receiving game reconstructed the ID, verified all artifact hashes and 37 role durations (38 clips present), and reproduced the prior 37-role pose/gameplay baseline exactly. A full two-fighter 37-role start/mid/end body comparison covered 3,108 joint samples with maximum position delta `1.71e-13` and basis delta `1.84e-7`; native CPU playback reached the same KO at tick 556. This proves packaging/runtime parity, not operator appearance acceptance. The immutable generation predates the final post-rename diagnostic and oversized-duration guards; because producer source identity includes the changed publisher source, a rebuild from the final working tree intentionally derives a new generation ID. The game retained the already validated generation rather than silently changing selection.

### Verification

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; 9/9 project-integrity, 9/9 context-bank, 2/2 main-sync, 2/2 process-ownership, 401/401 frontend unit, and 10/10 Rust tests passed; lint, both typechecks, production-any, build, manifest/chunk, Rust fmt, clippy, and check passed.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: final exit 0; 94/94 browser cases passed, including 5/5 real-GLB strict-comparison cases. The first run reached 92/93 and exposed that the existing extreme-scale screenshot comparison allowed one image's pixel uncertainty while comparing two independently rasterized images. The focused case passed; summing both one-pixel units made the tolerance match its measurement model, and the full rerun passed. The added fifth comparison case proves an oversized finite clip is rejected before its frame schedule can allocate.
- `npm.cmd audit --omit=optional --audit-level=low` from `source`: exit 0; zero vulnerabilities. `pwsh -NoProfile -File ./run.ps1 -Task context` reports 35 groups, 47.5 KiB default orientation, and zero warnings. `git diff --check` passed.
- Hash-bound captures and receipts are under `output/playwright/wolf-motion-strict/`; the local machine-readable command receipt is `output/verification/strict-motion-closeout-20260913.json`. These generated/private paths remain ignored and outside the context bank.

## 2026-09-13 - Fitted-rig session closeout

The fitted-rig CLI, per-skin inverse-bind repair and three-model comparison viewer
pass the fresh `pwsh -NoProfile -File run.ps1 -Task verify` gate: 393 frontend
tests, 10 Rust tests, lint, both typechecks, build, context and repository guards;
exit 0. The receiving game's retained log is
`C:/DevStuff/fight-game-study/.artifacts/fighter-authoring/closeout-smf-verify.log`.
Actual 37-clip re-import and Chrome comparison evidence is recorded below.
Operator appearance acceptance remains open; no infrastructure blocker prevents
reusing the documented commands. Preview processes are stopped. Publication uses
the guarded `gitpush.ps1` helper on main; private model outputs remain local.

## 2026-09-13 - Repository integrity, bounded model input, and retarget evidence

- Extracted the pure `rustsmf.game-ready-job.v1` parser from the CLI execution owner. It rejects duplicate or input-overwriting paths, empty explicit clip selections, unknown attachment roles, and invalid timing/recovery values without requiring filesystem access.
- Replaced parallel whole-file CLI reads with sequential, same-handle bounded reads. Regular-file identity, per-file limits, file growth, duplicate paths, and the remaining aggregate budget now fail before later inputs are materialized.
- Closed failure and timing gaps: partial terminal retarget samples stay within clip duration; material repair disposes textures and materials acquired before a later texture failure; append, retarget, and repair operations share latest-intent leases so stale completion cannot overwrite newer UI state.
- Added normalized mapped-rig segment diagnostics to reports and compact manifests. The reproducible `426ac3aaa30d85f8bd4f2b5957237b0e7597039dc4272d4c158fdc6636615f92` Wolf candidate reports 14 comparable segments and 8 warnings at the 35% threshold, confirming that correct mapping and timing do not establish proportion- or skinning-equivalent motion.
- Restored the intended lazy native boundary by removing `App.tsx`'s static Tauri bridge import. The production-manifest check now proves that the bridge remains a dynamic entry and is absent from eager HTML imports.
- Split the broad game-ready context route into focused material-repair, rig-retargeting, and CLI workflow groups; consolidated detailed test ownership into the test README; updated current state, review, user guidance, pitfalls, and the executable P1 backlog; and corrected the earlier sampled-pose acceptance claim without changing the private source asset.

### Verification

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; 9/9 project-integrity, 9/9 context-bank, 2/2 main-sync, 2/2 process-ownership, 385/385 frontend unit, and 10/10 Rust tests passed; lint, both typechecks, production-any, build, manifest/chunk, Rust fmt, clippy, and check passed.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: exit 0; 89/89 browser cases passed, including material repair apply/undo/redo and named-rig JSON GLTF retarget import. `pwsh -NoProfile -File ./run.ps1 -Task test:visual-strict`: exit 0; 3/3 strict visual cases passed without baseline changes.
- `pwsh -NoProfile -File ./run.ps1 -Task desktop-smoke`: exit 0; the unbundled Tauri release build, 10/10 Rust native-boundary tests, and 13/13 native IPC browser cases passed.
- The private game-ready job completed and reproduced the exact hash above; GLB load-back, embedded-resource, STEP-timing, deformation, and rig-compatibility checks passed. The FBX loader continued to disclose source vertices with more than four weights.
- `node scripts/verify-context-bank.mjs`: 34 groups, 45.1 KiB default orientation, zero warnings. `npm.cmd audit --omit=optional --audit-level=low`: zero vulnerabilities. `git diff --check` passed. Closing publication uses the repository's guarded direct-to-`main` helper; Git HEAD/origin identity is the synchronization record.
- The closing exact-path process inventory found no repository-owned dev server or built Tauri PID and no stale dev-stack state; no unrelated process was stopped.

## 2026-09-13 - Game-ready model repair and explicit animation retargeting

- Added a reusable strict model-refactor path for OBJ/MTL material repair, embedded-texture GLB output, explicit source-to-target rig mapping, per-clip retarget controls, deterministic validation reports, and load-back verification. The existing Outliner Repair and Animate Retarget drawers expose the workflow without adding a separate application shell.
- Diagnosed the supplied Mario attack collapse before retargeting: the untouched source GLB already folds into itself at its late attack frames when loaded directly, so that defect is in the private source animation rather than RustSMF GLB import or export. The private source was not modified.
- Corrected the opaque Mario side-chain mapping that had assigned positive-X limbs to target Right and negative-X limbs to target Left. Positive-X arm and leg chains now map to target Left, negative-X chains map to target Right, and the inferred orientation correction is consequently near identity instead of an approximately 180-degree yaw. This also removed the Wolf walk knee hyperextension without a clip-specific knee workaround.
- Made STEP source evaluation use the source file's float32 timestamps while preserving next-down output keys. This removes the one-frame-early pose transition. Added generic relative or absolute direction transfer with an optional bone scope; Wolf attack uses absolute direction only for the left upper arm and forearm so the strike travels forward from the target rig's arms-down idle. Its verified recovery schedule is peak frame 2, held through frame 3, and returned by frame 8.
- Retained the accepted texture orientation (`flipY` enabled) and avoided introducing normal smoothing. The final `output/game-ready/wolf/wolf.private-moveset.glb` is 1,949,424 bytes with SHA-256 `426ac3aaa30d85f8bd4f2b5957237b0e7597039dc4272d4c158fdc6636615f92`: 28 bones, 38 clips total, 37 retargeted STEP clips, 190 deformation samples, three embedded textures, and zero external URIs.
- Sampled all 37 retargeted roles at their midpoints in Quad orthographic view. Focused Quad and receiving-game Side/quarter checks initially showed no obvious self-clipping at attack frames 2, 3, 5, and 8, walk frame 8, `damageHi3` frame 15, and `rebound` frame 8. Subsequent actual gameplay review rejected the overall motion quality: normalized rig diagnostics showed material target/source segment-proportion differences, so the `426ac3...` output remains a preserved diagnostic candidate rather than an accepted asset. Same-topology fitted-rig comparison is tracked in `TODO.md`.

### Verification

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; project, context, process, and main-sync guards passed; 378/378 frontend unit tests and 10/10 Rust tests passed; lint, both typechecks, production build/chunk checks, Rust fmt, clippy, and check passed.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: exit 0; 88/88 browser cases passed.
- The game-ready CLI completed the private Wolf job, wrote the GLB plus report, manifest, and game-ready metadata, and load-back validation confirmed the counts and self-contained resources above. The expected FBXLoader warning reports truncation of source vertices with more than four skin weights.
- Project-integrity, context-bank, context-bank tests, and `git diff --check` passed. No commit or push was made.

## 2026-09-07 - Session close review

- Reviewed the complete pending integrity/native-dialog change set locally on `main`. No open app blocker or active backlog item remains. The instrumented-session shutdown observation and external compatibility limits remain disclosed below and in `APP_STATE.md`.
- Reran `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0, including 360 frontend unit tests, 10 Rust tests, lint/type/build checks and repository guards. Log: `runtime-data/session-close-2026-09-07-verify.log`. The unchanged behavioral change set also passed the 87-case browser gate, 13-case native IPC suite, and actual Windows dialog journey recorded below.
- `npm.cmd --prefix source audit --omit=dev --audit-level=low` reported zero production dependency vulnerabilities. Final whitespace, current-doc, import/module, and context-bank checks passed.
- Closing process inventory found no remaining repository-owned app, WebView profile, or dev-server process. No unrelated process was stopped.
- Existing Git policy already permits the explicitly requested reviewed push directly to `main` through `.tools/gitpush.ps1`; no policy change or PR is needed. Local runtime evidence, test profiles, and credentials remain excluded from publication.

## 2026-09-07 - Native dialog acceptance and save coordination

Completed the final TODO's actual Windows-dialog done-when conditions. Testing used the built Tauri application, real Rust IPC and filesystem writes, Windows dialog controls scoped by process/handle, and Playwright attached to the test WebView2 through loopback CDP. No native IPC response was mocked in this journey. A separate application identifier and WebView profile isolated autosave and recovery from the normal app. The first exploratory instance acquired an independently opened FBX session and was preserved; acceptance continued in the clearly titled `RustSMF Native Acceptance Test` instance.

Two actual defects were fixed in their existing owners:

- `useLoadModel.ts` rejected foreground saves during background autosave. The foreground operation now reserves its single-flight ownership, waits for the active autosave, rechecks freshness, and continues. A browser regression starts a delayed autosave and proves one Export click completes with maximum concurrent writes of one. Removed the redundant autosaving flag.
- Native CSP blocked GLTF sidecar blob fetches and the WebView2 `http://ipc.localhost` transport. `tauri.conf.json` now permits those exact sources. The existing selected-sidecar browser test applies the shipped native connection policy before import, preventing mock-only coverage from hiding this boundary again.

### Actual dialog results

All three final acceptance commands exited 0: `node runtime-data/native-dialog-acceptance-final/journey.cjs dirty`, then `sidecars`, then `failure`.

| Journey | Observed result |
| --- | --- |
| Open committed SMF and edit animation | Loaded 24 bones, 12 clips, 132 vertices; inserted a key and verified dirty state. |
| Cancel native Open, asset Save, and project Save | Current model identity and animation dirty state remained intact; cancellation status was explicit. |
| Save and reopen model/project | Actual `.smf` and `.rsproj` files were written and reopened through OS dialogs; the project restored a 24-bone, 12-clip, 132-vertex snapshot. |
| Select GLTF plus buffer and texture | The real multi-select dialog loaded `scene.gltf`, `mesh.bin`, and `texture.png`; status confirmed both sidecars, 1,141 total bytes. |
| Failed project destination | A test-owned directory occupying `failed.rsproj.bak2` forced backup rotation failure. The app displayed the failing destination, retained the model and dirty edit, created no target project, and preserved the sentinel. |
| Recover after failure | Saving to a valid destination succeeded; Recover loaded an actual isolated autosave generation and subsequent workspace controls remained usable. |
| Focus and ownership | Foreground PID returned to the acceptance app after each journey. All controlled dialogs belonged to that PID; output and failure fixtures stayed under the owned run directory. |

Evidence: `runtime-data/native-dialog-acceptance-final/report.json` contains platform/build identity, source and saved-file hashes, and native dialog/focus records. The runnable local acceptance driver and scoped Windows-control adapter are retained beside it. Final app version: 0.1.0, Windows 11 Home 10.0.26100, PowerShell 7.6.5, Node 26.5.0, working tree based on `0b7efbc0c8af6dee25b5b6bfe76538969055a558`. The acceptance executable SHA-256 is `6F91ADFC12DD87C327E4268C625951CDAD5FB4BAB39DE1DD58D56AB4D53A333F`; final PID was 19216, main HWND 72682942. Only the test identifier/window title differed from the normal build configuration.

GenEye captured the real Save As dialog at HWND 70518396/PID 27312 during the earlier save pass, SHA-256 `893e0faff4be0846ca42cfb8a81d336f557d4439ed64007e64b73d4fb950ff05`, and the final recovered app at HWND 72682942/PID 19216, SHA-256 `cd2365eb9c147883294d8c967b4baaf39834957efd1f45f44ca115c836c3decf`. Both captures were exact-handle, usable quality, without fallback; total capture times were 329 ms and 380 ms. Images were inspected in the task; metadata is retained in `captures.json` beside the report.

Cleanup observation: the CDP-instrumented acceptance window and debug endpoint closed, but its process required an exact-PID stop after executable-path verification. A fresh instance of the same executable without debugging, PID 48712, exited normally on window close. The fresh normal-launch close passed; the cause of the instrumented-session shutdown delay was not established. Both dedicated acceptance/probe processes were cleaned up. Details are in `cleanup.json`.

### Local verification

- `pwsh -NoProfile -File ./run.ps1 -Task verify`: exit 0; 360 frontend unit tests, 10 Rust tests, context/project/process guards, lint, both typechecks, build and Rust checks passed. Log: `runtime-data/native-dialog-acceptance-final/verify.log`.
- `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye`: exit 0; 87/87 browser cases passed. Log: `runtime-data/native-dialog-acceptance-final/e2e.log`.
- The 13-case focused native IPC suite passed separately in `native-mocks.log`. Actual-dialog evidence above is additional to those mocks.
- `pwsh -NoProfile -File ./run.ps1 -Task desktop-smoke`: the sequential final run exited 0; normal unbundled release build, 10 Rust boundary tests, and 13 native IPC cases passed. Log: `runtime-data/native-dialog-acceptance-final/desktop-smoke.log`. This also restored the normal application identifier in the release build output.
- One `desktop-smoke` attempt built successfully and passed Rust tests but encountered an occupied preview port because the browser gate was running concurrently. Its evidence remains in `desktop-smoke-port-conflict.log`; verification commands using that port must run sequentially.

The active backlog is empty. This closes the recorded Windows acceptance scope; it does not claim universal external-format or other-OS compatibility. No commit or push was made.

## 2026-09-07 - Launcher ownership and context integrity

- Fixed a real Skin/animation integration regression: workspace policy forced Rest even after selecting Frozen Current or Live Animation. The policy now evaluates and pauses the selected clip/time for Frozen, permits Live playback, and preserves Rest as the default and Rig as a rest-pose workspace. Action activation, scrubbing, frame advancement, root attachment, and effective-pose telemetry share that policy.
- Added a regression that fails against the prior implementation, asserting actual bone transforms and action time through Rest/Frozen/Live/Rig transitions. Browser diagnostics now check effective pose as well as the selected option. The existing recorded wave/Skin repair journey passes without changing fixture positions, vertex IDs, or distance tolerances; its current correction/playback screenshots were inspected.
- Replaced launcher-wide port/name process sweeps with exact normalized Node script argument ownership. Quoted paths, slash/case differences, and npm's `.bin/../` paths resolve correctly; other repositories, filename suffixes, `--eval`, and unrelated later arguments confer no ownership. Dev-exit cleanup is limited to normalized dev tasks, including menu selections. Setup propagates Rust-check failure, and the Vite wrapper resolves either a hoisted or frontend-local package.
- Applied configured context exclusions to scanning, globs, trees, and explicit routes. Generated `output/` stays excluded, symlink ancestors and Windows drive-relative paths fail before reads, and context-test temporary directories are cleaned. TODO validation rejects empty fields and an empty-backlog marker alongside active tasks.
- Consolidated current README/review guidance around app state and this dated evidence record. Removed drifting test-count prose, corrected obsolete native SMF peek claims and a stale context-group reference, updated existing Skin/animation/process/context routes, and recorded regression prevention in the pitfall ledger. No new context group or speculative integration-owner split was needed.
- Updated Browserslist 4.28.2 to 4.28.9 and its five transitive dependencies after the audit reported [cache-growth](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) and [custom-statistics](https://github.com/advisories/GHSA-73wf-gq98-2v4g) advisories. Direct dependency manifests were unchanged; the post-update audit reports zero vulnerabilities.

### Verification

All closing commands below exited 0 on Windows, PowerShell 7.6.5, Node 26.5.0, and Cargo 1.91.0. Evidence applies to the local working tree based on `0b7efbc0c8af6dee25b5b6bfe76538969055a558`; no commit or push was made.

| Command | Result | Retained evidence |
| --- | --- | --- |
| `node --import tsx --test src/utils/workspacePlayback.test.ts` from `source/frontend` | New regression failed before the fix; 3/3 pass after it. | Final suite included in the verify log. |
| `pwsh -NoProfile -File ./run.ps1 -Task verify` | 9 project-integrity, 9 context-bank, 2 main-sync, 2 dev-process, 360 frontend unit tests across 62 files, and 10 Rust tests pass; lint, both typechecks, build/chunk/type guards, Rust fmt/clippy/check pass. | `runtime-data/integrity-2026-09-07-verify-final.log` |
| `pwsh -NoProfile -File ./run.ps1 -Task test:e2e -NoGenEye` | 86/86 cases in nine spec files pass, including the updated Skin effective-pose checks. | `runtime-data/integrity-2026-09-07-e2e-final.log` |
| `pwsh -NoProfile -File ./run.ps1 -Task test:journey -NoGenEye` | 1/1 passes with original precision invariants; 12 checkpoints and WebM regenerated. | `runtime-data/integrity-2026-09-07-journey-fixed.log` and `output/playwright/hand-wave-journey/` |
| `pwsh -NoProfile -File ./run.ps1 -Task test:visual-strict` | 3/3 pass; no committed baseline changed. | `runtime-data/integrity-2026-09-07-visual-final.log` |
| `pwsh -NoProfile -File ./run.ps1 -Task desktop-smoke` | Unbundled Tauri release build, 10/10 Rust tests, and 12/12 native IPC browser cases pass. | `runtime-data/integrity-2026-09-07-desktop.log` |
| `npm.cmd audit --omit=optional` from `source` | Zero vulnerabilities after the bounded lock update. | Local npm result. |
| `pwsh -NoProfile -File ./run.ps1 -Task context`; `git diff --check` | 31 groups, about 42.0 KiB default orientation, zero context warnings; no whitespace errors. | Local context and diff results. |

Current production-marker and relative import/export checks found no unresolved stubs or broken module seams. Node/Playwright emit the existing `DEP0205` and color-environment warnings; negative-path browser tests intentionally log rejected inputs.

### Remaining evidence boundary

The TODO now contains one gated real-native-dialog acceptance task with explicit scope and done-when conditions. This pass built the desktop app and exercised native contracts, but did not drive actual OS dialogs. Existing producer-specific format limits remain documented rather than recast as unfinished implementation.

## 2026-09-01 — Integrity guard, real Skin smoothing, and async append ownership

- Replaced Modern Skin's misleading Smooth-to-Auto alias with undoable regional weight averaging that works without a selected bone. The paint loop now indexes skinned meshes once per stroke, and selected-branch lookup avoids repeated skeleton scans.
- Guarded async static-model append by initiating-root identity so a model replacement during loading disposes the stale subtree instead of attaching it to detached state or recording invalid history.
- Consolidated undo/redo domain chronology behind one selector and added focused regressions for history ordering, append ownership, smoothing math, and branch collection.
- Strengthened project integrity so relative imports must resolve to files, current-facing docs cannot contain machine-local paths, and an empty backlog requires the explicit `Backlog status: empty` contract. Generated evidence now shares one ignored `output/` boundary, and the current review/design/backlog docs are portable and non-duplicative.
- Updated the existing project-integrity, model-authoring, load-orchestration, external-resource, and Skin context routes without creating redundant groups.

### Verification

- `run.ps1 -Task verify`: passed 359/359 frontend units across 62 files, 8/8 project-integrity tests, 7/7 context-bank tests, 2/2 main-sync safety tests, lint/type/build guards, and 10/10 Rust tests.
- `run.ps1 -Task test:e2e -NoGenEye`: passed 86/86 browser cases; focused Skin passed 7/7 and focused scale parity passed 1/1.
- `npm audit --omit=optional` from `source`: found zero vulnerabilities. Context validation passed with 31 groups, 43.2 KiB default context, and zero warnings.

## 2026-09-01 — Rest-pose setup workspaces and bounded bone tags

- Stopped viewport animation evaluation in Rig and Skin and restored the pre-animation rest/base pose on entry; Animate reactivates the selected clip at the controlled time.
- Made Rest / Bind the default Skin paint sample, while preserving explicit Frozen Current and Live Animation options in Advanced.
- Removed forced Modern bone-name overlays from Rig and Skin. Optional labels now strip common Mixamo prefixes, use translucent compact tags without redundant axes, and derive world size from model bounds so meter-scale GLB and legacy-scale SMF rigs remain readable.
- Replaced stale Inspector playback guidance, added focused mixer/label unit coverage and Rig/Skin browser assertions, and captured current real-SMF Rig and Skin evidence in the in-app browser.

### Verification

- Focused workspace-playback and bone-label units: 64/64 selected/loaded cases passed across the deterministic 62-file discovery set; app typecheck and ESLint passed.
- Focused production browser cases passed 2/2: Rig rest-pose/label defaults and Skin Rest / Bind telemetry.
- In-app browser verification with `mixamo_smf_baldguy.smf` confirmed Rig and Skin rest-pose telemetry, labels off by default, and model-relative optional tags without the oversized billboard failure.

## 2026-09-01 — Direct-paint Modern Skin workspace

- Implemented the selected hybrid of the contextual floating brush menu and slim left tool rail. Modern Skin now opens without a persistent Properties panel, starts in Pick, selects bones directly in the viewport, and hands off to Paint; Paint, Erase, Smooth, brush size/strength, Undo/Redo, and P/E/S/Q/bracket shortcuts stay on the canvas.
- Kept every existing diagnostic and exact authoring command behind the focused Advanced drawer, preserved source-safe bone identities there, and limited the simple card to friendly fail-closed aliases. Original SMF retains its full legacy Skin panel and shared behavior.
- Added explicit Skin selection ownership to the viewport, aligned hover and click hit radii, removed redundant supporting-panel triggers from Skin, and added responsive/coarse-pointer styling, Advanced focus restoration, a canvas-first browser regression, updated journey/test helpers, current user/app state documentation, focused summary-bank routing, and a passed hybrid design comparison record.

### Verification

- Frontend app and test typechecks passed; ESLint passed; production build passed.
- Frontend units passed 353/353 across 61 files.
- In-app browser verification with the real SMF fixture proved Pick-to-Paint handoff, P/E/Q shortcuts, Advanced open/Escape/focus restoration, zero console errors, DPR 1.5 canvas backing dimensions, and zero document/body overflow at 1280 x 720.
- The full local `verify` gate passed, GenEye-wrapped browser coverage passed 86/86, and the final GenEye-wrapped journey passed 1/1 with 12 refreshed checkpoints and one current 5.6 MB WebM.

## 2026-09-01 — Skin journey and GenEye manifest integration

- Re-ran all six browser Skin flows and 39 focused skin/weight/diagnostic units, including pointer cancellation, Set flow/target/falloff, dirty/export ownership, exact mini-node mapping, weight-preview restoration, and the real SMF torso-wing deformation repair.
- Replaced the stale GenEye shell-command wrapper with checked `geneye.playwright.project_command.v1` manifests and a local pinned-CLI entry. Both the 85-case browser gate and recorded journey now run through `shell=false` argv ownership while `-NoGenEye` preserves the independent product gate.
- Regenerated the journey as one current Calm Modern UI WebM plus 12 checkpoints. The test removes its redundant raw video after securing the report attachment, and GenEye samples the single source instead of double-counting the same recording.

### Verification

- GenEye-wrapped `test:e2e`: passed 85/85 with `execution.boundary=argv_manifest` and completed cleanup.
- GenEye-wrapped `test:journey`: passed 1/1; deterministic temporal verdict `pass`, one 5.6 MB WebM, 12 checkpoints, and no detected temporal defect. The expected low-severity sparse-sampling caveat remains advisory.
- GenEye MCP comparison of the before/corrected Skin checkpoints: both captures `quality=ok`, `quality_disposition=usable`, 1800x1125; changed distance 10 exceeded threshold 8.
- Focused Skin units: passed 39/39.

## 2026-09-01 — Calm canvas-first Modern shell

- Implemented the selected focused-studio visual direction as a separate Modern shell while leaving Original SMF's legacy-parity structure intact. Modern now has a two-row command/workspace header, primary Open/Save/Undo/Redo/Export actions, a named More menu for lower-frequency operations, one Scene/Properties supporting panel, and canvas-overlay layout/camera/display controls.
- Removed persistent empty cockpit surfaces: the unloaded app shows one Open/drop task, compact screens start with drawers closed, and the full Timeline mounts only in Animate. Drawers trap focus, dismiss on Escape, restore their trigger, and remain mutually exclusive.
- Added display-change DPI refresh capped at 2, a shared `ViewportControls` component, Phosphor icons, six responsive overflow lanes, coarse-pointer target checks, DPR 1/1.25/2 backing-size coverage, and a dedicated Modern command/workspace reachability suite. Existing behavior-heavy browser suites run against Original so legacy contracts remain explicit rather than depending on hidden Modern menus.
- Preserved the selected reference under `docs/references/modern-ui/` and recorded same-frame wide/narrow visual QA in `design-qa.md` without turning runtime screenshots into source assets.

### Verification

- The complete 85-case browser suite, recorded hand-wave journey, three strict visual baselines, native desktop smoke lane, frontend/Rust verification gate, context-bank validation, and dependency audit passed.
- The authoritative closing commands are recorded in `docs/dev/review.md`.

## 2026-08-30 — Native I/O ownership and recovery integrity

- Replaced independent native write tasks with one async serialization owner that keeps blocking filesystem work off the async runtime. Export and project saves now use unique staged files, flush payloads before replacement, clean temporary paths, restore the prior destination on install failure, and avoid reporting a false failed save after a successful install whose obsolete-generation cleanup only warned.
- Restricted project recovery discovery and reads to the exact app-owned target, `.bak1`, and `.bak2` regular files. Arbitrary app-data siblings, suffix lookalikes, traversal names, directories, and symlink-shaped inputs fail closed before project bytes are returned.
- Coalesced autosave to the newest trailing request without overlapping foreground/native writes. A successful model replacement invalidates queued old-model work and waits for issued recovery I/O before swapping roots; canceled and failed pickers do not discard recovery work.
- Removed the unused Rust SMF parser module, six dead native peek/info commands, matching frontend bridge and Playwright simulation code, unused direct Rust serialization dependencies, and the unused frontend Tauri dialog package. The TypeScript worker remains the sole structural SMF authority, while Rust owns dialogs and bounded native I/O.
- Reconciled the launcher smoke wording, current app/test contracts, closed TODO, native I/O pitfall, and existing Tauri/project-recovery/SMF-resource context groups. The research inbox had no active architect or source-review drop-in, and no new summary-bank group was needed.

### Verification

- Focused delayed autosave/model-replacement browser regression: 1/1 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed across 188 frontend source/test files and 11 durable docs with 31 groups, zero warnings, 7/7 context-bank tests, and 5/5 project-integrity tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 353/353 frontend units across 61 files, lint/type/build/chunk checks, and 10/10 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 75/75 browser cases.
- `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke`: passed the unbundled Tauri release build, 10/10 Rust tests, and 12/12 native IPC browser cases.
- `npm audit --omit=optional` from `source`: found zero vulnerabilities.

## 2026-08-29 — Precision Skin target contract and integrity closeout

- Found a type-correct return-contract inversion in the new mini-node precision path: `getSkinnedVertexWorldPosition` returns `null` on success and a failure code on error, but the component rejected the success case and could continue from an invalid result with an origin vector. Extracted `resolveSkinPointSourceVertex` as the single point-index/stride/source-position guard; valid hits now return the exact world-space source vertex and invalid skin data fails closed.
- Added focused success, out-of-range, and malformed-skin regression coverage. The real recorded journey then completed both torso-seam faces and the outer-sleeve repair through pointer interaction, proving that the helper is wired into the user path rather than only passing in isolation.
- Confirmed that the research inbox has no active architect or source-review drop-ins; no production TODO/FIXME/stub markers, unresolved relative frontend imports/re-exports, or unresolved Rust module declarations remain. Kept all 31 summary-bank groups focused and moved the Original-theme QA record beside its four durable comparison artifacts under `docs/references/theme-qa/`.
- Curtailed the current review snapshot and backlog closure so current behavior, completed evidence, recurring hazards, and forward work remain in their declared owners instead of repeating the full feature history.

### Verification

- Focused `skinPointOverlay` unit suite: 7/7 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed with 188 frontend source/test files, 11 durable docs, 31 groups, 41.0 KiB default orientation, zero warnings, 7/7 context-bank tests, and 5/5 project-integrity tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 353/353 frontend units across 61 files, lint/type/build/chunk checks, and 15/15 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 74/74 browser cases.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey`: passed 1/1 and produced 12 reviewed checkpoints plus the hand-wave WebM.
- `pwsh -NoProfile -File .\run.ps1 -Task test:visual-strict`: passed 2/2 without refreshing baselines.
- `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke`: passed the unbundled Tauri build, 15/15 Rust tests, and 11/11 native IPC browser cases.
- `npm audit --omit=optional` from `source`: found zero vulnerabilities.

## 2026-08-26 — Scale-independent framing and selected FBX texture bundles

- Replaced fixed-world camera padding and wheel increments with model-relative perspective distance, near/far clipping, orbit limits, orthographic extents, and ratio zoom. Tiny and huge authored roots keep their transforms and occupy comparable perspective/orthographic screen space. Ordinary skinned models retain exact posed bounds; meshes above 100,000 vertices use a conservative bone-transform bound so fitting cost does not scale with every skinned vertex.
- Added canvas scale telemetry and deterministic unit/browser coverage at root scales `1e-5` and `1e5`. The scale browser case verifies authored-transform preservation, proportional camera values, nonblank pixel coverage, and equivalent composition at both extremes.
- Fixed the FBX load branch to pass its selected `ModelResourceBundle` into `FBXLoader`. Referenced relative textures now resolve only from authorized selected sidecars, temporary object URLs are revoked after image readiness, retained texture count is reported, and unrelated maps are not guessed into slots. A generated ASCII FBX plus PNG owns the permanent regression.
- Validated the owner-local Grim FBX with all four supplied images: one mesh, 13,935 vertices, 65 bones, one clip, and the one source-referenced base-color map loaded with finite proportional framing in perspective, orthographic, and quad views. Three.js reported that the source contains vertices with more than four skin influences and retained four; the unreferenced metallic, normal, and roughness files correctly remained unattached.
- Removed a hidden performance coupling from the 300,000-vertex worker fixture by laying its triangles out on a compact grid instead of stacking 100,000 triangles in the same pixels. The worker test now measures codec responsiveness rather than pathological overdraw. TransformControls browser dragging now accepts the actual visible hovered axis, and the hand-wave journey uses deterministic single-view quarter turns when a precision paint target is occluded or too thin in quad view.
- Reviewed the intentional camera composition change, accepted the full-character framing that keeps head, feet, rig, and floor context visible, and refreshed only the two owned strict WebGL baselines.

### Verification

- Focused viewport units passed 17/17; focused FBX sidecar, tiny/huge framing, TransformControls, and 300,000-vertex worker browser cases passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed with 188 frontend source/test files, 11 durable docs, 31 groups, 39.8 KiB default orientation, zero warnings, 7/7 context-bank tests, and 5/5 project-integrity tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 352/352 frontend units across 61 files, lint/type/build/chunk checks, and 15/15 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 74/74 browser cases; the large worker case completed in 3.2 seconds in the full parallel run.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey`: passed 1/1 and produced the reviewed 12-checkpoint animation/weight-paint evidence plus `hand-wave-journey.webm`.
- `pwsh -NoProfile -File .\run.ps1 -Task test:visual-strict`: passed 2/2 after the two intentional full-character camera baselines were reviewed and refreshed.

## 2026-08-25 — Bone identification and multi-joint hand-wave journey

- Added a fail-closed display alias contract for the exact known 24-bone SMF humanoid. The Inspector and optional labels expose Mixamo-minimal equivalents such as `mixamorig:LeftArm`, while source IDs remain authoritative for selection, tracks, project state, and SMF export.
- Added a reusable dynamic 3D hover badge to the viewport, including source ID plus semantic alias, high-contrast camera-facing presentation, canvas telemetry/title fallback, selected-bone hover visibility, and pointer-leave cleanup under the viewport listener owner.
- Expanded quick pose rotation from Z-only to positive/negative X, Y, and Z controls. Pose-edit state, history equality, SMF candidate capture, status feedback, and focused tests now cover every rotation axis without changing the no-scale SMF policy.
- Reworked the recorded journey to hold the shoulder outside the head silhouette and alternate a bounded elbow-and-hand arc across five Branch-keyed times, including matching posed loop endpoints instead of T-pose transitions. It proves aliases and the hover badge, catches the fixture's forearm-weighted torso wing, and repairs both sides of the seam through the real Skin workflow: subtract stray `LeftForeArm` influence while preserving the torso/upper-arm blend, then Set the outer upper-sleeve edge to `LeftArm`. Show Vertices is now a first-class Skin control whose selected-weight-colored mini nodes follow the posed mesh and provide exact source-vertex targeting with a forgiving hit area; broad surface brushing remains available. The journey previews playback without an obscuring hand gizmo and emits 12 ordered screenshots plus WebM evidence. The reviewed output reads as a controlled, corrected wave rather than a wrist twitch, whole-arm tube-man sweep, stretched shirt triangle, or torso-to-arm wing.
- Narrowed context routing by adding aliases to viewport support, removing duplicated codec-task ownership from the load-editor pack, and extracting the journey-specific deformation proof from the coordinate suite into `handWaveWeightRepair.test.ts`; 31 groups remain within the existing 256 KiB ceiling and 39.8 KiB default orientation.

### Verification

- Focused app/test typechecks, pose/alias/label/listener unit registration, hover browser coverage, and the stale-copy browser regression all passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed across 187 frontend source/test files and 11 durable docs with 31 groups, 39.8 KiB default orientation, zero warnings, 7/7 context-bank tests, and 5/5 project-integrity tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 346/346 frontend units across 61 files, lint/type/build/chunk checks, and 15/15 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 72/72 browser cases after the improved workflow copy and its existing assertion were reconciled.
- `pwsh -NoProfile -File .\run.ps1 -Task test:journey`: passed 1/1 and produced the reviewed 12-checkpoint animation/weight-paint evidence plus `hand-wave-journey.webm`.

## 2026-08-24 — Clean-checkout external GLTF fixture repair

- Committed the exact nine-byte `mesh.bin` sidecar required by `scene.gltf`, while preserving the global model/weight exclusion through one narrow ignore exception and marking the fixture as binary in Git attributes.
- Added a focused integrity suite that pins the binary length, ASCII payload, SHA-256 digest, required scene/mesh/texture files, and containment/existence of every relative external URI. The normal unit command is now available as `npm test`; no test generates or repairs the fixture at runtime.
- Routed the fixture contract through the existing external-model-resource context group and reconciled current-state, review, and test-contract documentation.

### Verification

- Focused external-GLTF fixture integrity tests: 2/2 passed.
- `npm test` from `source`: 343/343 frontend units passed across 59 files.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed the complete local repository gate, including 15/15 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 72/72 browser cases with the committed fixture.

## 2026-08-24 — Recorded hand-wave journey and animation workflow polish

- Added an opt-in headless Playwright journey that loads the committed SMF character, creates a two-second rest-pose clip, selects the visible right forearm through the indexed bone hierarchy, authors three alternating Z-rotation keys, previews the loop, and writes eight ordered screenshots plus a stable WebM under ignored output.
- The journey audits 1440x900 at 125% device scale and fails on document overflow, blocked or disabled controls, unavailable viewport bone picking, unchanged canvas poses, missing timeline keys, critical browser errors, or missing video evidence.
- Corrected the Animate workspace so its bone list and pose controls remain available, contained the wide toolbar internally, added symmetric `-Z rot`/`+Z rot` controls and clearer indexed-SMF/key-authoring guidance, and made pose nudges report the selected bone and resulting angle.
- The closing dependency audit identified two high-severity transitive advisories; the lockfile now resolves `brace-expansion` 5.0.9 and `nanoid` 3.3.18, and the declared audit reports zero vulnerabilities.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task test:journey`: passed 1/1 and produced `output/playwright/hand-wave-journey/hand-wave-journey.webm` plus eight checkpoint PNGs.
- `npm audit --omit=optional` from `source`: passed with zero vulnerabilities after the bounded transitive lockfile update.

## 2026-08-24 — Resource bundles, project recovery, rig metadata, and authoring closure

- Added a bounded multi-file resource bundle for browser/drop/native model loading. GLTF external buffers/images and one OBJ MTL/texture bundle now resolve through normalized local names with traversal, remote/data, duplicate/case ambiguity, missing-resource, per-file, aggregate-size, stale-load, and object-URL cleanup guards. The committed external-GLTF fixture proves buffer and texture loading; missing sidecars preserve the mounted model.
- Added a versioned `.rsproj` project envelope that embeds a validated GLB snapshot and bounded workspace state, including playback selection and rig metadata. Native saves use rotating atomic generations with temp-file synchronization and restoration on failure; browser fallback uses local storage/download, and explicit recovery discovery/read rejects corrupt or unsupported input without replacing the mounted model.
- Added versioned per-bone rig metadata with standalone `.rig.json` save/load/clear, project embedding, primary-axis normalization, and lock/pin state. CCD IK skips locked/pinned joints, and explicit Solve & bake IK keys commits one animation history transaction while honoring clip locks.
- Added guarded static model surface authoring: self-contained append, transforms, named material assignment, winding reversal, and normals/tangents preparation. These actions use Outliner history and fail closed for SMF-owned, skinned, animated, or unsupported targets. Added read-only geometry/UV/material/handedness/shader diagnostics and disposable rest-pose ghost, motion-trail, and onion-skin overlays that do not alter export bytes.
- Extracted and tested the resource, project, rig metadata, diagnostics, pose-overlay, and surface-authoring seams; reconciled all durable docs, summary-bank feature/issue routes, stale TODO claims, and test ownership. The active backlog is now closed with evidence-gated external compatibility limits kept in `APP_STATE.md`.

### Verification

- Focused TypeScript checks: `npm run typecheck`, `npm run typecheck:test`, and 14 focused controller/surface tests passed.
- Frontend unit gate: 341/341 tests passed across 58 files.
- Native gate: `cargo fmt --all -- --check` and 15/15 Rust tests passed.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed with 30 groups, 36.2 KiB default orientation, zero warnings, 7/7 context-bank tests, and 4/4 project-integrity tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 341/341 frontend units across 58 files, lint/typecheck/build/chunk checks, Rust fmt/clippy/check, and 15/15 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 72/72 browser cases with approved local browser-process access; expected missing-resource/read-failure diagnostics remained within their asserted error paths.
- `pwsh -NoProfile -File .\run.ps1 -Task test:visual-strict`: passed 2/2 committed visual snapshots without refreshing baselines.
- `pwsh -NoProfile -File .\run.ps1 -Task desktop-smoke`: passed the unbundled Tauri release build, 15/15 Rust tests, and 11/11 native IPC browser cases.

## 2026-08-23 — Project-integrity gate, interrupted-orbit cleanup, and static model transactions

- Added a local project-integrity guard for durable-doc presence, executable TODO fields, research-inbox review status, relative frontend imports, and Rust module declarations. Its focused workflow is routed through `summary_bank.json` and runs before context and application verification.
- Hardened `SimpleOrbit` so touch cancellation, window blur, and disposal cannot leave a stale drag active; added a focused regression covering both interruption paths.
- Added guarded static-submodel duplicate/delete actions to Model. Explicit parent/index structural history restores exact placement, static duplicates own cloned geometry/material/texture resources, and bones, skinned subtrees, unsupported sources, and animation targets fail closed before mutation.
- Added unit and OBJ browser coverage for duplicate/delete guards, exact undo/redo, resource isolation, and GLB export persistence. Reconciled app state, user notes, test ownership, review evidence, TODO review date, and history; the remaining P2/P3 items stay active with duplicate/delete removed from the Model subtasks.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed with 28 groups, 40.5 KiB default orientation, zero warnings, 7/7 context-bank tests, and 4/4 project-integrity tests.
- `npm.cmd run test:unit -- --test-name-pattern "touch orbit|resets orbit"` from `source/frontend`: passed the focused 53-test registration slice, including both orbit interruption cases.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 326/326 frontend units across 52 files, Rust fmt/clippy/check, and 13/13 Rust tests.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: passed 67/67 browser cases; runner-owned ports 5173 and 1420 were clear after cleanup.

## 2026-08-20 — Native read race hardening and context-route cleanup

- Closed the native read size-of-check/size-of-use gap by opening the authorized canonical file once, rejecting non-regular paths, and bounding the observed stream to 256 MiB plus one sentinel byte before returning data.
- Tightened the Rust SMF envelope parser to reject pre-header, overlapping, undersized, and truncated section offsets before exposing desktop metadata.
- Removed the unused private frontend utility re-export barrel and its stale context-bank path; live code already imports each utility from its owning module.
- Reconciled `APP_STATE.md`, `TODO.md`, `summary_bank.json`, and this history entry with the new native boundary and route ownership.

### Verification

- Focused verification before the full gate: `cargo fmt --all -- --check`, `cargo test --all-targets` (13/13), frontend `test:unit` (323/323), and app/test typechecks all passed.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with context validation, main-safety checks, lint coverage, ESLint, app/test typechecks, the production-`any` guard, Vite build and entry-chunk checks, 323/323 frontend units across 52 files, Rust fmt/clippy/check, and 13/13 Rust tests.

## 2026-08-13 — Browser certification and safe main synchronization

- Completed the post-fix browser certification: the focused static-root preparation, guarded rename, and sibling reorder flows passed, then the full Playwright suite passed 66/66 with the approved local browser process. The earlier unprivileged `spawn EPERM` result is retained only as a managed-sandbox launch limitation, not a product test failure.
- Replaced unsafe, duplicated local push/pull automation with shared main-only guards. The controls now require the configured existing origin and `main`, reject active operations, unsafe token state, and mismatches, use a clean fast-forward pull and ordinary post-verified push, and stop for manual resolution instead of force-syncing or selecting conflict sides.
- Added `scripts/git-main-safety.test.mjs` to the root `verify` gate, updated the local Git-control labels, narrowed the overlapping context-bank route, and moved completed browser certification out of the active authoring backlog.

### Verification

- `node --test scripts/git-main-safety.test.mjs`: 2/2 passed, including current-worktree preflight before credential access.
- `pwsh -NoProfile -File .\run.ps1 -Task context`: passed with 27 groups, 39.3 KiB default orientation, zero warnings, and 7/7 context-bank tests.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with the main-safety test, lint/type/build/chunk/production-boundary checks, 323/323 frontend units across 52 files, and 10/10 Rust tests.
- `npm.cmd run test:e2e -- --reporter=line --workers=1`: passed 66/66 with approved local browser-process access.

## 2026-08-12 — Static-root export integrity, shared geometry preparation, and reversible model authoring

- Hardened static-root skin preparation with all-mesh preflight, fail-closed existing-skinned detection, collision-free root naming, and per-mesh world bind matrices. Transformed roots now deform from their actual placement, and a later invalid mesh cannot leave earlier geometry partially mutated.
- Replaced duplicated GLB/FBX/OBJ UV/normal/tangent setup with one tested geometry-attribute contract. Tangents are generated only for compatible source UV/normal data and valid indexed triangles, so non-indexed exported triangle soup no longer emits a Three.js error during validation re-import.
- Made FBX texture readiness waits concurrent under one bounded timeout and cleared the manager timer on early settlement.
- Added focused static-preparation and geometry tests plus a Rig browser flow for prepare/diagnose/roundtrip/export/undo/redo/replacement behavior. Updated non-SMF export wording to name prepared OBJ/FBX sources accurately.
- Added guarded single-selection rename for GLB/FBX/OBJ Outliner items. Rename shares the reversible name/visibility/selection snapshot and global history contract, blocks binding-unsafe, duplicate, animated-target, bone, and source-owned SMF names, and is proven through GLB export/re-import.
- Added guarded same-parent sibling reorder for non-SMF Outliner items. Its ID-only snapshot restores exact child order without retaining a cyclic Three scene graph, preserves interleaved rig/non-Outliner children, participates in global chronology, and is proven through GLB export/re-import.
- Added the inline rename and move-up/down workflows plus export-format browser registrations. Consolidated duplicated Node `FileReader` export-test setup into one helper and replaced coarse generated-GLB fixture caches with one option-keyed cache so texture/material/sibling variants cannot reuse incompatible bytes.
- Reconciled current app/user/test docs, removed stale suite totals from dated visual QA, retained only measurable forward work in TODO, recorded the recurring tangent hazard, and organized 26 context groups with separate model-material, model-authoring, and shared geometry-preparation routes.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 26 context groups at 38.8 KiB default orientation, lint/type/build/chunk/production-boundary checks, 323/323 frontend units across 52 files, and 10/10 Rust tests.
- Focused geometry/static-preparation/FBX and model-outliner/rename/reorder/GLB recovery commands passed with no failures; direct fixture generation produced distinct option variants; `npm.cmd run test:e2e:list` discovered 66 browser cases across eight specs.
- The static-root browser case exposed the pre-fix tangent error only at its final browser-error gate after all functional assertions. The post-fix browser rerun was denied by the local execution-approval usage limit; the repaired static-root and new rename/reorder cases remain explicitly certification-open rather than being reported as browser-green.

## 2026-08-09 — Integrity pass, context routing, and focused-unit runner

- Audited current docs, code and test import surfaces, production TODO/stub/any markers, async cleanup seams, context routes, and the active backlog. No broken imports/exports or production stubs were found.
- Repaired `run-unit-tests.mjs` so extra Node test flags are forwarded while deterministic test-file discovery is preserved; focused commands now provide truthful feedback instead of silently running every case.
- Added viewport-support and missing feature/test/state routes to `summary_bank.json`, corrected the OBJ loader comment to match `OBJLoader`'s static-only behavior, and kept the six active P2/P3 TODO contracts unchanged because none is complete.

### Verification

- `npm.cmd run verify` from `source`: passed with lint/typechecks, build/chunk guards, 307/307 frontend units across 50 files, Rust checks, and 10/10 Rust tests. Managed-environment Rust path-canonicalization warnings were nonfatal.
- `node scripts/verify-context-bank.mjs`: passed with 24 groups, 36.6 KiB default orientation, and zero warnings; `node --test scripts/context-bank.test.mjs`: 7/7 passed.
- `npm.cmd run test:unit -- --test-name-pattern "animation duration formatting"` from `source/frontend`: passed with the matching duration-formatting case while all 50 discovered files still loaded.
- `npm.cmd run test:e2e -- tests/animation.spec.ts tests/skin.spec.ts --reporter=line --workers=1` from `source/frontend`: the unprivileged sandbox attempt was blocked before test bodies by managed Chromium `browserType.launch: spawn EPERM`; the same bounded command with approved local process access passed 13/13.
- `npm.cmd run test:e2e -- --reporter=line --workers=1` from `source/frontend`: passed the complete 63-case browser inventory with approved local process access.

## 2026-08-09 — Animation display and Skin telemetry reconciliation

- Repaired the Animate duration fields so IEEE-754 display noise such as `0.30000000000000004` is shown as `0.3`; numeric duration normalization and edit semantics remain unchanged.
- Reconciled declarative and imperative Skin viewport telemetry: pose and live-warning markers are declared on the canvas, reapplied when pose or editor mode changes, and no longer removed by view-mode cleanup. Transient brush telemetry remains cleaned when leaving Skin.
- Added focused unit contracts for stable duration formatting and Skin telemetry transitions.

### Verification

- `npm.cmd run test:e2e -- tests/animation.spec.ts tests/skin.spec.ts --reporter=line --workers=1`: passed 13/13 focused browser cases.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with context validation, lint/typechecks, production build/chunk guards, 307/307 frontend units across 50 files, and 10/10 Rust tests.

## 2026-08-08 — Skin diagnostics and paint-pose safety

- Completed the P1 skin diagnostics slice: the Skin workspace now exposes raw four-slot influence details for hovered vertices, aggregate invalid-reference/weight/unweighted counts, stable issue codes, and an influence legend independent of export materials.
- Added real Rest / Bind, Frozen Current, and Live Animation brush sampling contracts. Frozen Current captures bone matrices until the mode changes; Live Animation follows the mixer and shows an explicit safety warning; viewport telemetry records the selected mode.
- Added pure diagnostics and pose-position/index tests plus a browser registration covering diagnostics and pose-mode telemetry. The active frontend inventory is 305 unit tests across 50 files and 63 browser cases across eight suites.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with context validation, lint/typechecks, production build/chunk guards, 305/305 frontend units, and 10/10 Rust tests.
- `npm.cmd run test:e2e:list`: discovered 63 browser cases. Runtime browser proof remains subject to the documented managed Chromium `spawn EPERM` launch boundary.

## 2026-08-08 — Animation trim and locked-channel safety

- Completed the P1 animation authoring slice: finite range trim samples both boundaries and shifts retained authored keys, while the Animate workspace exposes trim bounds and one-step workspace undo/redo.
- Added per-clip locked-bone state with source-SMF lock discovery, UI lock/unlock, scoped/viewport edit guards, retime/trim fail-closed protection, clip CRUD propagation, and SMF lock-list export preservation.
- Added pure transform, controller, export, and browser regression coverage. Current frontend inventory is 300 unit tests across 49 files; browser inventory is 62 cases across eight suites.

### Verification

- `npm.cmd run typecheck` from `source`: passed.
- `npm.cmd run test:unit` from `source`: passed with 300/300 tests across 49 files.
- The new `animation.spec.ts` trim/lock case is registered in the 62-case browser inventory; runtime proof remains subject to the existing managed Chromium `spawn EPERM` launch block recorded in `docs/dev/review.md`.

## 2026-08-08 — Static-root history safety and current-state reconciliation

- Repaired the static non-SMF root-preparation path so mesh promotion is reversible, preserves original skin attributes on undo, reapplies deterministically on redo, and participates in the dirty replacement guard.
- Added focused restore/reapply coverage, routed the static-root module through the Rig summary-bank group, and updated app/user/test state docs plus the model-authoring backlog with the remaining browser/export proof gap.
- Reconciled current verification inventory to 296 frontend unit tests across 49 files and retained the browser launch limitation as harness-blocked evidence rather than a product result.

### Verification

- `npm.cmd run verify` from `source`: passed with 296/296 frontend units, all lint/type/build/chunk/production-boundary checks, and 10/10 Rust tests.
- `node scripts/verify-context-bank.mjs` and `node --test scripts/context-bank.test.mjs`: passed with 23 groups and no warnings.
- `npm.cmd run test:e2e:list`: discovered 61 cases. Full browser execution was attempted with `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye` but was blocked before test bodies by managed `browserType.launch: spawn EPERM`; ports 5173/1420 were clear after the owner session was stopped.

## 2026-08-06 — Repo integrity, I/O boundaries, and browser regression repair

- Reconciled the app/user/test/controller docs with the current implementation, reduced the root README and review snapshot, removed completed prose from the active backlog, and added measurable sidecar-import and evidence-led modularization tasks.
- Reorganized `summary_bank.json` into 23 validated groups by adding the external-model-resources issue route, routing strict native payload validation through the Tauri subsystem, and replacing stale current-head progress notes with stable verification guidance.
- Centralized animation scope keyframe labels, restored Auto Skin algorithm context for equivalent strokes, and stabilized post-stroke hover telemetry. These changes repaired four product assertions found by a full browser audit.
- Made browser file-read failures visible instead of cancel-like, added strict native IPC byte normalization, added unit/native/lifecycle regressions, and removed doubled punctuation from load guidance.
- Added a safe browser inventory script and retained the tested lightweight utility barrel after test typechecking proved it was a contract surface rather than dead production syntax.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed with 292/292 frontend units across 48 files, 10/10 Rust tests, all lint/type/build/chunk/production-boundary checks, and 23 context groups at 36.7 KiB default orientation with zero warnings.
- `pwsh -NoProfile -File .\run.ps1 -Task test:e2e -NoGenEye`: 61/61 passed across eight browser suites.
- `npm.cmd run test:e2e:list`: discovered the same 61 cases without launching them.
- Focused animation/lifecycle/skin browser slice: 21/21 passed; malformed-native-payload browser case passed; ports 5173 and 1420 were clear after the complete run.

## 2026-08-03 — Scoped animation key authoring and hostile-name hardening

- Added Bone/Branch/Full Rig scope resolution from the selected hierarchy, one history transaction per scoped insert/update/delete/move, unioned timeline markers, and a guarded scope selector in Animate.
- Added skeleton fingerprints and source-scope metadata to the animation clipboard. Paste now rejects changed skeletons, mismatched scopes, and missing target bones without mutation.
- Hardened animation edit and clipboard maps with null-prototype records so valid user/model names such as `__proto__` cannot turn into prototype reads or writes. Pose construction also treats snapshot entries as own keys only.
- Added bulk helper, hostile-name, controller, and browser coverage for scoped edits and one-step undo.
- Added bounded clip duration set/extension as a first-class animation edit. Shortening below the latest authored/source key fails closed until trim semantics exist; duration changes share the animation-workspace history and export path.
- Added bounded clip retime as a first-class animation edit. Source tracks and authored keys scale together, relative playback time is preserved, and explicit shorter durations now survive SMF export.

### Verification

- `npm.cmd run test:unit`: 290/290 passed across 47 discovered unit-test files.
- `npm.cmd run typecheck`, `npm.cmd run typecheck:test`, and `npm.cmd run lint`: passed.
- The scoped and retime browser assertions reached their product flows without assertion failures; managed execution then reported only `browserContext.close: spawn EPERM`, so it is harness-blocked rather than browser-green evidence. Exact cleanup left ports 5173/1420 clear.

## 2026-08-03 — Animation validation and skin-overlay cadence

- Added a shared animation-skeleton validation boundary. New animation creation now fails closed for missing, empty, unnamed, or duplicate bone names instead of emitting ambiguous Three.js tracks; pose snapshots use own-key handling for hostile names such as `__proto__`.
- Made posed Skin pts refresh cache pose matrices and position/skin attribute versions, skip unchanged viewport ticks, reuse per-overlay scratch vectors, and batch skeleton updates across changed overlays. Display-only ownership and disposal remain unchanged.
- Added unit coverage for animation validation, hostile snapshot keys, duplicate-name controller status, and unchanged/changed overlay cadence. Added a browser regression for Skin Set target weight, flow, and falloff telemetry.

### Verification

- Focused `npm.cmd run test:unit -- --test-name-pattern "animation creation|animation authoring controller|skinPointOverlay"`: 279/279 discovered tests passed at that slice; the runner currently executes the full discovered set while applying the name filter to Node's test process.
- `npm.cmd run typecheck` and `npm.cmd run lint`: passed.
- The new browser case is included in the current 58-case discovery; managed browser execution remains subject to the documented `browserContext.close: spawn EPERM` teardown boundary.

## 2026-08-03 — Pose-based animation creation and skin authoring semantics

- Added a bounded Animate-panel flow for creating a named clip from either the canonical load-time Rest pose or the current local bone pose. It supports models with zero source clips, creates complete position/quaternion tracks for named skeleton bones, and records one reversible animation-workspace transaction.
- Separated Skin Set mode's Target weight from brush flow and falloff. Set blends toward the bounded target; Add/Subtract retain incremental behavior.
- Made the display-only Skin pts overlay follow posed skinned vertices during the viewport loop while keeping runtime source links outside serializable `userData`.
- Added focused unit coverage for pose capture/clip construction, controller history/metadata, explicit skin targets, and posed overlay refresh, plus a browser regression for create/undo/redo.
- Updated app-state, user, review, backlog, history, and summary-bank documentation to match the current feature contract and remaining old-editor parity work.

### Verification

- `npm.cmd run test:unit`: 275/275 passed across 46 discovered unit-test files.
- `npm.cmd run typecheck`, `npm.cmd run typecheck:test`, and `npm.cmd run lint`: passed.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed, including context validation, production build/chunk checks, frontend units, Rust fmt/clippy/check, and 10 Rust tests.
- The focused new pose-creation browser case reached all assertions with no product assertion failure, then hit managed `browserContext.close: spawn EPERM`; exact cleanup left no listener on ports 5173/1420. This remains harness-blocked evidence rather than a browser-green claim.
- `git diff --check`: passed.

## 2026-08-01 — Context budget and skill-route consolidation

- Raised the focused context-generation ceiling from 180 KiB to 256 KiB while keeping the 27.5 KiB default orientation narrow; the largest active route remains bounded by its own group cap.
- Routed the RustSMF summary-bank overlay through `workflow__context_bank` and added an explicit 96 KiB cap to the archived old-editor reference route.
- Removed repo-local `monolith-modularization` and `pitfall-ledger` copies because the global skills already own those workflows; retained only the project-specific `summary-bank-json` delta.

### Verification

- Context-bank validation, focused context tests, skill frontmatter validation, and the repository verification gate passed after the routing changes.

## 2026-08-01 — Guarded replacement, bounded history, and native I/O ownership

- Added a shared dirty predicate and accessible Cancel/Discard replacement dialog. Browser, drop, and native open paths defer byte materialization until discard is explicit; cancel, stale completion, parse failure, and native/browser errors retain the existing model and authoring state.
- Added a 512 MiB decoded SMF-memory estimate covering texture, mesh, rig, and animation allocations, with checked arithmetic and stable `SMF_DECODED_MEMORY_BUDGET_EXCEEDED` diagnostics.
- Moved native dialog ownership into Rust, authorized reads against dialog-selected canonical paths, removed the arbitrary native write-path command, and routed saves through a Rust-owned save dialog with the shared 256 MiB bound. The frontend now passes typed byte views instead of constructing an explicit number array.
- Aligned the Tauri Rust and frontend dialog-plugin declarations at 2.7.1 after the native smoke audit found the prior manifest-version drift; the frontend does not invoke the JS dialog API, but the declaration is required for Tauri's build contract.
- Added byte-aware editor and skin history limits with oldest-entry eviction, current-edit preservation, and status feedback. Editor history is capped at 64 MiB; skin history is capped at 32 MiB per direction.
- Kept mixer advancement imperative in the viewport and throttled parent timeline publication to a 50 ms display cadence, with immediate setters for scrub and playback intent changes.
- Repaired browser stress-fixture triangle metadata, made dirty-overlap tests explicitly confirm each replacement decision, and kept skin telemetry on the final collected hit so semantic validation and interaction probes remain deterministic.

### Verification

- `npm.cmd run test:unit`: 269/269 passed across 45 discovered unit-test files.
- Frontend app/test typechecks and ESLint passed.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed on the final tree, including context validation, build/chunk checks, 269 frontend tests, Rust fmt/clippy/check, and 10 Rust tests.
- Rust `cargo check --all-targets` and `cargo test`: 10/10 passed, including native path-authority coverage.
- `npm.cmd audit --omit=optional`: found 0 vulnerabilities.
- Current full browser run reached all 56 bodies with no product assertion failures; teardown reported only managed `browserContext.close: spawn EPERM`, and the preview listener was cleaned. Strict visual reached both bodies with the same teardown-only result.
- Current desktop smoke built the unbundled Tauri executable and passed all 10 Rust tests; its native IPC browser phase was stopped after managed teardown failed to complete, with no listener left behind.

## 2026-08-01 — Restored validated GLB/FBX-to-SMF conversion

- Repaired the non-SMF converter's space contract: mesh positions/normals/tangents are baked once into model-root Three space, the binary serializer owns the single Three-to-SMF conversion, and source-root transforms are removed exactly once.
- Captured bind and sampled bone poses as root-relative world dual quaternions so nested parent transforms survive SMF hierarchy reconstruction.
- Replaced direct quaternion-component interpolation with cloned Three animation-mixer sampling and stable frame-time collection.
- Restored compatible non-SMF SMF export and roundtrip actions while retaining diagnostic blocks for static roots, scale tracks, incomplete skin data, semantic failures, and unsupported structure.
- Added numeric parity tests for translated/rotated mesh transforms, nested bind matrices, mixer quaternion interpolation, and the app-facing conversion candidate.

### Verification

- Focused converter/candidate/coordinate slice: 58/58 passed.
- App and test typechecks passed.
- Targeted browser bodies reached the restored conversion assertions; managed Windows `browserContext.close: spawn EPERM` still blocked clean teardown, so no new browser-green claim is made.

## 2026-08-01 — Conversion safety gate and shared model boundaries

- Fail-closed the app-facing GLB/FBX-to-SMF candidate and SMF roundtrip action with `SMF_NON_SOURCE_CONVERSION_UNVERIFIED` after confirming the isolated converter did not yet prove coordinate, rig-space, or animation spatial parity.
- Kept the low-level Three-to-SMF builder available only for focused parity work and updated browser/unit contracts so source-SMF export remains enabled while non-SMF sources use GLB/FBX output.
- Added `smfSemantics.ts` as the shared finite/relational `ImportedSmf` validator for parser, worker fallback, and serializer boundaries; added checks for malformed mesh/skin references, rig cycles, animation times, DQ shape, and texture payloads.
- Fixed constructed SMF node-list parent resolution when a child precedes its parent, and added the regression test.
- Added one 256 MiB model-input limit shared by browser metadata, native/test-injected bytes, and SMF binary input/output; oversized browser files are rejected before `File.arrayBuffer()`.
- Reconciled app/user/test state docs, active TODO done-whens, summary-bank routing, and pitfall-ledger entries.

### Verification

- Focused conversion candidate/converter, semantic-validation, and model-input slice: 34/34 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed; context routing, lint, app/test typechecks, production-any/build/chunk gates, 259 frontend units across 43 files, and 9 Rust tests are green.
- The affected five-case browser slice reached all targeted test bodies, but managed `browserContext.close: spawn EPERM` occurred during teardown; no assertion failure was emitted and ports 5173/1420 were clear after exact test-process cleanup. The result is harness-blocked, not product-green browser evidence.

## 2026-08-01 — Lifecycle cleanup and skin-history indexing

- Made viewport RAF cleanup explicit for zero-valued handles and cleared both frame refs after cancellation.
- Coalesced and canceled browser file-picker focus timers, and canceled FBX texture wait timers as soon as texture loading settles.
- Replaced repeated linear skin-history snapshot searches with a shared mesh/vertex key index; added focused coverage for the indexing contract.

### Verification

- Focused skin unit slice: 21/21 passed; FBX loader slice: 6/6 passed; animation-frame slice: 2/2 passed.
- Frontend app and test typechecks passed; ESLint passed after the timer guard correction.
- Latest system-Chrome Playwright run reached all 55 test bodies but was blocked only by managed teardown `browserContext.close: spawn EPERM`; the earlier complete 55/55 run remains the authoritative browser result for this environment.

## 2026-08-01 — Worker setup cancellation and guidance alignment

- Hardened the SMF codec client against an abort arriving after worker handlers are installed but before the request is posted. The client now rechecks the signal, skips stale `postMessage` work, and safely clears an uninitialized timer during early cleanup.
- Added a focused regression test and updated the current-state/test-contract/context-bank docs. The repo-local modularization and pitfall skills now include the latest global workflow guidance without replacing the RustSMF-specific summary-bank rules.

### Verification

- Focused SMF codec client test: 10/10 passed.
- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed; context validation, lint, typechecks, build/chunk guards, 251 frontend units, and 9 Rust tests are green.

## 2026-08-01 — Weight-preview state restoration audit

- Fixed selected-bone weight preview cleanup so it restores the source color attribute and each material's prior `vertexColors` mode instead of forcing materials to `false`.
- Added focused unit coverage for existing source colors, models without source colors, and invalid selected-bone cleanup. The test runner now discovers 41 files and reports 250 passing frontend unit tests.
- Updated `APP_STATE.md`, the frontend test contract, the legacy shader parity map, the pitfall ledger, and `summary_bank.json` to keep the current behavior and source route explicit.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed; context, lint, typechecks, build/chunk guards, 250 frontend units, and 9 Rust tests are green.
- Focused weight-preview unit test: 3/3 passed.
- A focused four-case skin browser rerun reached its test bodies but was blocked during managed Chrome teardown by `browserContext.close: spawn EPERM`; the prior complete 55/55 browser run remains the authoritative browser result, and the stale server was cleaned up.

## 2026-08-01 — Follow-up browser and legacy-shader audit

- Corrected the Playwright executable override to use `use.launchOptions`, where Playwright actually consumes it; the managed Windows fallback now runs against an explicitly approved installed Chrome executable without changing app configuration.
- Added a served SVG favicon, reused the viewport IK drag helper in visual coverage, froze animated skin fixtures for deterministic brush sampling, and widened probe points to cover narrow quad-view geometry.
- Audited the old selected-bone weight shaders and recorded their four-slot/HSV behavior alongside the current export-safe vertex-color equivalent. The legacy shader paths remain reference material, not an untracked implementation stub.
- Fixed the workspace-transition IK readiness race: browser telemetry now rejects absent coordinates, and newly mounted target handles refresh their world matrix before raycasting. The focused IK case passed 5/5 repeated runs; the full browser suite passed 55/55.
- Completed the dependency audit with `npm.cmd audit --omit=optional`: 0 vulnerabilities reported.

## 2026-08-01 — Integrity and external FBX compatibility pass

- Replaced the hardcoded frontend unit-test list with deterministic recursive discovery.
- Hardened posed skin-brush sampling, invalid skin diagnostics, cache invalidation, viewport resize cancellation, animation snapshot/controller ownership, and latest-intent load/export timing.
- Added bounded SMF reader/writer sections, counts, strings, numeric/range checks, output preflight, native 256 MiB I/O limits, blocking-task adapters, UNC normalization, explicit CSP, and truthful native header-check wording.
- Added current-head browser regressions for skin cancellation/no-op edits, native export cancellation, indexed geometry, material policy, and independent FBX compatibility.
- Added an independently authored Blender 5.0.0 skinned, textured, animated FBX fixture with provenance and a repeatable external validator. The fixture is intentionally test-only and carries no third-party source asset.
- Corrected FBX export integer-array typing and layer metadata so the vendored binary writer is accepted by Blender as well as Three.js. FBX texture loading now waits on the loader-owned resource manager before attaching the scene and removes unavailable maps before render.
- Updated the local Codex skill pack, pitfall ledger, current-state docs, history, and context routing to remove stale paths and repeated progress prose.

### Verification

- `pwsh -NoProfile -File .\run.ps1 -Task verify`: passed after the final changes.
- `npm.cmd run test:e2e -- --reporter=line` with the process-local `RUSTSMF_PLAYWRIGHT_EXECUTABLE` override: 55/55 passed.
- `npm.cmd run test:visual-strict -- --reporter=line` with the same browser override: 2/2 passed.
- `npm.cmd run tauri:build:smoke`: optimized no-bundle Tauri release executable built successfully.
- Canonical `desktop-smoke`: release build, Rust tests, and native IPC browser coverage passed.
- Blender 5.0.0 validated both the committed independent fixture and the app-exported roundtrip: one mesh, two bones, weighted groups, animation curves, embedded material texture.
- `git diff --check`: passed.

## 2026-09-13 — fitted-rig utility closeout

Added explicit-map bind fitting, influence remapping, bounded world-motion baking
with pose restoration, and source-stream-preserving GLB export utilities. Five
focused tests cover mapped frame equivalence, restoration, source byte retention,
influence remapping and invalid maps. The complete private-model comparison and
public saved-job path remain active in TODO.md.

From source/frontend, all commands exited 0: `node --import tsx --test
src/utils/fittedRig.test.ts` (5 tests), `npm run typecheck`, `npm run
typecheck:test`, `npm run lint`, `npm run test:unit` (390 tests), and `npm run
build`. No frontend behavior changed, so this closeout did not repeat the
previously recorded browser/visual matrices.
`pwsh -NoProfile -File run.ps1 -Task context` also passed the repository
integrity and context contracts, including its nine regression tests.
The complete `pwsh -NoProfile -File run.ps1 -Task verify` gate then passed,
including Git/process safety checks, frontend boundaries, Rust formatting,
Clippy, all ten Rust tests and cargo check. All commands exited 0.

## 2026-09-13 — actual fitted export receiving

The first actual-model export exposed a shared-inverse-bind bug: Mario uses
distinct per-mesh skin bindings. Replacing those with one fitted inverse set
introduced up to 408.45 world units of vertex error despite matching bone
frames. Export now preserves each source skin's mapped inverse matrices;
the regression includes two skins sharing joints with different inverse binds.
Leaf nodes also omit empty children arrays and joint buffer views declare their
vertex-buffer target, satisfying GLB validation.

Re-imported original/fitted Mario comparison covers 960 vertices, 18 meshes and
all 37 clips at integer 60 Hz frames; maximum world-space vertex error is
6.091180994014376e-7. The separate private artifact and report are retained in
the receiving game's ignored authoring output, `fitted-motion-vmbV2y` under
`absolute-rig-25e2c5df-132f-4cd4-8b7c-67a0ef4aac5b`. GLB validator reports zero
errors, warnings and hints; unused preserved source accessors remain informational.
This proves sampled export equivalence, not wolf visual acceptance or a public
saved-job workflow. No input model was overwritten.

## 2026-09-13 — repeatable fitted-rig CLI

`npm.cmd run fit-rig -- --job <absolute job.json>` from source now owns the
repeatable fit/bake/export/re-import/vertex-comparison path. It uses bounded
embedded inputs, explicit clip and bone selection, fresh-only output, and writes
a hash-bound report after comparison succeeds. The existing game-ready command
shares its extracted Node Three.js runtime setup with this command.

Actual private receiving produced output SHA-256
`ca38ab66cbecce5f1fceab705b32120a1d335db53ec4d697244ecbf06082503f`:
28 bones, 18 mapped frames, 960 vertices and 37 clips, maximum sampled vertex
error 6.091180994014376e-7. The receiving game's diagnostic folder contains
`fit-rig-job.json`, `fit-rig-cli.log` and `cli-fitted-20260913/report.json`.
Repeating the exact command exits 1 with EEXIST and leaves the model hash unchanged.
Seven focused tests and all 392 unit tests pass; the comparison regression also
proves that a deliberate half-unit vertex displacement is detected and input
poses are restored. This closes command reproducibility, not visual acceptance.
The full local `pwsh -NoProfile -File run.ps1 -Task verify` gate passed, exit 0,
including 392 frontend tests, ten Rust tests, build, lint, typechecks, context,
Git/process safety, Clippy and formatting. The receiving game retains the log
as `.artifacts/fighter-authoring/fit-rig-cli-verify.txt`.

## 2026-09-13 — three-state comparison viewer

Implemented `fit-rig-preview`, a fixed-resource, hash-checked loopback viewer of
source, fitted source and template/target. It shares clip/frame, camera and bones
controls and half-speed playback. Route tests verify executable module MIME,
unknown-route/method rejection and stale-source refusal. Browser receiving in
Chrome covered all 37 available clips in the selector, explicit idle/jab/walk/
special/jump/damage frames from front/side views, frame 18 recovery, bones,
play/pause and 600-pixel narrow layout with no horizontal overflow or app error.
The first review fixed clipped models and float-rounded terminal-frame omission.

Captures under `D:/GaimEngine-build/wolf-visual-receiving-20260913/compare-*`
show identical original/fitted Mario poses. Wolf retains its longer limbs and
narrow hands, so silhouette differs despite transferred direction. The operator
was asked to accept that silhouette or request further stylization. No art
approval or final gameplay acceptance is inferred from the diagnostic view.

The full local verification run passed 393 frontend tests, ten Rust tests,
lint, both typechecks, build and code boundaries; its only failure was context
budget growth. Moving command detail into FITTED_RIG.md and separating the
workflow__fitted_rig route restored the existing orientation/retarget budgets.
The focused `run.ps1 -Task context` rerun passed. Chrome reported zero errors
and warnings. The owned browser and preview process were stopped after capture.

## 2026-09-25 — Game-ready preserve-existing materials

Added the opt-in `rustsmf.game-ready-job.v3` saved-job contract for preserving
materials already present in skinned FBX or GLB targets. GLB inputs must be
self-contained; FBX sidecars are explicit, bounded, local, and resolved only
when referenced. Unsupported or unavailable texture resources and dropped
material assignments fail closed. Existing v2 strict-auto repair behavior and
report format remain available. SIGINT/SIGTERM cancellation is honored before
the atomic generation commit, which completes once started.

The exact staged candidate passed `npm.cmd --prefix source run verify`: lint,
both typechecks, production build and guards, 493 frontend unit tests, ten
Tauri tests, ten pose-contact tests, and the native/wasm checks. The focused
saved-job/generation/read tests passed 18/18 after test typecheck. The candidate
also passed `node scripts/verify-context-bank.mjs` (44 groups) and
`node scripts/verify-project-integrity.mjs`. No installer or Windows OS-dialog
evidence was part of this CLI-only change.

## 2026-09-26 — per-clip scale transfer and portable transition bake

Closed out opt-in, neutral-relative per-clip bone-scale transfer through the
retarget core, profiles, and saved-job validation, plus the portable Rust
transition-bake v1 API and its native/WASM fixtures, receipt, and browser probe.
The transition API keeps support scheduling, consumer adaptation, and asset
acceptance with callers.

`pwsh -NoProfile -File .\run.ps1 -Task verify` passed on the workspace: frontend
build, 500 frontend unit tests, 10 Tauri tests, project integrity (17 checks),
context validation (44 groups and 10 regressions), selected-publish Git safety
(9 regressions), and process ownership checks (2). The exact staged candidate
also passed `npm.cmd --prefix .\source run verify` in an isolated Git-backed
snapshot, including all 16 pose-contact tests, Clippy, native and WASM checks.
Snapshot context and project-integrity validation passed (10 and 17 tests).
The transition browser probe passed there with 9 corrected frames and exact
native/WASM local-TRS bit parity, fingerprint `61931913f4cced0d`, on Chromium
148. `git diff --check` passed.

## 2026-09-27 — Pose-contact redistribution permission

The repository operator/rights holder explicitly authorized committing and
pushing the exact pinned pose-contact v1 and transition-bake v1 source modules,
plus compiled native/WebAssembly runtimes, into `Shoozes/fight-game-study`.
Recorded the recipient-limited permission and both SHA-256 pins in
`POSE_CONTACT.md`. This does not grant a general crate license. Preserve the
`Shoozes/RustSMF` source attribution and carry the selected `libm 0.2.16`
license/notice. No receiving checkout was changed and nothing was published.

<!-- AI-edited: 2026-10-16T01:32:30-04:00 | agent=Codex/root | task=production-integration | change=closed source-bound production acceptance and recorded cleanup limits -->

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=animal-chain-review | change=recorded reproduced deform-boundary repair and source-specific focused proof -->

<!-- AI-edited: 2026-10-16 | agent=Codex/root | task=reliability-review | change=recorded OBJ failure regression, final checks and exact native cleanup -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-plural-union-boundary | change=closed bounded union sampling with renewed runtime proof and retained physical failures -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-union-review-cleanup | change=recorded source-bound review recheck and scoped record cleanup -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-residual-attribution | change=recorded complete read-only attribution and one bounded producer pass-down -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-union-publication | change=bound reviewed union and attribution progress to guarded publication and owned cleanup -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-current-source-qualification | change=closed current-source receiving and retained physical limits -->

<!-- AI-edited: 2026-10-24 | agent=Codex/root | task=p7c-span-review-cleanup | change=fixed shared ticks and selected proof renewal -->

<!-- AI-edited: 2026-10-25 | agent=Codex/root | task=p7c-new-source-renewal | change=closed renewal and retained physical failures -->
