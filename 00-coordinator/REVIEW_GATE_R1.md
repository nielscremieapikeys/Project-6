# PR review-gate R1

Coordinator-owned read-only prototype. Run from repository root: `node --test 00-coordinator/review-gate.test.mjs` (Node 22+).

Use reviewScope with the full paginated PR file list (including previous_filename for renames), reported changed_files count, base/head branch names and exact reviewed/current commit SHAs. Re-fetch the heads immediately before a merge. reviewApprovalRegistry checks basic structure, duplicate active IDs and active/candidate entry collisions. A passed result is always manual-review-required; mergeAuthorized is always false.

Limitations: no automatic GitHub hookup or CI enforcement, no source/geometry hash comparison, no symlink/submodule detection, no geometry/visual validation, no dependency approval verification. Manual review remains mandatory. Existing APPROVALS.json is untouched. No changes to specialists' files. These executable coordinator files are not merely documentation; use CONCURRENCY R2 dependency assessment and continue independent specialist studies without adopting unrelated review-gate code.

## Test report
Local Node v22.16.0: 15 tests passed, 0 failed (mock PR and approval registry data), exit 0. No new model tests or renders in this round. Tested SHA-256:
- review-gate.mjs: f2050dcdaac471c8324a7f6c2725407cd16c9ad5a11a211eb8b8f56a43b740c2
- review-gate.test.mjs: bad26c30820a2cfb8ca77bd3d2c5c1ff775d909c791a2af12df8a36d7ea6b3c6

## Repository snapshot
Read main ef9b4f5f277a0f40941997a4d655317e0bd47212: all ten work branches matched main; PR #1 merged; no new open PRs; issues #2–10 each have a coordinator response. All departments remain released for prototypes/studies under WORK_RELEASE_R1. No further geometric approval or Higgsfield deployment authorized. Coordinator does not open a PR to its own main branch under current role rules.
