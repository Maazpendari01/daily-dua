import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { D, R } from "../js/data.js";
import { DUAS, HIFZ, SURAHS } from "../js/library.js";
import { STEPS, WITR } from "../js/namaz.js";
import { SUBAH, SHOP_QURAN, audioUrl, MASJID } from "../js/guide.js";
import { items } from "../js/today.js";

const AR = /[\u0600-\u06FF]/;
const fx = JSON.parse(readFileSync(new URL("./fixtures/tanzil.json", import.meta.url), "utf8")).ayat;
const norm = (s) => s.replace(/\uFEFF/g, "").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\s+/g, "");
const ids = (r) => items(R, r, "").filter((x) => !x.act).map((x) => x.id);
const phOf = (x) => (x.ref ? D[x.ref].ph : x.dua ? DUAS.find((d) => d.id === x.dua).ph : x.ph);

test("shop list in the order you recite it", () => {
  assert.deepEqual(ids("shop"), ["leave", "suq", "kifaya", "musa", "taqwa", "quraysh", "nuh", "shukr", "majlis"]);
});

test("before sleep: the sleeping dua is the last thing", () => {
  const l = ids("sleep");
  assert.equal(l[l.length - 1], "aslamtu");
  assert.equal(l[0], "mulk", "Quran first");
});

test("Quran to play in the shop: real surahs, Al-Baqarah included, audio link", () => {
  assert.ok(SHOP_QURAN.length >= 6);
  for (const s of SHOP_QURAN) {
    assert.ok(Number.isInteger(s.n) && s.n >= 1 && s.n <= 114 && s.t && s.why && s.g && s.mb > 0, s.t);
    assert.ok(!AR.test(s.why));
  }
  assert.ok(SHOP_QURAN.some((s) => s.n === 2));
  assert.equal(audioUrl(36), "https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/36.mp3");
  assert.throws(() => audioUrl(115));
});

test("Fajr to shop: steps in order, each with a link and minutes", () => {
  const order = SUBAH.map((s) => s.id);
  assert.deepEqual(order.slice(0, 4), ["wake", "fajr", "afterfajr", "morning"]);
  assert.ok(order.indexOf("leave") < order.indexOf("shop") && order.indexOf("shop") < order.indexOf("quran"));
  for (const s of SUBAH) assert.ok(s.t && s.ur && !AR.test(s.ur) && /^#/.test(s.href) && s.mins >= 0, s.id);
});

test("masjid dua: praise first, then asking, then the close, all in Urdu", () => {
  const order = MASJID.map((s) => s.id);
  const seq = ["hamd", "durood", "tawbah", "self", "parents", "sister", "family", "shop", "ummah", "close"];
  assert.deepEqual(order, seq);
  for (const s of MASJID) {
    assert.ok(s.t && s.how && s.say && !AR.test(s.how + s.say), s.id + " Urdu guidance and sample words");
    const ph = phOf(s);
    if (ph) for (const l of ph.trim().split("\n")) assert.equal(l.split(" | ").length, 4, s.id + " needs Urdu: " + l);
    if (s.qv) assert.ok(norm(s.qv.map((v) => fx[v]).join(" ")).includes(norm(s.ph.trim().split("\n").map((l) => l.split(" | ")[0]).join(" "))), s.id + " matches the Quran");
  }
});

test("every dua and surah line has an Urdu meaning", () => {
  const all = [...Object.values(D).map((x) => x.ph), ...DUAS.map((d) => d.ph), ...HIFZ.map((h) => h.ph), ...SURAHS.map((s) => s.ph), ...STEPS.map((s) => s.ph), WITR.ph];
  const missing = all.filter(Boolean).flatMap((ph) => ph.trim().split("\n")).filter((l) => l.split(" | ").length !== 4);
  assert.deepEqual(missing.slice(0, 3), [], missing.length + " lines without Urdu");
});
