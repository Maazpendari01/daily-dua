import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { D, R } from "../js/data.js";
import { SURAHS, QURAN_DAILY, HIFZ } from "../js/library.js";
import { items, key, dayTally, surahPlan, SLOTS } from "../js/today.js";

const ids = (r, slot = "") => items(R, r, slot).map((x) => x.id);

test("after-prayer and through-the-day lists share nothing", () => {
  const pray = new Set(SLOTS.flatMap((s) => ids("pray", s)));
  for (const id of ids("day")) assert.ok(!pray.has(id), "day list repeats after-prayer item " + id);
  for (const id of items(R, "day", "", { fri: true }).map((x) => x.id)) assert.ok(!pray.has(id), id);
});

test("after Fajr nothing repeats the Morning list that follows it", () => {
  const fajr = ids("pray", "Fajr"), morning = new Set(ids("morning"));
  for (const id of fajr) assert.ok(!morning.has(id), "said twice after Fajr: " + id);
  assert.ok(!fajr.includes("tahlil"), "La ilaha illallahu wahdahu is in the Morning 100");
  const dhuhr = ids("pray", "Dhuhr");
  for (const id of ["tahlil", "kursi", "ikh", "fal", "nas"]) assert.ok(dhuhr.includes(id), "still after Dhuhr: " + id);
  const asr = ids("pray", "Asr"), evening = new Set(ids("evening"));
  for (const id of asr) assert.ok(!evening.has(id), "said twice after Asr: " + id);
  for (const x of items(R, "pray", "Maghrib")) if (["ikh", "fal", "nas"].includes(x.id)) assert.equal(x.n, 1, "Quls once after each prayer (Abu Dawud 1523)");
});

test("no list has the same dua twice", () => {
  for (const r of Object.keys(R)) {
    const l = ids(r, "Fajr");
    assert.equal(new Set(l).size, l.length, r + " repeats an item");
  }
});

test("Quran tab reuses the routine tick instead of a second checkbox", () => {
  for (const q of QURAN_DAILY) {
    const inList = Object.keys(R).some((r) => items(R, r, "", { fri: true }).some((x) => x.id === q.id));
    if (inList) assert.ok(q.k, q.id + " is already on a routine list, so it must share that tick");
    if (q.k) {
      assert.equal(q.k.split("|")[2], q.id);
      const [r, , id] = q.k.split("|");
      assert.ok(items(R, r, "", { fri: true }).some((x) => x.id === id), q.k + " exists");
    }
  }
});

test("empty day: totals for tasks and dhikr", () => {
  const t = dayTally(R, D, {});
  assert.equal(t.done, 0);
  assert.equal(t.total, 6 + 5); // morning, shop, day, evening, sleep, father + 5 prayers
  const by = Object.fromEntries(t.rows.map((x) => [x.r, x.dt]));
  assert.deepEqual(by, { morning: 237, shop: 7, day: 336, evening: 136, sleep: 110, father: 7 });
  assert.deepEqual(t.pray.map((x) => x.dt), [105, 110, 106, 110, 110]);
  assert.equal(t.dt, 237 + 7 + 336 + 136 + 110 + 7 + 541);
  assert.equal(t.dz, 0);
});

test("counting: a finished prayer counts once, extra taps are capped", () => {
  const c = {};
  for (const x of items(R, "pray", "Fajr")) c[key("pray", "Fajr", x.id)] = x.n;
  c[key("pray", "Dhuhr", "tasb")] = 50; // more than 33
  c[key("morning", "", "lail")] = 40;
  const t = dayTally(R, D, c);
  assert.equal(t.done, 1);
  assert.equal(t.pray[0].full, true);
  assert.equal(t.pray[1].full, false);
  assert.equal(t.dz, 105 + 33 + 40);
});

test("everything done: all tasks and all dhikr", () => {
  const c = {};
  for (const r of ["morning", "shop", "day", "evening", "sleep", "father"]) for (const x of items(R, r, "")) c[key(r, "", x.id)] = x.n;
  for (const s of SLOTS) for (const x of items(R, "pray", s)) c[key("pray", s, x.id)] = x.n;
  const t = dayTally(R, D, c, {}, [{ id: "quran", pct: 1, full: true }]);
  assert.equal(t.done, t.total);
  assert.equal(t.total, 12);
  assert.equal(t.dz, t.dt);
  assert.equal(t.pct, 1);
});

test("core-only mode shrinks the day", () => {
  const all = dayTally(R, D, {}), core = dayTally(R, D, {}, { core: true });
  assert.ok(core.dt < all.dt);
  assert.equal(core.total, all.total);
});

test("damaged counts do not break the tally", () => {
  const t = dayTally(R, D, { [key("morning", "", "lail")]: "x", [key("morning", "", "bis")]: -5 });
  assert.equal(t.dz, 0);
});

/* ---------- surah to learn ---------- */
const T = "2026-12-10", Y = "2026-12-09", Y2 = "2026-12-08";

test("surah path: short surahs, each with full text that matches the Quran", () => {
  const fx = JSON.parse(readFileSync(new URL("./fixtures/tanzil.json", import.meta.url), "utf8")).surahs;
  const norm = (s) => s.replace(/﻿/g, "").replace(/[ً-ٰٟۖ-ۭـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\s+/g, "");
  assert.ok(HIFZ.length >= 15);
  assert.equal(new Set(HIFZ.map((h) => h.n)).size, HIFZ.length);
  for (const h of HIFZ) {
    assert.ok(h.t && /[؀-ۿ]/.test(h.ar), h.n + " name");
    assert.ok(h.ph && h.ph.trim().split("\n").every((l) => [3, 4].includes(l.split(" | ").length)), h.n + " lines");
    const ar = h.ph.trim().split("\n").map((l) => l.split(" | ")[0]).join(" ");
    assert.equal(norm(ar), norm(fx[h.n].ayahs.join(" ")), "Surah " + h.n + " Arabic matches Tanzil");
  }
  assert.equal(HIFZ[0].n, "1", "starts with Al-Fatiha");
});

test("surah plan: starts at the first surah on day 1", () => {
  const p = surahPlan(HIFZ, undefined, T);
  assert.equal(p.cur.n, "1");
  assert.equal(p.day, 1);
  assert.equal(p.practised, false);
  assert.equal(p.missed, false);
  assert.equal(p.st.since, T);
});

test("surah plan: not finished yesterday, it carries over to today", () => {
  const p = surahPlan(HIFZ, { done: { 1: 1 }, cur: "112", since: Y, log: {} }, T);
  assert.equal(p.cur.n, "112");
  assert.equal(p.day, 2);
  assert.equal(p.missed, true);
  const q = surahPlan(HIFZ, { done: { 1: 1 }, cur: "112", since: Y2, log: { [Y]: 1 } }, T);
  assert.equal(q.cur.n, "112");
  assert.equal(q.day, 3);
  assert.equal(q.missed, false);
});

test("surah plan: practised today, then learned moves to the next", () => {
  let p = surahPlan(HIFZ, { done: {}, cur: "1", since: Y, log: { [T]: 1 } }, T);
  assert.equal(p.practised, true);
  p = surahPlan(HIFZ, { ...p.st, done: { 1: 1 } }, T);
  assert.equal(p.cur.n, HIFZ[1].n);
  assert.equal(p.st.since, T);
  assert.equal(p.day, 1);
  assert.equal(p.learned, 1);
});

test("surah plan: all learned and damaged data", () => {
  const all = Object.fromEntries(HIFZ.map((h) => [h.n, 1]));
  const p = surahPlan(HIFZ, { done: all, log: {} }, T);
  assert.equal(p.cur, null);
  assert.equal(p.learned, HIFZ.length);
  const q = surahPlan(HIFZ, { done: { zz: 1, 999: 1 }, since: "nonsense", log: { bad: 1, "2999-01-01": 1 }, cur: 5 }, T);
  assert.equal(q.learned, 0);
  assert.equal(q.cur.n, "1");
  assert.deepEqual(q.st.log, {});
  assert.equal(q.st.since, T);
});

test("surah plan keeps at most 60 days of log", () => {
  const log = {};
  for (let i = 0; i < 90; i++) log[new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10)] = 1;
  assert.equal(Object.keys(surahPlan(HIFZ, { log }, T).st.log).length, 60);
});
