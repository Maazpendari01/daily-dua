import { test } from "node:test";
import assert from "node:assert/strict";
import { D, R } from "../js/data.js";
import { DUAS, DUA_CATS, HADITH, hadithTopics } from "../js/library.js";
import { TRADE_VERSES } from "../js/guide.js";
import { planStatus, planLabel } from "../js/times.js";
import { items } from "../js/today.js";

const AR = /[\u0600-\u06FF]/;
const ids = (r) => items(R, r, "").filter((x) => !x.act).map((x) => x.id);

test("one name for the business list and the Duas group, second in Duas", () => {
  assert.equal(R.shop.t, "Business & rizq");
  assert.equal(DUA_CATS[1].id, "work");
  assert.equal(DUA_CATS[1].t, "Business & rizq");
});

test("morning duas are complete; asbahna in the morning, amsayna in the evening", () => {
  assert.ok(D.afi.ph.includes("الْكُفْرِ وَالْفَقْرِ") && D.afi.ph.includes("عَذَابِ الْقَبْرِ"), "Abu Dawud 5090 in full");
  assert.ok(D.afw.ph.includes("دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي"), "Abu Dawud 5074 morning version");
  assert.ok(ids("morning").includes("asbahna") && !ids("evening").includes("asbahna"));
  assert.ok(ids("evening").includes("amsayna") && !ids("morning").includes("amsayna"));
  for (const id of ["asbahna", "amsayna", "majlis"]) for (const l of D[id].ph.trim().split("\n")) assert.equal(l.split(" | ").length, 4, id);
});

test("new business duas, and the closing dua on the business list", () => {
  for (const id of ["w_maghram", "w_majlis", "w_new"]) assert.ok(DUAS.some((d) => d.id === id && d.cat === "work"), id);
  assert.equal(ids("shop").at(-1), "majlis");
  assert.match(DUAS.find((d) => d.id === "w_new").note, /analogy/i);
});

test("business hadith and verses to read for their meaning", () => {
  const b = HADITH.filter((h) => h.topic === "Business").map((h) => h.id);
  for (const id of ["cheat", "oath", "pure", "ties", "hands", "debtor", "wage"]) assert.ok(b.includes(id), id);
  assert.equal(hadithTopics(HADITH)[0], "Business");
  assert.equal(new Set(hadithTopics(HADITH)).size, hadithTopics(HADITH).length);
  for (const v of ["83:1-6", "62:9-11", "24:37", "4:29", "2:275", "11:6"]) assert.ok(TRADE_VERSES.some((x) => x.ref === v), v);
  for (const v of TRADE_VERSES) assert.ok(v.ur && v.en && v.why && !AR.test(v.ur + v.en + v.why), v.ref);
});

test("My day status: not 'All done' when nothing was ticked", () => {
  const rows = [{ id: "a", at: 300 }, { id: "b", at: 600 }, { id: "c", at: 1200 }];
  assert.deepEqual(planStatus(rows, {}, 400), { next: rows[1], done: 0, total: 3, over: false });
  assert.equal(planStatus(rows, {}, 1300).over, true);
  assert.equal(planLabel(planStatus(rows, { a: true }, 1300)), "Day over · 1 of 3 done");
  assert.equal(planLabel(planStatus(rows, { a: true, b: true, c: true }, 1300)), "All done ✓");
  assert.equal(planLabel(planStatus(rows, {}, 400)), "Next 10:00 am");
  const thu = [...rows, { id: "frinight", at: 1250 }];
  assert.equal(planLabel(planStatus(thu, { a: true, b: true, c: true }, 1300)), "All done ✓", "Thursday's reminder row is not a task");
  assert.equal(planStatus([], {}, 100).total, 0);
});
