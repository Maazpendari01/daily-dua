// Hijri dates from the phone's own calendar (Umm al-Qura, works offline) and the yearly events list.
// Pure functions: no DOM, no storage. Tested in test/hijri.test.js.

export const MONTHS = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
  "Rajab", "Shaban", "Ramadan", "Shawwal", "Dhul Qadah", "Dhul Hijjah"];
export const MONTHS_AR = ["مُحَرَّم", "صَفَر", "رَبِيع الأَوَّل", "رَبِيع الآخِر", "جُمَادَى الأُولَى", "جُمَادَى الآخِرَة",
  "رَجَب", "شَعْبَان", "رَمَضَان", "شَوَّال", "ذُو القَعْدَة", "ذُو الحِجَّة"];

const FMT = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });

export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
export const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// adj: +1 / -1 day when the local moon sighting (e.g. India) is a day ahead of / behind Umm al-Qura.
export function hijriOf(date, adj = 0) {
  const d = addDays(date, adj);
  const p = {};
  for (const x of FMT.formatToParts(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12)))) p[x.type] = x.value;
  return { y: parseInt(p.year || p.relatedYear, 10), m: +p.month, d: +p.day };
}

export function nextWeekday(from, wd) {
  return addDays(from, (wd - from.getDay() + 7) % 7);
}

// m/d = Hijri month and day the event starts on. Each event has preparation tips and its source.
export const EVENTS = [
  { id: "newyear", m: 1, d: 1, ic: "🌙", title: "Islamic New Year", sub: "1 Muharram",
    tips: ["Muharram is one of the four sacred months (Quran 9:36). Avoid sin even more and increase good deeds.",
      "There is no special prayer for the new year. It is a good day to set your Quran and learning goals for the year.",
      "Plan the Ashura fast (9th and 10th) now."],
    src: "Quran 9:36 · Bukhari 3197 (the four sacred months)" },
  { id: "ashura", m: 1, d: 9, ic: "🤲", title: "Ashura fast (9th and 10th Muharram)", sub: "9 and 10 Muharram",
    tips: ["Fasting the 10th expiates the sins of the previous year (Muslim 1162). Scholars explain this means minor sins; major sins need tawbah.",
      "The Prophet ﷺ intended to fast the 9th as well, so fast the 9th and 10th (Muslim 1134).",
      "Teach the children the story of Musa (Moses) being saved from Pharaoh, which is why it was fasted (Bukhari 2004)."],
    src: "Muslim 1162, Muslim 1134, Bukhari 2004" },
  { id: "shaban", m: 8, d: 1, ic: "🗓️", title: "Shaban begins: prepare for Ramadan", sub: "1 Shaban",
    tips: ["The Prophet ﷺ fasted more in Shaban than in any month other than Ramadan (Bukhari 1969, Muslim 1156).",
      "Make up any missed Ramadan fasts from last year before Ramadan comes.",
      "Start reading a little more Quran every day so a juz a day feels easy in Ramadan.",
      "Work out your zakat if a year has passed on your savings."],
    src: "Bukhari 1969, Muslim 1156" },
  { id: "ramadan", m: 9, d: 1, ic: "🌙", title: "Ramadan begins", sub: "1 Ramadan",
    tips: ["Fasting Ramadan with faith and hoping for reward forgives past sins (Bukhari 38), by Allah's mercy. Make sincere tawbah for the major ones.",
      "Quran plan: 1 juz a day finishes the Quran in the month. That is about 4 pages after each prayer.",
      "Eat suhoor: there is blessing in it (Bukhari 1923). Break the fast quickly at sunset (Bukhari 1957).",
      "Pray Taraweeh: standing in Ramadan with faith forgives past sins (Bukhari 37).",
      "Watch your tongue: whoever does not leave lying, Allah has no need of his hunger (Bukhari 1903)."],
    src: "Bukhari 38, 37, 1923, 1957, 1903" },
  { id: "qadr", m: 9, d: 20, ic: "✨", title: "Last 10 nights and Laylat al-Qadr", sub: "Starts at Maghrib on 20 Ramadan",
    tips: ["Seek Laylat al-Qadr in the odd nights of the last ten (Bukhari 2017). The night of the 21st starts at Maghrib of the 20th day.",
      "Laylat al-Qadr is better than a thousand months (Quran 97:3).",
      "The Prophet ﷺ worked hardest in these ten nights and woke his family (Bukhari 2024).",
      "Dua taught for this night: Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'anni (Tirmidhi 3513). It is in the Duas tab under Forgiveness."],
    src: "Quran 97:3 · Bukhari 2017, 2024 · Tirmidhi 3513" },
  { id: "fitr", m: 10, d: 1, ic: "🎉", title: "Eid al-Fitr", sub: "1 Shawwal",
    tips: ["Pay Zakat al-Fitr before the Eid prayer (Bukhari 1503). Do it a day or two early so it reaches the poor.",
      "Eat an odd number of dates before going to the Eid prayer (Bukhari 953).",
      "Fasting 6 days of Shawwal after Ramadan is like fasting the whole year (Muslim 1164).",
      "Do not fast on the day of Eid (Bukhari 1990)."],
    src: "Bukhari 1503, 953, 1990 · Muslim 1164" },
  { id: "dhul10", m: 12, d: 1, ic: "🕋", title: "First 10 days of Dhul Hijjah", sub: "1 to 10 Dhul Hijjah",
    tips: ["No days are better for good deeds than these ten days (Bukhari 969, Abu Dawud 2438).",
      "The one who will offer a sacrifice should not cut his hair or nails from 1 Dhul Hijjah until it is done (Muslim 1977). Scholars differ on whether this is required or recommended (Hanafis say recommended).",
      "Say a lot of: Allahu Akbar, Alhamdulillah, La ilaha illallah.",
      "Plan to fast the Day of Arafah (9th)."],
    src: "Bukhari 969 · Abu Dawud 2438 · Muslim 1977" },
  { id: "arafah", m: 12, d: 9, ic: "🤲", title: "Day of Arafah", sub: "9 Dhul Hijjah",
    tips: ["Fasting this day expiates (minor) sins of the previous year and the coming year (Muslim 1162). Not for pilgrims at Arafah. Fast on the 9th by your local moon sighting.",
      "The best dua is the dua of the Day of Arafah. The best words: La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamd, wa huwa 'ala kulli shay'in qadir (Tirmidhi 3585, hasan).",
      "Most scholars say takbir after the prayers from Fajr of Arafah to Asr of the 13th."],
    src: "Muslim 1162 · Tirmidhi 3585" },
  { id: "adha", m: 12, d: 10, ic: "🐑", title: "Eid al-Adha", sub: "10 Dhul Hijjah",
    tips: ["Sacrifice after the Eid prayer, not before (Bukhari 5545).",
      "The Prophet ﷺ did not eat on Eid al-Adha until he came back from the prayer (Tirmidhi 542).",
      "The 11th, 12th and 13th are days of eating, drinking and remembering Allah: no fasting on them (Muslim 1141).",
      "Teach the children the story of Ibrahim and Ismail (Quran 37:100-111)."],
    src: "Bukhari 5545 · Muslim 1141 · Tirmidhi 542 · Quran 37" },
];

// White days (13, 14, 15 of every Hijri month): the next start.
const WHITE = { id: "white", ic: "🌕", title: "White days fast (13, 14, 15)", sub: "Every Hijri month",
  tips: ["The Prophet ﷺ told Abu Dharr to fast the 13th, 14th and 15th of each month (Tirmidhi 761, hasan).",
    "Fasting three days of every month is like fasting the whole year (Bukhari 1979).",
    "These are the nights of the full moon: a good night to show the children the moon and talk about the Hijri months."],
  src: "Tirmidhi 761 · Bukhari 1979" };

// Events from `from` onward within ~400 days, soonest first. days = days left (0 = today).
export function upcomingEvents(from, adj = 0, horizon = 400) {
  const start = addDays(from, 0);
  const found = {};
  for (let i = 0; i < horizon; i++) {
    const date = addDays(start, i);
    const h = hijriOf(date, adj);
    for (const e of EVENTS) if (!found[e.id] && e.m === h.m && e.d === h.d) found[e.id] = { ...e, date, days: i, h };
    if (!found.white && h.d === 13) found.white = { ...WHITE, date, days: i, h };
    if (Object.keys(found).length === EVENTS.length + 1) break;
  }
  return Object.values(found).sort((a, b) => a.date - b.date);
}

export const WEEKLY = [
  { id: "jumuah", wd: 5, ic: "🕌", title: "Jumuah (Friday)",
    tips: ["Take a bath (ghusl), wear clean clothes, use perfume and go early (Bukhari 880, 881).",
      "Read Surah Al-Kahf (al-Hakim, graded sahih by al-Albani).",
      "Send a lot of salawat on the Prophet ﷺ on Friday (Abu Dawud 1047).",
      "There is an hour on Friday when a dua is accepted (Bukhari 935). Many scholars say the last hour before Maghrib."],
    src: "Bukhari 880, 881, 935 · Abu Dawud 1047" },
  { id: "monthu", wd: [1, 4], ic: "🍽️", title: "Monday and Thursday fast",
    tips: ["Deeds are presented to Allah on Monday and Thursday, and the Prophet ﷺ liked his deeds to be presented while fasting (Tirmidhi 747, hasan).",
      "Monday is the day the Prophet ﷺ was born and the day revelation came to him (Muslim 1162).",
      "Voluntary: start with one day a month and keep it up."],
    src: "Tirmidhi 747 · Muslim 1162" },
];
