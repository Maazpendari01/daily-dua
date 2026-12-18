import { test } from "node:test";
import assert from "node:assert/strict";
import { kahfTime } from "../js/times.js";
import { seerahToday } from "../js/seerah.js";

test("Al-Kahf time: from Thursday Maghrib until Friday Maghrib", () => {
  // weekday 4 = Thursday, 5 = Friday; minutes after midnight; Maghrib at 18:05 (1085)
  assert.equal(kahfTime(4, 17 * 60, 1085), false, "Thursday afternoon");
  assert.equal(kahfTime(4, 19 * 60, 1085), true, "Thursday night is the night of Friday");
  assert.equal(kahfTime(5, 13 * 60, 1085), true, "Friday afternoon");
  assert.equal(kahfTime(5, 22 * 60, 1085), false, "Friday 10 pm: its time has ended");
  assert.equal(kahfTime(6, 10 * 60, 1085), false);
  assert.equal(kahfTime(5, 18 * 60, null), true, "no city: assume Maghrib about 18:30");
  assert.equal(kahfTime(5, 19 * 60, null), false);
});

test("Seerah: one chapter a day, reading ahead allowed", () => {
  const S = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const d = "2026-12-19";
  assert.deepEqual(seerahToday(S, {}, {}, d), { idx: 0, doneToday: false });
  assert.deepEqual(seerahToday(S, { a: 1 }, { d, id: "a" }, d), { idx: 0, doneToday: true }, "read today: stays on it");
  assert.deepEqual(seerahToday(S, { a: 1 }, { d, id: "a" }, "2026-12-20"), { idx: 1, doneToday: false }, "next day: the next one");
  assert.deepEqual(seerahToday(S, { a: 1, b: 1 }, { d, id: "b" }, d), { idx: 1, doneToday: true }, "read ahead");
  assert.deepEqual(seerahToday(S, { a: 1 }, { d, id: "b" }, d), { idx: 1, doneToday: false }, "today's chapter was unmarked");
  assert.deepEqual(seerahToday(S, { c: 1 }, { d, id: "c" }, d), { idx: 2, doneToday: true }, "out of order");
  assert.deepEqual(seerahToday(S, { a: 1, b: 1, c: 1 }, { d: "2026-12-01", id: "c" }, "2026-12-20"), { idx: -1, doneToday: false });
  assert.deepEqual(seerahToday(S, { a: 1 }, "2026-12-19", d), { idx: 1, doneToday: false }, "old saved data");
});
