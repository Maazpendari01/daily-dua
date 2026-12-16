import { test } from "node:test";
import assert from "node:assert/strict";
import { D, R } from "../js/data.js";
import { DUAS, DUA_CATS, QURAN_DAILY, SURAHS } from "../js/library.js";
import { WITR } from "../js/namaz.js";
import { items } from "../js/today.js";

const ids = (r) => items(R, r, "").filter((x) => !x.act).map((x) => x.id);
const n = (id) => D[id].ph.trim().split("\n").length;
const range = (s, a, b) => Array.from({ length: b - a + 1 }, (_, i) => s + ":" + (a + i));

test("night surahs have their full text, checked verse by verse", () => {
  assert.deepEqual(D.mulk.qv, range(67, 1, 30)); assert.equal(n("mulk"), 30);
  assert.deepEqual(D.sajdah.qv, range(32, 1, 30)); assert.equal(n("sajdah"), 30);
  assert.deepEqual(D.kafirun.qv, range(109, 1, 6)); assert.equal(n("kafirun"), 6);
  assert.deepEqual(D.imran10.qv, range(3, 190, 200)); assert.equal(n("imran10"), 11);
  for (const id of ["mulk", "sajdah", "imran10"]) assert.equal(SURAHS.find((s) => s.ref === id)?.ref, id, id + " shown on the Quran tab");
});

test("before sleep: Quran first, then the night duas, Aslamtu nafsi last", () => {
  const l = ids("sleep");
  for (const id of ["mulk", "sajdah", "kafirun", "israzumar", "bismirabbi", "bsk"]) assert.ok(l.includes(id), id);
  assert.equal(l.at(-1), "aslamtu", "last words before sleep (Bukhari 247)");
  assert.ok(!R.sleep.tips.join(" ").includes("Last thing you say should be the sleeping dua"));
  assert.ok(D.israzumar.links.some((x) => x[1] === "https://quran.com/17") && D.israzumar.links.some((x) => x[1] === "https://quran.com/39"));
  const q = QURAN_DAILY.find((x) => x.id === "sajdah");
  assert.equal(q && q.k, "sleep||sajdah");
});

test("night and tahajjud duas; dhikr after witr", () => {
  assert.ok(DUA_CATS.some((c) => c.id === "night"));
  for (const [id, ref] of [["n_taarra"], ["n_tahajjud"], ["n_imran", "imran10"], ["n_quddus", "quddus"], ["n_aslamtu", "aslamtu"]]) {
    const d = DUAS.find((x) => x.id === id);
    assert.ok(d && d.cat === "night", id);
    if (ref) assert.equal(d.ref, ref);
  }
  assert.equal(WITR.after, "quddus");
});

test("Hasbiyallah 7 times is labelled: its reward narration is debated", () => {
  assert.equal(D.has.g, "Debated");
});
