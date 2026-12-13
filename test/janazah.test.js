import { test } from "node:test";
import assert from "node:assert/strict";
import { D } from "../js/data.js";
import { DUAS, DUA_CATS } from "../js/library.js";
import { KAHF } from "../js/guide.js";
import { JANAZAH } from "../js/namaz.js";
import { icsReminders } from "../js/times.js";

const AR = /[\u0600-\u06FF]/;

test("janazah: duas for the deceased, the janazah prayer, graves and condolence, with Urdu", () => {
  assert.ok(DUA_CATS.some((c) => c.id === "janazah"));
  const l = DUAS.filter((d) => d.cat === "janazah");
  for (const id of ["j_dead", "j_adult", "j_child", "j_bury", "j_grave", "j_condole"]) assert.ok(l.some((d) => d.id === id), id);
  for (const d of l) for (const line of d.ph.trim().split("\n")) assert.equal(line.split(" | ").length, 4, d.id + ": " + line);
  assert.ok(JANAZAH.how.length >= 5 && JANAZAH.how.length === JANAZAH.ur.length && !AR.test(JANAZAH.ur.join(" ")));
});

test("Al-Kahf has one grade everywhere", () => {
  assert.equal(D.kahf.g, KAHF.g);
});

test("calendar reminders: 6 a day, with an alarm, in UTC", () => {
  const s = icsReminders(2026, 12, 14, 3, 19.08, 72.88, 5.5, "hanafi", 420);
  assert.ok(s.startsWith("BEGIN:VCALENDAR\r\n") && s.trimEnd().endsWith("END:VCALENDAR"));
  assert.equal((s.match(/BEGIN:VEVENT/g) || []).length, 18);
  assert.equal((s.match(/BEGIN:VALARM/g) || []).length, 18);
  const uids = s.match(/UID:[^\r]+/g);
  assert.equal(new Set(uids).size, 18);
  // shop opens 7:00 am India = 01:30 UTC
  assert.ok(s.includes("DTSTART:20261214T013000Z"));
  assert.ok(!/[^\r]\n/.test(s), "CRLF line endings");
  assert.ok(s.includes("SUMMARY:Fajr\\, then"), "commas escaped in text");
});
