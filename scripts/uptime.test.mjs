import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { attempt, page } from "./uptime.mjs";

const serve = async (answer) => {
  const s = createServer(answer).listen(0, "127.0.0.1");
  await new Promise((r) => s.once("listening", r));
  return { url: `http://127.0.0.1:${s.address().port}/`, stop: () => s.close() };
};
const html = '<title>Right</title><script src="/a.js"></script>';

test("a page passes only with its title, its assets and a live server", async () => {
  let broken = "";
  const s = await serve((q, r) => {
    const js = q.url === "/a.js";
    if (broken === "asset" && js) return r.writeHead(200, { "content-type": "text/html" }).end("");
    if (broken === "origin" && q.url.includes("uptime=")) return r.writeHead(502).end("");
    r.writeHead(200, { "content-type": js ? "text/javascript" : "text/html" }).end(js ? "" : html);
  });
  await page(s.url, "Right");
  await assert.rejects(page(s.url, "Wrong"), /titled/);
  broken = "asset";
  await assert.rejects(page(s.url, "Right"), /a\.js answered 200 text\/html/);
  broken = "origin";
  await assert.rejects(page(s.url, "Right"), /answered 502/);
  s.stop();
});

test("only a lasting failure is reported", async () => {
  let n = 0;
  await attempt(async () => { if (++n < 3) throw new Error("blip"); }, 1);
  assert.equal(n, 3);
  await assert.rejects(attempt(async () => { throw new Error("down"); }, 1), /down/);
});
