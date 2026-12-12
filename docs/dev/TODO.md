# RustSMF TODO

<a id="housekeeping-exceptions--named-scratch-and-owned-build-cache-remain-blocked"></a>
The [live demo](HISTORY.md#live-sable-20261211) now uses themed scrollbars.
Sable playback and scrolling passed in Modern and Classic.

Cleanup is complete for the [Sable verification export](HISTORY.md#sable-export-cleanup-20261211)
and the [earlier export and caches](HISTORY.md#verification-cleanup-20261211).

No product change is queued. The only remaining task applies if a release
will rely on the November 8 Sable observation.

## 1. Recover the attended Sable evidence before release reuse

- What: Locate the original `installed-observation-attended-20261108` run or its archive.
- Why: The recorded pass belongs to the November 2 executable and three-clip fixture.
- Where: [Installed observation](INSTALLED_TEST_SESSION.md#attended-observation-20261108) and [original result](HISTORY.md#installed-attended-observation-20261108).
- When: Only before reusing the November 8 result for a release.
- How: Compare the executable, fixture and captures against the recorded identities. Check the terminal receipt for job exit and unchanged default recovery.
- Done when: The identities and terminal checks match. Otherwise keep the historical result separate from release acceptance.
- Verification: Use the installed runbook and independent output proof. Keep later weight-paint evidence bound to its own package.

---
AI-edited: 2026-12-11T21:37:52-05:00 | agent=Codex/root | task=docs | change=link live Sable checks and retain conditional November recovery
