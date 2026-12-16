import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const files = ["index.html", "manifest.webmanifest", "css/app.css", ...readdirSync(new URL("../js/", import.meta.url)).map((f) => "js/" + f)];
const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");

test("no emoji anywhere in the app (the user asked for none)", () => {
  for (const f of files) {
    const m = read(f).match(/[\p{Extended_Pictographic}\uFE0F]/u);
    assert.equal(m, null, f + " has " + (m && m[0]));
  }
});

test("no pictures drawn in the pages: no svg or img", () => {
  for (const f of files.filter((f) => f.startsWith("js/") || f === "index.html")) {
    const s = f === "index.html" ? read(f).replace(/<link[^>]*>/g, "") : read(f);
    assert.ok(!/<svg|<img/i.test(s), f + " draws a picture");
  }
});
