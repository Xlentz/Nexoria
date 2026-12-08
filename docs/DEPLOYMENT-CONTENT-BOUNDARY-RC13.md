# Nexoria RC13 – Deployment Content Boundary

**Status:** Active production safeguard
**Scope:** Keep editorial workspaces and non-published records out of the public GitHub Pages deployment.

## Why this control exists

The repository contains editorial source data and batch workspaces in addition to the runtime task files. Static hosting makes copied JSON files directly addressable even when the app UI does not show them. The production build therefore sanitizes the generated `dist/content` tree before upload.

## Build behavior

The production build runs:

1. `tsc --noEmit`
2. `vite build`
3. `node scripts/sanitize-deployment.mjs`
4. `node scripts/generate-sw.mjs`

The sanitizer:

- removes directories named `batches`;
- removes standalone batch manifests;
- removes editorial files that are not runtime task packages or the category registry;
- retains only records with `status: "published"` in runtime `tasks.json` files;
- fails on unreadable JSON, invalid task-package structure, or any non-published record that survives the allowlist.

Only the generated `dist/content` tree is modified. Source data in the repository remains unchanged.

## Test-mode removal

The temporary synthetic test-content set, merge script, query-parameter test mode, and sanitizer bypass for `[TEST]` drafts have been removed. There is one public content rule: only `published` records are shipped.

General automated regression tests and editorial quality gates remain in the repository as development tools. They are not bundled into the public app.

## Publication boundary

The current runtime content contains 808 published task records and 34 retired records. The sanitizer excludes retired and all other non-published records from the public build. It does not change authoring statuses or grant editorial approval to source content.
