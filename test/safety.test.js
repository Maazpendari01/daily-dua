import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const read = (f) => readFileSync(join(root, f), "utf8");
const js = readdirSync(join(root, "js")).map((f) => [f, read("js/" + f)]);

test("storage: only ad3: keys, never clear (the money tracker shares this origin)", () => {
  for (const [f, src] of [...js, ["sw.js", read("sw.js")]]) {
    assert.ok(!/localStorage\.clear|sessionStorage\.clear|indexedDB\.deleteDatabase/.test(src), f + " never clears storage");
    const raw = src.match(/localStorage\.\w+/g) || [];
    if (f === "app.js") assert.deepEqual([...new Set(raw)].sort(), ["localStorage.getItem", "localStorage.setItem"], "only the ld/sv helpers touch localStorage");
    else assert.equal(raw.length, 0, f + " does not use localStorage");
  }
  const app = read("js/app.js");
  const keys = [...app.matchAll(/\b(?:ld|sv)\(\s*["'`]([^"'`]+)/g)].map((m) => m[1]);
  assert.ok(keys.length >= 5);
  for (const k of keys) assert.ok(k.startsWith("ad3:"), "key " + k);
});

test("service worker only manages its own caches and lists real files", () => {
  const sw = read("sw.js");
  assert.match(sw, /const VERSION = "daily-dua-v\d+"/);
  assert.match(sw, /startsWith\("daily-dua-"\)/, "activate only deletes daily-dua caches");
  const files = [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1]);
  for (const f of files) assert.ok(f === "" || existsSync(join(root, f)), "exists: " + f);
  for (const f of ["index.html", "css/app.css", "js/app.js", "js/data.js", "js/library.js", "js/hijri.js", "manifest.webmanifest"])
    assert.ok(files.includes(f), "cached: " + f);
});

test("manifest and icons make it installable", () => {
  const m = JSON.parse(read("manifest.webmanifest"));
  assert.equal(m.name, "Daily Dua");
  assert.equal(m.start_url, "./");
  assert.equal(m.scope, "./");
  assert.equal(m.display, "standalone");
  for (const size of [192, 512]) {
    const icon = m.icons.find((i) => i.sizes === `${size}x${size}`);
    assert.ok(icon, "icon " + size);
    const png = readFileSync(join(root, icon.src));
    assert.equal(png.toString("hex", 1, 4), "504e47", "is a PNG");
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }
});

test("index.html loads the app as a module and registers nothing external", () => {
  const html = read("index.html");
  assert.match(html, /<script type="module" src="js\/app\.js"><\/script>/);
  assert.match(html, /rel="manifest" href="manifest\.webmanifest"/);
  assert.match(read("js/app.js"), /serviceWorker\.register\("sw\.js"/);
});
