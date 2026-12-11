import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { prayerTimes, dayPlan, hm } from "../js/times.js";

const fx = JSON.parse(readFileSync(new URL("./fixtures/prayer-times.json", import.meta.url), "utf8")).cases;
const min = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

test("prayer times match the reference within 2 minutes (Karachi angles, Hanafi Asr, India)", () => {
  assert.equal(fx.length, 9);
  for (const c of fx) {
    const [d, m, y] = c.date.split("-").map(Number);
    const t = prayerTimes(y, m, d, c.lat, c.lng, 5.5, "hanafi");
    for (const k of ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"])
      assert.ok(Math.abs(t[k] - min(c.t[k])) <= 2, `${c.city} ${c.date} ${k}: got ${hm(t[k])}, want ${c.t[k]}`);
  }
});

test("Shafi'i Asr comes before Hanafi Asr", () => {
  const h = prayerTimes(2026, 12, 11, 17.385, 78.4867, 5.5, "hanafi");
  const s = prayerTimes(2026, 12, 11, 17.385, 78.4867, 5.5, "shafi");
  assert.ok(s.asr < h.asr - 30);
  assert.equal(s.dhuhr, h.dhuhr);
});

test("hm formats minutes as a 12-hour time", () => {
  assert.equal(hm(0), "12:00 am");
  assert.equal(hm(7 * 60 + 5), "7:05 am");
  assert.equal(hm(12 * 60 + 30), "12:30 pm");
  assert.equal(hm(21 * 60), "9:00 pm");
});

const T = prayerTimes(2026, 12, 11, 17.385, 78.4867, 5.5, "hanafi");

test("my day: in time order, every step links somewhere, shop duas in shop hours", () => {
  const p = dayPlan(T, { open: 420, close: 780, wd: 2 });
  for (let i = 1; i < p.length; i++) assert.ok(p[i].at >= p[i - 1].at, "sorted at " + p[i].t);
  for (const r of p) assert.ok(r.href.startsWith("#") && r.t && r.sub, r.t);
  const shop = p.find((r) => r.id === "shop");
  assert.ok(shop.at >= 420 && shop.to <= 780, "shop duas are during shop hours");
  assert.match(shop.t, /shop/i);
  assert.doesNotMatch(shop.t + shop.sub, /open/i, "the shop is already running: no 'opening'");
  const ev = p.find((r) => r.id === "evening");
  assert.ok(ev.at >= T.asr && ev.to <= T.maghrib);
  for (const s of ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"]) assert.ok(p.some((r) => r.href === "#pray/" + s), s);
  for (const id of ["morning", "day", "sleep", "hifz", "quran", "father"]) assert.ok(p.some((r) => r.id === id), id);
  assert.ok(!p.some((r) => r.id === "kahf"));
});

test("my day: Friday adds Al-Kahf and Jumuah, Thursday night reminds of Friday", () => {
  const fri = dayPlan(T, { open: 420, close: 780, wd: 5 });
  assert.ok(fri.some((r) => r.id === "kahf"));
  assert.match(fri.find((r) => r.href === "#pray/Dhuhr").t, /Jumu/);
  const thu = dayPlan(T, { open: 420, close: 780, wd: 4 });
  assert.ok(thu.some((r) => r.id === "frinight"));
});

test("my day: shop duas are never before Fajr", () => {
  const p = dayPlan(T, { open: 240, close: 600, wd: 1 });
  assert.ok(p.find((r) => r.id === "shop").at >= T.fajr);
});
