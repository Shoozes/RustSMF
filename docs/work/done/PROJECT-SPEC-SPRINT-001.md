---
id: PROJECT-SPEC-SPRINT-001
status: done
mode: implement
stage: repo-foundation
git: no-push
created: 2026-12-11T23:56:21Z
---

# Connect Gknome to RustSMF

## Goal

Adopt the local Gknome foundation while keeping RustSMF's launchers,
task routes, project guidance and existing work intact.

## Current state

RustSMF uses the 0.0.005 standard foundation locally. The application
remains at 0.2.1 preview. Adoption leaves the lifecycle at repo-foundation.

## Start here

Read the [project scope](../../PROJECT_SPEC.md), [developer guide](../../dev/README.md)
and [verification guide](../../PROOF.md). The public application runner is
`run.ps1`. The optional local operator console is `run.cmd`.

## Constraints

Preserve the configured origin, main-only Git guards, public context
budgets, existing local instructions and application tasks. Keep the private
controller and its backups outside source distribution.

## Out of scope

Product releases, publishing, machine-wide installation and changes to
the editor's export behavior.

## Done when

- The guarded adoption and disposable rollback have matching template identities.
- The local controller exposes all original actions and forwards application tasks.
- Public and private context routes validate independently.
- The foundation and focused RustSMF checks pass.

## Verification

On the adopted checkout based on `f088d28`, `run.cmd doctor`,
`run.cmd context-audit` and `run.cmd rustsmf-context-check` passed.
The foundation suite passed 230 assertions. The upstream adopter passed
70 assertions. All 79 public groups and eight local groups validated.

## Completion evidence

The controller retained all 12 actions. The disposable rollback restored
all 13 original files and kept the npm junction intact. The public
integrity and context checks and the Git guard tests passed.

The broader `run.cmd verify` gate failed in three of 752 frontend cases
on each of two runs. Different cases failed with Windows `EPERM` during
a directory rename. A direct serial frontend run reproduced the issue.
All 14 Rust checks passed.

## Follow-up

The [Windows export fixes](../../dev/HISTORY.md#export-staging-20261211)
resolved these failures. The subsequent full verification passed 760 frontend
tests, including all 752 original cases, and 14 Rust checks. Installed-app
and release acceptance remain separate.

---
AI-edited: 2026-12-11T20:01:58-05:00 | agent=Codex/root | task=closeout | change=link resolved Windows export checks to adoption record
