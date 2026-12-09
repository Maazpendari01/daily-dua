# Daily Dua

Islamic learning and routine app: morning/evening/prayer/sleep adhkar with counters, a dua library, short hadith for daily life, a Quran plan (daily pages, 30-para khatm tracker, what to read when), a Hijri calendar with upcoming events and preparation tips, and "teach your kids" cards.
Installable PWA for an Android phone (Chrome). Live at https://maazpendari01.github.io/daily-dua/ (GitHub Pages, public repo `Maazpendari01/daily-dua`, branch `main`, root folder).

## Stack
Plain HTML, CSS and ES modules. No build step, no npm dependencies. Node 20+ only for tests, icons and the local server.

- `index.html` shell · `css/app.css` styles · `js/app.js` screens, storage, events
- `js/data.js` the original adhkar and routines (each phrase line: `Arabic | reading | meaning`)
- `js/library.js` duas, hadith, Quran guide, para names, kids cards
- `js/hijri.js` Hijri date (Intl `islamic-umalqura`, offline) and the events list. Pure, unit-tested.
- `sw.js` offline cache. Bump `VERSION` on every release.
- `scripts/make-icons.js` draws `icons/*.png` (`npm run icons`)

## Run and test
- `npm test` runs all tests (`node --test test/`)
- `npm run serve` serves on http://localhost:8090
- Check screens at 390px wide before a release.

## Rules
- Religious content: only Quran or well-known sahih/hasan hadith, each with its reference and grade. Weak narrations are labelled "Weak" with an honest note. Never invent or paraphrase a hadith as if quoted. Accuracy beats volume.
- The money tracker app shares the origin `maazpendari01.github.io`. Storage keys here start with `ad3:` only. Never call `localStorage.clear()` or touch other keys. The service worker only deletes caches named `daily-dua-*`.
- Escape everything put into HTML with `H()` in app.js.
- Release: bump `VERSION` in sw.js, `npm test`, commit, `git push`.
