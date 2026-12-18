import { test } from "node:test";
import assert from "node:assert/strict";
import { SEERAH, ERAS, SEERAH_MORE } from "../js/seerah.js";

const AR = /[\u0600-\u06FF]/;
const PIC = /[\p{Extended_Pictographic}\uFE0F]/u;

test("Seerah: 36 chapters in order of his life, each with a lesson for you, in English and Urdu", () => {
  assert.equal(SEERAH.length, 36);
  assert.equal(new Set(SEERAH.map((c) => c.id)).size, 36);
  let era = 0;
  for (const c of SEERAH) {
    for (const k of ["id", "era", "yr", "t", "en", "ur", "lesson", "lessonUr", "s"]) assert.ok(c[k] && typeof c[k] === "string", c.id + " " + k);
    assert.ok(ERAS.includes(c.era), c.id + " era");
    assert.ok(ERAS.indexOf(c.era) >= era, c.id + " is in order");
    era = ERAS.indexOf(c.era);
    assert.ok(!AR.test(c.en + c.ur + c.lesson + c.lessonUr + c.t), c.id + " English letters only");
    assert.ok(!PIC.test(JSON.stringify(c)), c.id + " no emoji");
    assert.ok(c.en.length > 200 && c.ur.length > 120, c.id + " is a real chapter");
  }
});

test("Seerah: where to go deeper", () => {
  assert.ok(SEERAH_MORE.length >= 3);
  for (const x of SEERAH_MORE) assert.ok(x.t && x.en && x.ur, x.t);
});
