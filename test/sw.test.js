// Runs sw.js against a small fake of the browser's service-worker world.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const code = readFileSync(join(import.meta.dirname, "..", "sw.js"), "utf8");
const BASE = "https://maazpendari01.github.io/daily-dua/";

function world() {
  const store = new Map(); // cache name -> Map(url -> body)
  const net = { online: true, hits: [] };
  const abs = (r) => new URL(typeof r === "string" ? r : r.url, BASE).href;
  const cacheObj = (name) => {
    if (!store.has(name)) store.set(name, new Map());
    const m = store.get(name);
    return {
      async addAll(reqs) { for (const r of reqs) { const res = await fakeFetch(r); if (!res.ok) throw new Error("bad"); m.set(abs(r), await res.text()); } },
      async put(r, res) { m.set(abs(r), await res.text()); },
      async match(r, o = {}) {
        let u = abs(r); if (o.ignoreSearch) u = u.split("?")[0];
        return m.has(u) ? new Response(m.get(u)) : undefined;
      },
    };
  };
  const caches = {
    open: async (n) => cacheObj(n),
    keys: async () => [...store.keys()],
    delete: async (n) => store.delete(n),
  };
  async function fakeFetch(r) {
    const u = abs(r);
    net.hits.push(u);
    if (!net.online) throw new TypeError("offline");
    return new Response("body of " + u, { status: 200 });
  }
  const listeners = {};
  const self = { addEventListener: (t, f) => (listeners[t] = f), skipWaiting() {}, clients: { claim() {} } };
  class Req { constructor(u) { this.url = abs(u); this.method = "GET"; this.mode = "cors"; } }
  new Function("self", "caches", "fetch", "location", "Request", code)(self, caches, fakeFetch, new URL(BASE + "sw.js"), Req);

  async function fire(type, extra = {}) {
    const waits = []; let resp;
    listeners[type]({ ...extra, waitUntil: (p) => waits.push(p), respondWith: (p) => (resp = p) });
    const r = await resp;
    await Promise.all(waits);
    return r;
  }
  const get = (path, mode = "cors") => fire("fetch", { request: { url: new URL(path, BASE).href, method: "GET", mode } });
  return { store, net, fire, get };
}

test("install caches the app; activate keeps other apps' caches", async () => {
  const w = world();
  w.store.set("mmt-v4", new Map([["x", "money"]])); // money tracker cache on the same website
  w.store.set("daily-dua-v0", new Map());
  await w.fire("install");
  await w.fire("activate");
  assert.ok(w.store.has("mmt-v4"), "money tracker cache untouched");
  assert.ok(!w.store.has("daily-dua-v0"), "old own cache removed");
  const own = [...w.store.keys()].find((k) => /^daily-dua-v\d+$/.test(k));
  assert.ok(w.store.get(own).has(BASE + "index.html"));
});

test("opens offline from the cache, including deep links", async () => {
  const w = world();
  await w.fire("install");
  w.net.online = false;
  const page = await w.get(BASE + "?utm=1#quran", "navigate");
  assert.match(await page.text(), /index\.html/);
  assert.match(await (await w.get("js/library.js")).text(), /library\.js/);
});

test("Arabic fonts are kept for offline use", async () => {
  const w = world();
  const css = "https://fonts.googleapis.com/css2?family=Amiri";
  const font = "https://fonts.gstatic.com/s/amiri/v1/a.woff2";
  await w.get(css); await w.get(font);
  w.net.online = false;
  assert.match(await (await w.get(css)).text(), /Amiri/);
  assert.match(await (await w.get(font)).text(), /a\.woff2/);
});

test("if another app deleted our cache, opening the app online fills it again", async () => {
  const w = world();
  await w.fire("install");
  for (const k of [...w.store.keys()]) w.store.delete(k); // e.g. another app's worker cleared caches
  await w.get(BASE, "navigate");
  w.net.online = false;
  assert.match(await (await w.get("css/app.css")).text(), /app\.css/);
});

test("other websites are not intercepted", async () => {
  const w = world();
  assert.equal(await w.get("https://www.youtube.com/results?q=1"), undefined);
});
