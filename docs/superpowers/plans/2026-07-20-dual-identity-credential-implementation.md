# Dual Identity Credential Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the identity section as two equally weighted founder credentials plus one secondary partner credential.

**Architecture:** Keep the static single-file page architecture. Replace only the identity-section markup and styles in `outputs/index.html`; retain the section ID, content copy, global color variables, and the existing responsive CSS approach. Extend the static Node test to assert the credential hierarchy is present.

**Tech Stack:** Semantic HTML, inline CSS, Node.js built-in test runner.

## Global Constraints

- Modify only `outputs/index.html` and `tests/editorial-poster.test.mjs`.
- Keep the two official core identity names unchanged and preserve “专属赛事品牌代言人”.
- Use warm paper, deep ink green, and existing signal red; do not add images, gradients, thick shadows, or external dependencies.
- Desktop presents the two CORE credentials with identical visual priority; mobile stacks them before the PARTNER credential.

---

### Task 1: Assert the credential hierarchy

**Files:**
- Modify: `tests/editorial-poster.test.mjs`

**Interfaces:**
- Consumes: `outputs/index.html` as a UTF-8 static document.
- Produces: Assertions for `identity-credential`, `credential-core`, `credential-partner`, and all three approved identity names.

- [ ] **Step 1: Write the failing test**

Add these assertions inside the existing test callback:

```js
assert.match(html, /identity-credential/);
assert.match(html, /credential-core/);
assert.match(html, /credential-partner/);
assert.match(html, /Double Young[\s\S]*城市体校联合创始人/);
assert.match(html, /莫沃斯[\s\S]*记路家[\s\S]*联合发起人/);
assert.match(html, /专属赛事品牌代言人/);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/editorial-poster.test.mjs`

Expected: FAIL because `identity-credential`, `credential-core`, and `credential-partner` are not present in the current page.

- [ ] **Step 3: Commit the failing test**

```bash
git add tests/editorial-poster.test.mjs
git commit -m "test: define identity credential hierarchy"
```

### Task 2: Build the two core credentials and partner credential

**Files:**
- Modify: `outputs/index.html: identity-ledger CSS and #identities markup`
- Test: `tests/editorial-poster.test.mjs`

**Interfaces:**
- Consumes: CSS variables `--paper`, `--ink`, `--moss`, `--signal`, `--rule` already defined in `outputs/index.html`.
- Produces: `.identity-credentials`, `.identity-credential`, `.credential-core`, `.credential-partner`, and responsive styles.

- [ ] **Step 1: Replace the identity rows markup**

Replace the current `.identity-rows` block with a `.identity-credentials` wrapper containing two `<article class="identity-credential credential-core">` elements and one `<article class="identity-credential credential-partner">` element. Each core credential must include `01 / CORE` or `02 / CORE`, the official identity title, a one-sentence description, a `DY` or `MW` issuer mark, and a bottom certification line. The partner credential must include `03 / PARTNER`, “专属赛事品牌代言人”, its existing description, and `BP`.

- [ ] **Step 2: Add credential styles**

Replace `.identity-rows` and `.identity-row` rules with CSS that:

```css
.identity-credentials { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: var(--rule); border: 1px solid var(--rule); }
.identity-credential { background: var(--paper); padding: clamp(1.5rem, 3vw, 3rem); }
.credential-core { min-height: 27rem; display: flex; flex-direction: column; }
.credential-partner { grid-column: 1 / -1; display: grid; grid-template-columns: 8rem minmax(0, 1fr) minmax(14rem, .7fr) auto; gap: 1.5rem; align-items: center; }
```

Add internal hierarchy styles for the serial line, title, issuer mark, description, and certification line. Core title size should be `clamp(2rem, 3.1vw, 3.35rem)`; the partner title should be smaller. Use no background gradient and no `box-shadow`.

- [ ] **Step 3: Add mobile rules**

Inside the existing small-screen media query, add:

```css
.identity-credentials { grid-template-columns: 1fr; }
.credential-core, .credential-partner { min-height: auto; grid-column: auto; display: flex; }
.credential-partner { flex-direction: column; align-items: flex-start; }
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/editorial-poster.test.mjs`

Expected: PASS with one passing subtest.

- [ ] **Step 5: Run structural and whitespace verification**

Run:

```bash
rg -n 'identity-credential|credential-core|credential-partner|城市体校联合创始人|联合发起人|专属赛事品牌代言人' outputs/index.html
git diff --check
```

Expected: all markers are shown and no whitespace errors are reported.

- [ ] **Step 6: Commit the completed redesign**

```bash
git add tests/editorial-poster.test.mjs
git add -f outputs/index.html
git commit -m "feat: elevate dual founder identities"
```
