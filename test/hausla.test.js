import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HAUSLA, HAUSLA_TOPICS, SOCHO } from "../js/hausla.js";
import { HADITH } from "../js/library.js";

const fx = JSON.parse(readFileSync(new URL("./fixtures/tanzil.json", import.meta.url), "utf8"));
const verse = (k) => fx.ayat[k] || fx.surahs[k.split(":")[0]]?.ayahs[+k.split(":")[1] - 1];
const norm = (s) => s.replace(/\uFEFF/g, "").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\s+/g, "");
const AR = /[\u0600-\u06FF]/;
const full = (it) => (it.from ? { ...HADITH.find((h) => h.id === it.from), ...it } : it);

test("hausla: every topic has a button's worth of items, ids are unique", () => {
  const ids = new Set(HAUSLA.map((x) => x.id));
  assert.equal(ids.size, HAUSLA.length);
  for (const t of HAUSLA_TOPICS) {
    assert.ok(t.t && t.en, t.id + " names");
    assert.ok(HAUSLA.filter((x) => x.topic === t.id).length >= 4, t.id + " needs at least 4 items");
  }
  for (const x of HAUSLA) assert.ok(HAUSLA_TOPICS.some((t) => t.id === x.topic), x.id + " topic");
});

test("hausla: Arabic, reading, Urdu in English letters, English, reflection, source and grade on every item", () => {
  for (const it of HAUSLA) {
    if (it.from) assert.ok(HADITH.find((h) => h.id === it.from), it.id + " points at a real HADITH entry");
    const x = full(it);
    assert.ok(AR.test(x.ar), x.id + " Arabic");
    for (const k of ["ro", "ur", "en", "dil"]) assert.ok(x[k] && !AR.test(x[k]), x.id + " " + k + " in English letters");
    assert.ok(x.s && x.g, x.id + " source and grade");
    assert.ok(!/weak/i.test(x.g), x.id + " only sahih, hasan or Quran for motivation");
  }
});

test("hausla: Quran verses match the Quran text word for word", () => {
  for (const it of HAUSLA.filter((x) => x.qv)) {
    assert.equal(it.g, "Quran");
    assert.ok(it.qv.every(verse), it.id + " verse in fixture");
    assert.ok(norm(it.qv.map(verse).join(" ")).includes(norm(it.ar)), it.id + " Arabic matches " + it.qv.join(", "));
    assert.ok(it.s.startsWith("Quran"), it.id + " source");
  }
  assert.ok(HAUSLA.filter((x) => x.qv).length >= 20);
});

test("socho: reflections in English letters, each with a proof from the checked Hausla items", () => {
  assert.ok(SOCHO.length >= 25);
  assert.equal(new Set(SOCHO.map((x) => x.id)).size, SOCHO.length);
  for (const r of SOCHO) {
    assert.ok(r.ur && r.en && !AR.test(r.ur) && !AR.test(r.en), r.id + " Urdu and English in English letters");
    assert.ok(r.ur.length <= 140 && r.en.length <= 140, r.id + " stays one short line");
    assert.ok(HAUSLA.find((x) => x.id === r.ref), r.id + " proof " + r.ref + " exists");
  }
  assert.equal(SOCHO.find((r) => r.id === "snow").ref, "q67_3", "the snowflake line rests on Quran 67:3");
});
