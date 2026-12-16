import { test } from "node:test";
import assert from "node:assert/strict";
import { D } from "../js/data.js";
import { DUAS, HIFZ, SUNNAH } from "../js/library.js";

const AR = /[\u0600-\u06FF]/;
const four = (ph, who) => { for (const l of ph.trim().split("\n")) assert.equal(l.split(" | ").length, 4, who + ": " + l); };

test("30 surahs to learn for salah, short to long, ending with Al-Mulk", () => {
  assert.equal(HIFZ.length, 30);
  const ns = HIFZ.map((h) => h.n);
  for (const n of ["93", "101", "100", "96", "98", "92", "91", "90", "86", "87", "88", "67"]) assert.ok(ns.includes(n), "Surah " + n);
  assert.equal(ns[0], "1");
  assert.equal(ns.at(-1), "67");
  for (const h of HIFZ) four(h.ph, "Surah " + h.n);
});

test("everyday duas that were missing", () => {
  const ids = ["d_dream_good", "d_dream_bad", "h_afflicted", "w_thunder", "h_visit", "h_pain", "m_wedding", "f_intimacy", "l_shirk", "w_market"];
  for (const id of ids) {
    const d = DUAS.find((x) => x.id === id);
    assert.ok(d, id);
    four(d.ref ? D[d.ref].ph : d.ph, id);
  }
});

test("sunnah of daily life: the Prophet's ﷺ teachings, sourced, with Urdu", () => {
  assert.ok(SUNNAH.length >= 25);
  assert.equal(new Set(SUNNAH.map((x) => x.t)).size, SUNNAH.length);
  for (const x of SUNNAH) assert.ok(x.t && x.en && x.ur && x.s && x.when && !AR.test(x.en + x.ur), x.t);
});
