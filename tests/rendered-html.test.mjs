import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the cross-border growth recruitment page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /从山野到城市/);
  assert.match(html, /跨界成长计划/);
  assert.match(html, /¥12,800/);
  assert.match(html, /¥1,280/);
  assert.match(html, /全年不限次免费参加/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site|codex-preview/);
});
