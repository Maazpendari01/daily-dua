import { test } from "node:test";
import assert from "node:assert/strict";
import { hijriOf, upcomingEvents, nextWeekday, MONTHS, addDays, ymd } from "../js/hijri.js";

const day = (y, m, d) => new Date(y, m - 1, d, 12);

test("Umm al-Qura dates match known days", () => {
  assert.deepEqual(hijriOf(day(2025, 3, 1)), { y: 1446, m: 9, d: 1 }); // 1 Ramadan 1446
  assert.deepEqual(hijriOf(day(2025, 3, 30)), { y: 1446, m: 10, d: 1 }); // Eid al-Fitr
  assert.deepEqual(hijriOf(day(2025, 6, 6)), { y: 1446, m: 12, d: 10 }); // Eid al-Adha
});

test("adjustment shifts the date for local moon sighting", () => {
  assert.deepEqual(hijriOf(day(2025, 3, 2), -1), { y: 1446, m: 9, d: 1 });
  assert.deepEqual(hijriOf(day(2025, 2, 28), 1), { y: 1446, m: 9, d: 1 });
});

test("month names", () => {
  assert.equal(MONTHS.length, 12);
  assert.equal(MONTHS[8], "Ramadan");
  assert.equal(MONTHS[11], "Dhul Hijjah");
});

test("upcoming yearly events are found and sorted", () => {
  const ev = upcomingEvents(day(2025, 2, 1), 0);
  const on = (id) => ev.find((e) => e.id === id);
  assert.equal(ymd(on("ramadan").date), "2025-03-01");
  assert.equal(ymd(on("fitr").date), "2025-03-30");
  assert.equal(ymd(on("arafah").date), "2025-06-05");
  assert.equal(ymd(on("adha").date), "2025-06-06");
  assert.equal(ymd(on("dhul10").date), "2025-05-28");
  assert.equal(ymd(on("newyear").date), "2025-06-26");
  assert.equal(ymd(on("ashura").date), "2025-07-04"); // starts with the 9th
  assert.equal(ymd(on("qadr").date), "2025-03-20"); // day 20: the night of the 21st starts at its Maghrib
  assert.equal(ymd(on("white").date), "2025-02-12"); // 13 Sha'ban 1446
  for (let i = 1; i < ev.length; i++) assert.ok(ev[i - 1].date <= ev[i].date, "sorted");
  for (const e of ev) {
    assert.ok(e.title && e.tips.length && e.src, e.id + " has title, tips and source");
    assert.ok(e.days >= 0);
  }
});

test("an event happening today is listed with 0 days left", () => {
  const ev = upcomingEvents(day(2025, 3, 30), 0);
  assert.equal(ev.find((e) => e.id === "fitr").days, 0);
});

test("weekly days", () => {
  assert.equal(ymd(nextWeekday(day(2026, 12, 9), 5)), "2026-12-11"); // Wed -> Fri
  assert.equal(ymd(nextWeekday(day(2026, 12, 11), 5)), "2026-12-11"); // Fri is today
  assert.equal(ymd(addDays(day(2026, 12, 31), 1)), "2027-01-01");
});
