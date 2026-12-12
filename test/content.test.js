import { test } from "node:test";
import assert from "node:assert/strict";
import { D, R } from "../js/data.js";
import { DUA_CATS, DUAS, HADITH, KIDS, SURAHS, JUZ, QURAN_DAILY } from "../js/library.js";

const AR = /[؀-ۿ]/;
const GRADES = ["Sahih", "Hasan", "Sahih / Hasan", "Quran", "Recommended", "Debated", "Sahih (virtue)", "Weak", "Companions' practice"];

function checkPhrases(ph, where) {
  const lines = ph.trim().split("\n");
  assert.ok(lines.length > 0, where + " has lines");
  for (const l of lines) {
    const parts = l.split(" | ");
    assert.ok(parts.length === 3 || parts.length === 4, `${where}: "Arabic | reading | meaning | Urdu (optional)" in: ${l}`);
    const [a, r, e, u] = parts.map((s) => s.trim());
    if (parts.length === 4) assert.ok(u && !AR.test(u), `${where}: Urdu meaning is in English letters: ${l}`);
    assert.ok(AR.test(a), `${where}: Arabic column has Arabic: ${l}`);
    assert.ok(r && !AR.test(r.replace(/ﷺ/g, "")), `${where}: reading is in English letters: ${l}`);
    assert.ok(e && !AR.test(e.replace(/ﷺ/g, "")), `${where}: meaning is in English: ${l}`);
  }
}

test("original adhkar keep their shape and routines point at real duas", () => {
  for (const [id, it] of Object.entries(D)) {
    assert.ok(it.t && it.s && it.g, id + " has title, source and grade");
    checkPhrases(it.ph, id);
  }
  for (const [r, def] of Object.entries(R))
    for (const s of def.items) assert.ok(D[s.split(":")[0]], `${r} -> ${s}`);
});

test("dua library: every dua has Arabic, reading, meaning, source and grade", () => {
  const ids = new Set();
  const cats = new Set(DUA_CATS.map((c) => c.id));
  assert.ok(DUAS.length >= 30, "at least 30 duas");
  for (const d of DUAS) {
    assert.ok(!ids.has(d.id), "unique id " + d.id);
    ids.add(d.id);
    assert.ok(cats.has(d.cat), d.id + " has a known category");
    assert.ok(d.t && d.s, d.id + " has title and source");
    assert.ok(GRADES.includes(d.g), d.id + " grade " + d.g);
    if (d.ref) assert.ok(D[d.ref], d.id + " refers to an existing adhkar " + d.ref);
    else checkPhrases(d.ph, d.id);
  }
  for (const c of DUA_CATS) assert.ok(DUAS.some((d) => d.cat === c.id), c.id + " is not empty");
});

test("hadith: short, authentic only, with Arabic, reading, meaning, source and a practice", () => {
  const ids = new Set();
  assert.ok(HADITH.length >= 24, "at least 24 hadith");
  for (const h of HADITH) {
    assert.ok(!ids.has(h.id), "unique " + h.id);
    ids.add(h.id);
    assert.ok(["Sahih", "Hasan"].includes(h.g), h.id + " is sahih or hasan");
    assert.ok(AR.test(h.ar) && h.ro && h.en && h.s && h.do && h.topic, h.id + " complete");
    assert.ok(!AR.test(h.ro + h.en), h.id + " reading and meaning are English letters");
  }
});

test("kids cards have a question, answer, Arabic word and source", () => {
  assert.ok(KIDS.length >= 12);
  for (const k of KIDS) {
    assert.ok(k.q && k.a && k.s && k.ask, k.q);
    assert.ok(AR.test(k.ar), k.q + " has Arabic");
    assert.ok(k.ro && !AR.test(k.ro), k.q + " has a reading");
  }
});

test("Quran guide is honest about weak narrations", () => {
  const by = Object.fromEntries(SURAHS.map((s) => [s.id, s]));
  for (const id of ["kahf", "mulk", "baqend", "kursi", "ikhlas", "yasin", "waqiah"]) assert.ok(by[id], id);
  assert.equal(by.yasin.g, "Weak");
  assert.equal(by.waqiah.g, "Weak");
  for (const s of SURAHS) {
    assert.ok(s.t && s.n && s.when && s.why && s.s && GRADES.includes(s.g), s.id);
    assert.ok(AR.test(s.ar), s.id + " Arabic name");
  }
  assert.equal(JUZ.length, 30);
  JUZ.forEach((j, i) => assert.ok(j.name && AR.test(j.ar), "juz " + (i + 1)));
  for (const q of QURAN_DAILY) assert.ok(q.id && q.t && q.days, q.id);
});
