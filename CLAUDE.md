# Daily Dua

Islamic learning and routine app: a Today checklist (tasks done and dhikr said vs the daily target, after-prayer counted separately per prayer), morning/evening/prayer/sleep adhkar with counters, a learn-a-surah plan (one short surah at a time, carried over until learned), a Business & rizq list (duas and a surah to recite in the owner's restaurant, 7 am to 1 pm), a free tasbih counter, a My day timetable with offline prayer times, a dua library, short hadith for daily life, a Quran plan (daily pages, 30-para khatm tracker, what to read when), a Hijri calendar with upcoming events and preparation tips, and "teach your kids" cards.
Installable PWA for an Android phone (Chrome). Live at https://maazpendari01.github.io/daily-dua/ (GitHub Pages, public repo `Maazpendari01/daily-dua`, branch `main`, root folder).

## Stack
Plain HTML, CSS and ES modules. No build step, no npm dependencies. Node 20+ only for tests, icons and the local server.

- `index.html` shell · `css/app.css` styles · `js/app.js` screens, storage, events
- `js/data.js` the original adhkar and routines (each phrase line: `Arabic | reading | meaning`)
- `js/library.js` duas, hadith, the 30-surah learning path (`HIFZ`), Sunnah of daily life (`SUNNAH`), Quran guide, para names, kids cards
- `js/today.js` the Today checklist totals and the surah plan. Pure, unit-tested.
- `js/times.js` prayer times (Karachi 18 degrees, Hanafi or Shafi'i Asr) and the My day timetable. Pure, tested against `test/fixtures/prayer-times.json`.
- `js/namaz.js` How to pray, the Hanafi way (as in Deeniyat maktab books): steps with position pictures, rakat table, witr, sajdah sahw. Tested in `test/namaz.test.js`.
- `js/guide.js` ordered guides: Fajr to shop (`SUBAH`), Quran to play in the shop (`SHOP_QURAN`, audio from cdn.islamic.network, played by one app-wide `Audio` in app.js), and making dua in the masjid in Urdu (`MASJID`). Tested in `test/guide.test.js`.
- `js/seerah.js` Seerah of the Prophet ﷺ: 36 chapters (English, Roman Urdu, a lesson for the reader), read progress in `ad3:learn` (`s`). Tested in `test/seerah.test.js`.
- `js/hausla.js` Hausla (motivation): Quran verses and sahih/hasan hadith on Allah's mercy, gentleness, creation, blessings, nearness, hard times, trust and hope, one topic button each (`#hausla/<topic>`), with Urdu meaning and a short reflection. Quran Arabic is copied from the Tanzil fixture; items with `from` reuse a `HADITH` entry. `SOCHO` (`#hausla/socho`) holds one-line reflections in our own words, shown big and labelled "Reflection, not a quote", each with `ref` to a Hausla item as its proof; the day's reflection shows on Today. Tested in `test/hausla.test.js`.
- Reminders: `icsReminders` in times.js makes a 30-day calendar file (5 prayers + shop) from My day; the phone calendar gives the alerts (no push server).
- `js/hijri.js` Hijri date (Intl `islamic-umalqura`, offline) and the events list. Pure, unit-tested.
- `sw.js` offline cache. Bump `VERSION` on every release; every `js/` file must be in `FILES` (tested).
- `scripts/make-icons.js` draws `icons/*.png` (`npm run icons`)

## Run and test
- `npm test` runs all tests (`node --test`, which finds every `*.test.js`; on Node 22 `node --test test/` no longer works)
- `npm run serve` serves on http://localhost:8090
- Check screens at 390px wide before a release.

## Rules
- Religious content: only Quran or well-known sahih/hasan hadith, each with its reference and grade. Weak narrations are labelled "Weak" with an honest note. Never invent or paraphrase a hadith as if quoted. Accuracy beats volume.
- The money tracker app shares the origin `maazpendari01.github.io`. Storage keys here start with `ad3:` only. Never call `localStorage.clear()` or touch other keys. The service worker only deletes caches named `daily-dua-*`.
- A dua is never counted twice: the through-the-day list shares nothing with after-prayer, and Quran-tab ticks that are also on a routine use that routine key (`k` in QURAN_DAILY). Tests enforce both, and that the shop list repeats nothing from the other lists.
- After Fajr, the items the Morning list repeats (tahlil, Ayat al-Kursi, the Quls) are left out (`FAJR_IN_MORNING` in today.js). The Forgiveness list (`R.tawbah`) is on demand and not in the daily total.
- Phrase lines are `Arabic | reading | English | Urdu` (Urdu meaning in English letters). Every dua and surah line needs the Urdu column (tested). Urdu shows by default; English is off unless turned on in Settings.
- Quran text for the surah plan comes from Tanzil (`test/fixtures/tanzil.json`); the test compares every surah against it.
- Escape everything put into HTML with `H()` in app.js.
- No emoji and no pictures (svg/img) in the app: plain text labels only (tested in `test/plain.test.js`). The PNG app icons stay for installing.
- Release: bump `VERSION` in sw.js, `npm test`, commit, `git push`.
