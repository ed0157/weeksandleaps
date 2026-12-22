<div align="center">

<img src="icons/icon-192.png" alt="" width="96">

# Weeks & Leaps

**Your baby's first two years, week by week.**

What to expect this week, why your baby may be fussy, milestones to spot, and a report for the pediatrician. No accounts, no tracking, works offline.

### [**Open the live app →**](https://weeksandleaps.netlify.app/)

[![Netlify Status](https://api.netlify.com/api/v1/badges/290b464d-b050-4e2f-b0e3-47b7f4f0536e/deploy-status)](https://app.netlify.com/projects/weeksandleaps/deploys)
[![PWA](https://img.shields.io/badge/PWA-installable-5E7A4E)](https://web.dev/progressive-web-apps/)
[![No build](https://img.shields.io/badge/build-none-4C7186)](#tech)
[![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20EN-8C5F82)](#features)
[![License: MIT](https://img.shields.io/badge/license-MIT-A9841F)](LICENSE)

<a href="https://weeksandleaps.netlify.app/"><img src="og-image.png" alt="Weeks & Leaps, your baby's first two years, week by week" width="760"></a>

</div>

## What it is

Enter your baby's birth date once. The app then follows their real age:

- **This week**: what's changing, one thing to do, something to try together, and where the advice comes from
- **Why so fussy?**: leaps, growth spurts, the crying weeks, teething, the 4-month sleep change and separation anxiety, with what you may notice, what helps, and when to call the pediatrician
- **Ahead**: a giraffe ruler of the weeks, with birthdays on their real dates and what's coming up, plus the normal range for sitting, crawling and walking
- **Doctor**: milestones for now, for earlier ages and for the next age, questions to ask, and the checkup in your calendar
- **Visit report**: one page for the pediatrician to print, save as PDF or share
- **Your baby's record**: milestones with the date you saw them, firsts and notes, weight, length and head size, for one baby or several
- **Dear mama / Dear papa**: a short letter from your baby that changes as they grow
- **For you**: a check on how *you* are doing, with a phone line to call
- **Help**: how to add the app to a phone or computer, and how to back up your data

<div align="center">
<img src="docs/home.png" alt="Home screen for a 6-month-old" width="240">
<img src="docs/fussy.png" alt="Why your baby may be fussy this week" width="240">
<img src="docs/ahead.png" alt="Giraffe ruler showing the weeks ahead" width="240">
<br><br>
<img src="docs/doctor.png" alt="Doctor page with milestones to tick" width="240">
<img src="docs/report.png" alt="Visit report for the pediatrician" width="240">
<img src="docs/letter.png" alt="A letter from the baby" width="240">
<br><br>
<img src="docs/desktop.png" alt="Desktop layout" width="740">
</div>

## Features

- **Personalized** — everything adapts to your baby's birth date, and to the due date for babies born three or more weeks early.
- **Bilingual** — full Spanish and English with a one-tap toggle; auto-detects your browser language on first visit.
- **Private by design** — dates, milestones and notes are stored only in your browser's `localStorage`. No accounts, no servers, no analytics, nothing leaves your device unless you share a report or a backup yourself.
- **Backups** — save everything to one file and restore it on any device.
- **Installable PWA** — add it to your home screen on iOS and Android for a full-screen, app-like experience ([how to install](#install)).
- **Works offline** — a service worker caches the app shell and fonts after the first load.
- **Mobile-first & accessible** — responsive down to 320px, 44px+ touch targets, honors `prefers-reduced-motion`.
- **Two small files** — no framework, no build step, no dependencies to install.

## <a name="install"></a>Install on your phone

There's no App Store download — you add it straight from the browser, and it lives on your home screen like any other app (full-screen, works offline).

### iPhone / iPad (Safari)

> Add to Home Screen is only available in **Safari** on iOS — not Chrome or Firefox.

1. Open **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** in Safari.
2. Tap the **Share** button (the square with an arrow pointing up). If you don't see it, tap the three dots first.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add** in the top-right. The baby icon appears on your home screen.

If you already used the app in Safari, the installed app may start empty. Save a backup in Safari first, then restore it in the app.

**Still see an old icon?** iOS keeps the icon from the day you added the app. Save a backup first, because **removing the app erases its data**. Then remove it, add it again and restore the backup.

### Android (Chrome)

1. Open **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** in Chrome.
2. Either tap the **Install** banner if it appears, **or** tap the **⋮** menu (top-right).
3. Choose **Install app** (or **Add to Home screen**).
4. Confirm **Install**. The baby icon appears in your app drawer / home screen.

### Desktop (Chrome / Edge)

Click the **install icon** (a screen with a down-arrow) in the address bar, or open the **⋮ menu → Install Weeks & Leaps**.

Once installed it launches full-screen with no browser bar, and works with no internet connection after the first open.

## How it works

[`index.html`](index.html) holds the layout, drawings and logic. [`content.js`](content.js) holds every word parents read, in both languages, along with the milestone lists and source links, so advice can be changed without touching the app. Your details are saved in `localStorage` under `weeksandleaps.v1`; saves from older versions are carried over.

When you change an icon, raise the `?v=` number in `index.html`, `manifest.json` and `sw.js` so browsers fetch the new one. Raise the cache name in `sw.js` with every release.

```
weeksandleaps/
├── index.html          # layout, drawings and logic
├── content.js          # all advice, letters, milestones and sources (EN/ES)
├── manifest.json       # PWA manifest
├── sw.js               # service worker (offline)
├── icons/              # app icons
├── og-image.png        # 1200×630 social preview
└── docs/               # screenshots for this README
```

## <a name="tech"></a>Tech

Plain **HTML + CSS + vanilla JavaScript**. No framework, no bundler, no npm install. Fonts (Nunito and Mali) load from Google Fonts and are cached for offline use. That's the whole stack — it's designed to stay tiny, fast, and dependency-free.

## Run locally

Because it uses a service worker and a manifest, serve it over `http://` (not `file://`):

```bash
# any static server works — for example:
npx serve .
# then open the printed http://localhost:… URL
```

## Deploy

The live site is hosted on **Netlify** at **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** — every merge to `main` auto-deploys ([deploy log](https://app.netlify.com/projects/weeksandleaps/deploys)).

It's a static site, so any static host works: connect this repository, leave the build command empty, and set the publish directory to the repo root (see [`netlify.toml`](netlify.toml)). HTTPS (required for the service worker) is provided automatically.

## Privacy

Weeks & Leaps collects nothing. There is no backend, no account system, and no analytics. What you enter stays in your browser and leaves your device only if you share a report or save a backup yourself. Clearing site data or removing the installed app erases it, so save a backup now and then. Fonts are loaded from Google Fonts.

## Disclaimer

This is **not a doctor and not medical advice**. It is general information that follows public guidance from the American Academy of Pediatrics, the CDC, the WHO and other medical organizations, and it hasn't been reviewed by a pediatrician. Leaps come from the book *The Wonder Weeks*, not from pediatric guidelines. Every baby develops differently. If you have any concerns about your child's development, talk to your pediatrician.

## Roadmap

- [x] Personalized date entry + `localStorage` persistence
- [x] Spanish / English toggle
- [x] Installable PWA with offline support
- [x] Compact, readable "ruler" redesign
- [x] Tiles redesign with week-by-week advice, letters and a doctor page
- [x] Fussy-time guide
- [x] Baby record, visit report, growth log and backups
- [x] Multiple babies
- [ ] Pediatrician review of `content.js`
- [ ] Native-speaker review of the Spanish
- [x] Deploy to a public URL — [weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)
- [ ] Optional: custom domain

## License

[MIT](LICENSE) © 2026 Eddy. Contributions and issues welcome.
