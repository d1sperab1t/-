import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("editorial poster retains the confirmed program terms", async () => {
  const html = await readFile(new URL("../outputs/index.html", import.meta.url), "utf8");
  await access(new URL("../outputs/assets/hero-paraglider.jpg", import.meta.url));
  assert.match(html, /assets\/hero-paraglider\.jpg/);
  assert.match(html, /¥12,800/);
  assert.match(html, /¥1,280/);
  assert.match(html, /全年不限次免费参加/);
assert.match(html, /跨界成长计划/);
assert.match(html, /site-nav/);
});
