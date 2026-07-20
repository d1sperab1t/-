# Cross-Border Growth Poster Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, single-page recruitment poster for the ¥12,800 从山野到城市跨界成长计划.

**Architecture:** A single server-rendered page component supplies all content sections. One global stylesheet owns layout, responsive behavior, visual tokens and pure-CSS decorative motifs; no external images or state are required.

**Tech Stack:** Vinext, React, TypeScript, CSS.

## Global Constraints

- Use confirmed Chinese benefit wording exactly where values and conditions are stated.
- Do not call participants 「记路家」; retain it only in the official identity title.
- Use a pure-color Hero with a documented CSS image-placeholder region.
- Keep the page keyboard-accessible and usable at 360px wide.

---

### Task 1: Replace the starter page with recruitment content

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write the recruitment page structure**

Create semantic `header`, `main`, `section` and `footer` regions. Include Hero, three-step growth loop, identity cards, five benefit cards, value table, target audience list and final CTA. Use only static React data arrays for repeated cards.

- [ ] **Step 2: Add document metadata**

Set title to `从山野到城市｜跨界成长计划` and describe the plan in Chinese. Remove starter preview metadata and imports.

- [ ] **Step 3: Verify page output**

Run `npm run build` after implementation. Expected: build completes without TypeScript or JSX errors.

### Task 2: Create the poster visual system and responsive layout

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Define visual tokens and type hierarchy**

Add deep-green, slate, paper and orange color tokens; build display, title, body, label and numeric scales with Chinese-safe font fallbacks.

- [ ] **Step 2: Style all content sections**

Implement a full-width pure-color Hero, layered CSS grid/topography motifs, card layouts, value table, CTA band, focus-visible outlines and high-contrast text.

- [ ] **Step 3: Add responsive rules**

Collapse grids at tablet and mobile widths, reduce display type safely, preserve button target size and prevent horizontal overflow at 360px.

- [ ] **Step 4: Verify production build**

Run `npm run build`. Expected: successful production output.

### Task 3: Validate the finished page

**Files:**
- Test: `tests/rendered-html.test.mjs`

- [ ] **Step 1: Inspect existing rendered HTML test conventions**

Read the supplied test before modifying it; preserve the starter project’s test runner and patterns.

- [ ] **Step 2: Add content assertions when the test harness supports them**

Assert that rendered output contains the plan name, ¥12,800, ¥1,280 and the confirmed 「全年不限次免费参加」 wording. Do not add a new test framework.

- [ ] **Step 3: Run validation**

Run the project test command if present and `npm run build`. Expected: all available checks pass.
