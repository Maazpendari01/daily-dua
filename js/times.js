/* Prayer times, offline, and the timetable for the day. Pure: unit-tested against reference times.
   Method: Karachi (Fajr and Isha at 18 degrees), used across India. Asr: Hanafi (shadow x2) or Shafi'i (x1).
   Formulas from the public PrayTimes.org method. Times are minutes after local midnight. */
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };

function sun(jd) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15;
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - fix(RA, 24) };
}
function julian(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

// y, m (1-12), d; lat, lng in degrees; tz in hours (India 5.5); asr "hanafi" or "shafi".
export function prayerTimes(y, m, d, lat, lng, tz, asr = "hanafi") {
  const jd = julian(y, m, d) - lng / (15 * 24);
  const noon = (t) => fix(12 - sun(jd + t).eqt, 24);
  const angle = (a, t, before) => {
    const { decl } = sun(jd + t);
    const c = (-Math.sin(rad(a)) - Math.sin(rad(decl)) * Math.sin(rad(lat))) / (Math.cos(rad(decl)) * Math.cos(rad(lat)));
    const T = deg(Math.acos(Math.max(-1, Math.min(1, c)))) / 15;
    return noon(t) + (before ? -T : T);
  };
  const asrAt = (t) => {
    const { decl } = sun(jd + t);
    const f = asr === "shafi" ? 1 : 2;
    return angle(-deg(Math.atan(1 / (f + Math.tan(rad(Math.abs(lat - decl)))))), t, false);
  };
  // one refinement pass, as PrayTimes does
  let h = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
  for (let i = 0; i < 2; i++) {
    const p = (x) => x / 24;
    h = {
      fajr: angle(18, p(h.fajr), true), sunrise: angle(0.833, p(h.sunrise), true), dhuhr: noon(p(h.dhuhr)),
      asr: asrAt(p(h.asr)), maghrib: angle(0.833, p(h.maghrib), false), isha: angle(18, p(h.isha), false),
    };
  }
  const out = {};
  for (const [k, v] of Object.entries(h)) out[k] = Math.round((v + tz - lng / 15) * 60);
  return out;
}

export const hm = (mins) => {
  mins = fix(Math.round(mins), 1440);
  const h = Math.floor(mins / 60), m = mins % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

// The day in order. t = prayerTimes(...); o = { open, close (minutes), wd (0 = Sunday ... 5 = Friday) }.
export function dayPlan(t, o) {
  const fri = o.wd === 5, thu = o.wd === 4;
  const open = Math.max(o.open, t.fajr + 45), close = Math.max(o.close, open + 60);
  const rows = [
    { id: "fajr", at: t.fajr, href: "#pray/Fajr", t: "Fajr prayer, then the after-prayer dhikr", sub: "Then go straight on to the Morning adhkar" },
    { id: "morning", at: t.fajr + 15, to: t.sunrise, href: "#morning", t: "Morning adhkar", sub: "After Fajr, before sunrise if you can" },
    { id: "hifz", at: t.fajr + 30, href: "#quran/hifz", t: "Learn your surah (10 minutes)", sub: "The mind is fresh after Fajr" },
    { id: "shop", at: open, to: Math.min(open + 60, close), href: "#shop", t: "At the shop: duas and surah for barakah", sub: "Sit and recite them in the first hour" },
    { id: "day", at: open + 1, to: close, href: "#day", t: "While the shop is open", sub: "Istighfar, durood and La hawla on the tasbih while you work" },
    { id: "dhuhr", at: t.dhuhr, href: "#pray/Dhuhr", t: fri ? "Jumu'ah prayer, then the after-prayer dhikr" : "Dhuhr prayer, then the after-prayer dhikr", sub: fri ? "Go early, extra durood today" : "Ayat al-Kursi and 33 + 33 + 34" },
    { id: "quran", at: Math.min(close + 30, t.isha + 60), href: "#quran", t: "Quran reading (your daily pages)", sub: "A quiet time after the shop closes" },
    { id: "asr", at: t.asr, href: "#pray/Asr", t: "Asr prayer, then the after-prayer dhikr", sub: "33 + 33 + 34, then the Evening adhkar" },
    { id: "evening", at: t.asr + 15, to: t.maghrib, href: "#evening", t: "Evening adhkar", sub: "After Asr, before Maghrib" },
    { id: "maghrib", at: t.maghrib, href: "#pray/Maghrib", t: "Maghrib prayer, then the after-prayer dhikr", sub: "Ayat al-Kursi, 33 + 33 + 34 and the Quls" },
    { id: "father", at: t.maghrib + 30, href: "#father", t: "Time with your father", sub: "Salam, serve him, listen, make dua for him" },
    { id: "isha", at: t.isha, href: "#pray/Isha", t: "Isha prayer, then the after-prayer dhikr", sub: "Witr before you sleep, unless you will wake for tahajjud" },
    { id: "sleep", at: t.isha + 90, href: "#sleep", t: "Before sleep", sub: "Ayat al-Kursi, end of Al-Baqarah, Al-Mulk, the 3 Quls" },
  ];
  if (fri) rows.push({ id: "kahf", at: Math.min(close + 31, t.maghrib - 30), href: "#quran/kahf", t: "Surah Al-Kahf (it is Friday)", sub: "Any time today, before Maghrib" });
  if (thu) rows.push({ id: "frinight", at: t.maghrib + 1, href: "#cal", t: "Friday night begins at Maghrib", sub: "Extra durood tonight" });
  return rows.sort((a, b) => a.at - b.at);
}
