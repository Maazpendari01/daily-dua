import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { D, R } from "../js/data.js";
import { DUAS, DUA_TIMES, DUA_HOW, TAWBAH_HOPE } from "../js/library.js";
import { items, DAILY } from "../js/today.js";

const fx = JSON.parse(readFileSync(new URL("./fixtures/tanzil.json", import.meta.url), "utf8")).ayat;
const norm = (s) => s.replace(/\uFEFF/g, "").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\s+/g, "");
const AR = /[\u0600-\u06FF]/;

test("tawbah list: separate from the daily count, every line has an Urdu meaning", () => {
  assert.ok(R.tawbah);
  assert.ok(!DAILY.includes("tawbah"), "a list to use in the masjid, not a daily target");
  const l = items(R, "tawbah", "").filter((x) => !x.act);
  assert.ok(l.length >= 10);
  for (const x of l) {
    for (const line of D[x.id].ph.trim().split("\n")) {
      const p = line.split(" | ");
      assert.equal(p.length, 4, x.id + " needs Arabic | reading | English | Urdu: " + line);
      assert.ok(p[3].trim() && !AR.test(p[3]), x.id + " Urdu in English letters");
    }
    assert.ok(D[x.id].s && D[x.id].g, x.id + " source and grade");
  }
});

test("forgiveness verses match the Quran text", () => {
  for (const [id, it] of Object.entries(D).filter(([, it]) => it.qv)) {
    const src = norm(it.qv.map((v) => fx[v]).join(" "));
    assert.ok(it.qv.every((v) => fx[v]), id + " verse in fixture");
    assert.ok(src.includes(norm(it.ph.trim().split("\n").map((l) => l.split(" | ")[0]).join(" "))), id);
  }
  for (const id of ["adam", "yunus", "musa16", "q193"]) assert.ok(D[id] && D[id].qv, id + " is a checked Quran verse");
});

test("forgiveness duas live in one place: the Duas tab points at them", () => {
  for (const [dua, ref] of [["g_tawbah", "tawb"], ["g_abubakr", "abubakr"], ["g_qadr", "afuw"], ["x_yunus", "yunus"]])
    assert.equal(DUAS.find((d) => d.id === dua).ref, ref, dua);
});

test("best times for dua and how to make dua: sourced, with Urdu", () => {
  assert.ok(DUA_TIMES.length >= 8);
  assert.ok(DUA_HOW.length >= 5);
  assert.ok(TAWBAH_HOPE.length >= 3);
  for (const x of [...DUA_TIMES, ...DUA_HOW, ...TAWBAH_HOPE]) {
    assert.ok(x.t && x.en && x.ur && x.s, JSON.stringify(x).slice(0, 60));
    assert.ok(!AR.test(x.ur + x.en), x.t + " English letters");
  }
});
