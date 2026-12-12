import { test } from "node:test";
import assert from "node:assert/strict";
import { D } from "../js/data.js";
import { STEPS, POSES, RAKAT, LATER, WITR, SAHW } from "../js/namaz.js";

const AR = /[\u0600-\u06FF]/;
const norm = (s) => s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
const ph = (st) => (st.ref ? D[st.ref].ph : st.ph || "");
const said = (id) => norm(ph(STEPS.find((s) => s.id === id)).trim().split("\n").map((l) => l.split(" | ")[0]).join(" "));

test("namaz steps: every step has a position picture, guidance in English and Urdu, and a source", () => {
  assert.ok(STEPS.length >= 14);
  assert.equal(new Set(STEPS.map((s) => s.id)).size, STEPS.length);
  for (const s of STEPS) {
    assert.ok(POSES[s.pos] && POSES[s.pos].startsWith("<svg"), s.id + " position picture");
    assert.ok(s.t && s.how.length && s.ur.length, s.id + " guidance");
    assert.ok(s.how.concat(s.ur).every((x) => x && !AR.test(x)), s.id + " guidance in English letters");
    assert.ok(s.s, s.id + " source");
    if (s.ref) assert.ok(D[s.ref], s.id + " ref " + s.ref);
    if (s.ph) for (const l of s.ph.trim().split("\n")) {
      const p = l.split(" | ");
      assert.equal(p.length, 4, s.id + ": Arabic | reading | English | Urdu in: " + l);
      assert.ok(AR.test(p[0]) && !AR.test(p[1] + p[2] + p[3]), s.id + " columns");
    }
  }
});

test("namaz follows the order of the prayer", () => {
  const order = STEPS.map((s) => s.id);
  const at = (id) => { const i = order.indexOf(id); assert.ok(i >= 0, "missing step " + id); return i; };
  const seq = ["niyyah", "takbir", "thana", "fatiha", "surah", "ruku", "qawmah", "sajdah", "jalsa", "sajdah2", "rakat2", "tashahhud", "durood", "duaend", "salam"];
  for (let i = 1; i < seq.length; i++) assert.ok(at(seq[i - 1]) < at(seq[i]), seq[i - 1] + " before " + seq[i]);
});

test("namaz recitations: the well-known Hanafi wording", () => {
  assert.equal(STEPS.find((s) => s.id === "fatiha").ref, "fat");
  assert.ok(said("thana").startsWith(norm("سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ")));
  assert.ok(said("ruku").includes(norm("سُبْحَانَ رَبِّيَ الْعَظِيمِ")));
  assert.ok(said("qawmah").includes(norm("سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ")) && said("qawmah").includes(norm("رَبَّنَا لَكَ الْحَمْدُ")));
  assert.ok(said("sajdah").includes(norm("سُبْحَانَ رَبِّيَ الْأَعْلَىٰ")));
  assert.ok(said("tashahhud").startsWith(norm("التَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ")), "Ibn Mas'ud wording");
  assert.ok(said("tashahhud").includes(norm("وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ")));
  assert.ok(said("durood").includes(norm("كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ")) && said("durood").includes(norm("كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ")));
  assert.ok(said("salam").includes(norm("السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ")));
  const q = norm(WITR.ph.trim().split("\n").map((l) => l.split(" | ")[0]).join(" "));
  assert.ok(q.startsWith(norm("اللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ")) && q.endsWith(norm("إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ")), "Dua al-Qunut");
});

test("rakat table: fard counts and witr", () => {
  const f = Object.fromEntries(RAKAT.map((r) => [r.p, r.parts.filter((x) => x.k === "fard").reduce((a, x) => a + x.n, 0)]));
  assert.deepEqual(f, { Fajr: 2, Dhuhr: 4, Asr: 4, Maghrib: 3, Isha: 4, "Jumu'ah": 2 });
  const isha = RAKAT.find((r) => r.p === "Isha");
  assert.ok(isha.parts.some((x) => x.k === "witr" && x.n === 3));
  for (const r of RAKAT) for (const x of r.parts) assert.ok(["fard", "sunnah", "sunnah-g", "witr", "nafl"].includes(x.k) && x.n > 0, r.p);
  assert.ok(LATER.length >= 3 && SAHW.how.length >= 2);
  for (const x of [...LATER, ...SAHW.how, ...SAHW.ur]) assert.ok(!AR.test(x.en || x));
});
