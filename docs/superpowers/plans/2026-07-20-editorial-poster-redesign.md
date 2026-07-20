# Editorial Poster Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the standalone recruitment poster as a restrained editorial-style web page using the provided mountain photograph.

**Architecture:** `outputs/index.html` remains a single static deliverable with inline CSS and local image dependency. The redesign replaces the current repeated card-grid visual language with section-specific editorial grid layouts, thin rules and measured type scales.

**Tech Stack:** HTML5, CSS3, Node.js test runner.

## Global Constraints

- Keep all formal benefit copy, ¥12,800 price, ¥1,280 × 10 subsidy, and 「人生首野」全年不限次免费参加 wording.
- Keep `outputs/assets/hero-mountain.jpg` as the only Hero image asset.
- Do not call members 「记路家」; retain it only in the official founder identity title.
- Do not use glass cards, neon colors, generic card grids, or more than one primary CTA.
- Preserve a usable single-column layout at 360px width.

---

### Task 1: Add an editorial-poster content test

**Files:**
- Create: `tests/editorial-poster.test.mjs`
- Consumes: `outputs/index.html`, `outputs/assets/hero-mountain.jpg`
- Produces: a Node test that protects the confirmed copy and required image reference.

- [ ] **Step 1: Write the failing test**

```js
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("editorial poster retains the confirmed program terms", async () => {
  const html = await readFile(new URL("../outputs/index.html", import.meta.url), "utf8");
  await access(new URL("../outputs/assets/hero-mountain.jpg", import.meta.url));
  assert.match(html, /assets\/hero-mountain\.jpg/);
  assert.match(html, /¥12,800/);
  assert.match(html, /¥1,280/);
  assert.match(html, /全年不限次免费参加/);
  assert.match(html, /野外刊物/);
});
```

- [ ] **Step 2: Run the new test before the redesign**

Run: `node --test tests/editorial-poster.test.mjs`

Expected: FAIL because the existing page does not include the `野外刊物` design marker.

- [ ] **Step 3: Commit the test with the redesign**

Run: `git add tests/editorial-poster.test.mjs outputs/index.html && git commit -m "feat: redesign standalone poster as editorial layout"`

### Task 2: Rebuild the standalone page hierarchy

**Files:**
- Modify: `outputs/index.html`
- Consumes: the final design specification and the mountain asset.
- Produces: a complete responsive, static page with semantic sections and editorial CSS classes.

- [ ] **Step 1: Replace the Hero markup**

Use a semantic `header` with `hero-cover`, `issue-line`, `cover-title`, `cover-subtitle`, and `cover-meta` elements. Keep the photo full width; render only the brand, two-line main title, plan label, and issue information over the image. Move price and CTA to the later application section.

- [ ] **Step 2: Replace repeated card layouts**

Use `identity-ledger` for the three identities and `benefit-ledger` for the five benefits. Each row must contain an ordinal, title, explanatory text, and a thin bottom border rather than a raised box.

- [ ] **Step 3: Introduce section-specific hierarchy**

Use `editorial-intro` for the manifesto, `value-spread` for the dark value section, and `application-spread` for the final call to action. Define CSS custom properties named `--paper`, `--ink`, `--moss`, `--clay`, and `--rule`.

- [ ] **Step 4: Add mobile rules**

At `max-width: 720px`, collapse multi-column layouts, reduce the cover title using `clamp(3.4rem, 15vw, 5.6rem)`, keep columns in document order, and set the primary CTA to a full-width tap target.

### Task 3: Verify the redesign

**Files:**
- Test: `tests/editorial-poster.test.mjs`

- [ ] **Step 1: Run the poster test**

Run: `node --test tests/editorial-poster.test.mjs`

Expected: PASS with one passing test.

- [ ] **Step 2: Check the standalone file structure**

Run: `rg -n "hero-cover|identity-ledger|benefit-ledger|value-spread|application-spread" outputs/index.html`

Expected: all five required editorial section class names appear in the file.

- [ ] **Step 3: Commit the completed redesign**

Run: `git status --short && git add tests/editorial-poster.test.mjs outputs/index.html && git commit -m "feat: redesign standalone poster as editorial layout"`

Expected: the commit contains the test and page source; the ignored `outputs/` directory may require an explicit `git add -f outputs/index.html` if the project deliberately excludes deliverables.
