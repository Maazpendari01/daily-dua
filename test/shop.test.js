import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { D, R } from "../js/data.js";
import { DUAS, DUA_CATS, HADITH } from "../js/library.js";
import { items, DAILY, tasbih } from "../js/today.js";

const fx = JSON.parse(readFileSync(new URL("./fixtures/tanzil.json", import.meta.url), "utf8")).ayat;
const norm = (s) => s.replace(/﻿/g, "").replace(/[ً-ٰٟۖ-ۭـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\s+/g, "");
const arOf = (ph) => ph.trim().split("\n").map((l) => l.split(" | ")[0]).join(" ");

test("at-my-shop list exists, is daily, and repeats nothing from the other lists", () => {
  assert.ok(R.shop, "R.shop");
  assert.doesNotMatch(R.shop.t + R.shop.when, /open/i, "the shop is already running: not an opening");
  assert.ok(items(R, "shop", "").some((x) => x.id === "quraysh"), "a surah to recite in the shop");
  assert.ok(DAILY.includes("shop"));
  const shop = items(R, "shop", "").filter((x) => !x.act).map((x) => x.id);
  assert.ok(shop.length >= 5, "at least 5 duas and verses");
  assert.ok(R.shop.acts.length >= 4, "practical acts for the shop");
  const others = new Set(["morning", "evening", "day", "sleep", "father"].flatMap((r) => items(R, r, "").map((x) => x.id))
    .concat(["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].flatMap((s) => items(R, "pray", s).map((x) => x.id))));
  for (const id of shop) assert.ok(!others.has(id), "shop repeats " + id);
});

test("Quran verses used for the shop match the Tanzil text", () => {
  const withVerses = Object.entries(D).filter(([, it]) => it.qv);
  assert.ok(withVerses.length >= 4);
  for (const [id, it] of withVerses) {
    const src = norm(it.qv.map((v) => fx[v]).join(" "));
    assert.ok(it.qv.every((v) => fx[v]), id + " verses are in the fixture");
    assert.ok(src.includes(norm(arOf(it.ph))), id + " Arabic is part of " + it.qv.join(", "));
  }
});

test("business duas and hadith are in the library", () => {
  assert.ok(DUA_CATS.some((c) => c.id === "work"));
  assert.ok(DUAS.filter((d) => d.cat === "work").length >= 6);
  const biz = HADITH.filter((h) => h.topic === "Business");
  assert.ok(biz.length >= 5);
  for (const h of biz) assert.ok(["Sahih", "Hasan"].includes(h.g), h.id);
});

/* ---------- free tasbih counter ---------- */
test("tasbih counter starts at zero and keeps today's count", () => {
  assert.deepEqual(tasbih(undefined, "2026-12-11"), { d: "2026-12-11", n: 0, goal: 33, total: 0 });
  const t = tasbih({ d: "2026-12-11", n: 40, goal: 100, total: 140 }, "2026-12-11");
  assert.equal(t.n, 40);
  assert.equal(t.goal, 100);
  assert.equal(t.total, 140);
});

test("tasbih counter starts fresh on a new day and cleans damaged data", () => {
  assert.deepEqual(tasbih({ d: "2026-12-10", n: 40, goal: 100, total: 300 }, "2026-12-11"), { d: "2026-12-11", n: 0, goal: 100, total: 0 });
  assert.deepEqual(tasbih({ d: "2026-12-11", n: -3, goal: 7, total: "x" }, "2026-12-11"), { d: "2026-12-11", n: 0, goal: 33, total: 0 });
  assert.deepEqual(tasbih([1, 2], "2026-12-11"), { d: "2026-12-11", n: 0, goal: 33, total: 0 });
});
