# Studio Completion Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Complete accessible Studio page-builder UX, DnD, verification, docs, and package release readiness.

**Architecture:** Keep controller/core commands authoritative. UI maps palette and canvas gestures to controller commands; runtime components remain unmodified. Editor-specific slot/drop chrome wraps runtime rendering.

**Tech Stack:** Svelte 5, @horuse/svelte-dnd 1.0.1, lucide-svelte, Vitest, Testing Library, Playwright.

---

### Task 1: Categorized palette and keyboard insertion

**Files:** Modify `src/lib/components/PageBuilder.svelte`; create `src/lib/components/Palette.svelte`, `Palette.test.ts`.

1. Write red tests for category grouping, search, and click insertion into selected compatible destination.
2. Implement category normalization (`definition.category ?? 'Other'`), accessible accordion/search, descriptive add controls.
3. Route insertion through controller slot validation; show toast when rejected.
4. Run `bun run test src/lib/components/Palette.test.ts && bun run check`.

### Task 2: Canvas selection chrome and inspector

**Files:** Create `Canvas.svelte`, `EditableNode.svelte`, `Inspector.test.ts`; modify `PageBuilder.svelte`, `Inspector.svelte`.

1. Write red interaction tests: selection has no nested button roles; text/select fields mutate node props; readonly disables edits.
2. Render selection chrome as non-interactive wrapper plus separate action buttons. Add duplicate/delete keyboard actions.
3. Split inspector into Content/Settings tabs; preserve AutoField custom-field support.
4. Run focused tests and check.

### Task 3: Recursive slot DnD

**Files:** Create `src/lib/dnd/drop-id.ts`, `drop-id.test.ts`, `EditableSlot.svelte`; modify `BuilderSlot.svelte`, `Canvas.svelte`, `PageBuilder.svelte`.

1. Write red tests for stable root/slot drop IDs and decoded target destinations.
2. Add droppables to root and every declared BuilderSlot, draggables per node. Support palette-to-slot insert and node move.
3. Use controller move/insert only after decoding target; report validation errors. Never commit drag preview.
4. Run DnD/core/component tests and check.

### Task 4: Toolbar, responsive behavior, live UX verification

**Files:** Modify `PageBuilder.svelte`, `src/routes/layout.css`; create/update Playwright test.

1. Write red browser test for category palette, add/edit, preview, undo, root reorder, slot insertion.
2. Add viewport control, publish control, responsive panes, focus styles, empty states.
3. Drive dev server with agent-browser; capture snapshot and test typed fields plus DnD.
4. Run Playwright and check.

### Task 5: Consumer/package/docs completion

**Files:** Modify `README.md`, `package.json`, `tests/smoke/public-api.test.ts`; create `LICENSE`; modify `tests/package-smoke/smoke.mjs`.

1. Write/update smoke assertions for `PageBuilder`, CSS, runtime exports, types.
2. Document install, config, custom component/field, controlled value, slots, publish, DnD limits.
3. Add release metadata/license and verify built tarball.
4. Run `bun run prepack && node tests/package-smoke/smoke.mjs`.

### Task 6: Final verification

1. Run `bun run test`, `bun run check`, `bun run prepack`, package smoke, and Playwright.
2. Browser-check localhost Studio no console errors and typed inspector update.
3. Update plan tracker only with verified evidence.
