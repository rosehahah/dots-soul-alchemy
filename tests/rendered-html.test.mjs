import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Dots soul alchemy experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Dots 灵魂炼金炉<\/title>/i);
  assert.match(html, />灵魂列表</);
  assert.match(html, /潮汐梦境/);
  assert.match(html, /直接和 潮汐梦境 说话|直接和[^<]+说话/);
  assert.match(html, /最小.*soul chat|minimal soul chat/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("falls back to browser-local conversation storage for portable deploys", async () => {
  const [page, route, readme, vercelConfig] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/api/conversations/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /fetch\("\/api\/conversations"/);
  assert.match(page, /persistConversation/);
  assert.match(page, /storageMode === "local"/);
  assert.match(route, /浏览器本地存档/);
  assert.match(route, /status: 401/);
  assert.match(readme, /Vercel/);
  assert.match(readme, /本地存档/);
  assert.match(vercelConfig, /"buildCommand": "npm run build:vercel"/);
});
