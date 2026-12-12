/* Pure logic for the Today checklist and the surah-learning plan. No screen, no storage: unit-tested. */
export const SLOTS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
// The daily lists, in the order of the day. After-prayer is counted on its own, once per prayer.
export const DAILY = ["morning", "shop", "day", "evening", "sleep", "father"];

// Said in the Morning list straight after Fajr, and in the Evening list straight after Asr,
// so not repeated in those after-prayer lists: La ilaha illallahu wahdahu (100 in the morning),
// Ayat al-Kursi and the three Quls (3 times morning and evening).
export const FAJR_IN_MORNING = ["tahlil", "kursi", "ikh", "fal", "nas"];
export const ASR_IN_EVENING = ["kursi", "ikh", "fal", "nas"];

export const key = (r, slot, id) => r + "|" + (r === "pray" ? slot : "") + "|" + id;

// Items of one list: "id:count:core(1/0):countAtFajrAndMaghrib". o = { core, fri }.
export function items(R, r, slot, o = {}) {
  const def = R[r];
  const a = def.items.slice();
  if (r === "day" && o.fri) a.push("kahf:1:1");
  let out = a.map((s) => {
    const [id, n, c, fm] = s.split(":");
    let cnt = +n;
    if (fm && (slot === "Fajr" || slot === "Maghrib")) cnt = +fm;
    return { id, n: cnt, core: c === "1" };
  });
  if (r === "pray" && slot === "Fajr") out = out.filter((x) => !FAJR_IN_MORNING.includes(x.id));
  if (r === "pray" && slot === "Asr") out = out.filter((x) => !ASR_IN_EVENING.includes(x.id));
  if (o.core) out = out.filter((x) => x.core);
  if (def.acts) def.acts.forEach((t, i) => out.push({ act: 1, id: "a" + i, text: t, n: 1, core: true }));
  return out;
}

const num = (v) => { v = Math.floor(+v); return v > 0 ? v : 0; };

// One list: how many items are complete, and dhikr said vs the target (acts and surah readings are not dhikr).
export function rowTally(R, D, c, r, slot, o) {
  const l = items(R, r, slot, o);
  let done = 0, dz = 0, dt = 0;
  for (const x of l) {
    const v = num(c[key(r, slot, x.id)]);
    if (v >= x.n) done++;
    if (!x.act && !(D[x.id] && D[x.id].rd)) { dt += x.n; dz += Math.min(v, x.n); }
  }
  return { r, slot, items: l.length, done, dz, dt, pct: l.length ? done / l.length : 1, full: l.length > 0 && done === l.length };
}

// The whole day. extra: other tasks such as { id: "quran", pct, full }.
export function dayTally(R, D, c, o = {}, extra = []) {
  const rows = DAILY.filter((r) => R[r]).map((r) => rowTally(R, D, c, r, "", o));
  const pray = SLOTS.map((s) => rowTally(R, D, c, "pray", s, o));
  const all = [...rows, ...pray, ...extra];
  const sum = (f) => [...rows, ...pray].reduce((s, x) => s + x[f], 0);
  return {
    rows, pray, extra,
    done: all.filter((x) => x.full).length,
    total: all.length,
    dz: sum("dz"), dt: sum("dt"),
    pct: all.length ? all.reduce((s, x) => s + x.pct, 0) / all.length : 0,
  };
}

/* ---------- free tasbih counter: n = this round, total = today ---------- */
export const TASBIH_GOALS = [33, 100, 1000];
export function tasbih(raw, today) {
  const o = obj(raw);
  const goal = TASBIH_GOALS.includes(o.goal) ? o.goal : 33;
  if (o.d !== today) return { d: today, n: 0, goal, total: 0 };
  return { d: today, n: Math.min(num(o.n), goal - 1), goal, total: num(o.total) };
}

/* ---------- surah to learn: one at a time, it stays until you mark it learned ---------- */
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
export const addDay = (s, n) => { const d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const between = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);

// raw = saved { done: {n:1}, cur, since, log: {date:1} }. Returns the cleaned state to save and what to show.
export function surahPlan(path, raw, today) {
  const o = obj(raw);
  const ok = new Set(path.map((p) => p.n));
  const done = {};
  for (const k of Object.keys(obj(o.done))) if (ok.has(k)) done[k] = 1;
  const log = {};
  for (const k of Object.keys(obj(o.log)).filter((k) => DATE.test(k) && k <= today).sort().slice(-60)) log[k] = 1;
  const cur = path.find((p) => !done[p.n]) || null;
  let since = typeof o.since === "string" && DATE.test(o.since) && o.since <= today ? o.since : today;
  if (!cur || o.cur !== cur.n) since = today; // a new surah starts today
  const st = { done, log, cur: cur ? cur.n : null, since };
  return {
    st, cur,
    idx: cur ? path.indexOf(cur) : path.length,
    learned: Object.keys(done).length,
    total: path.length,
    day: between(since, today) + 1,
    practised: !!log[today],
    missed: !!cur && since < today && !log[addDay(today, -1)],
  };
}
