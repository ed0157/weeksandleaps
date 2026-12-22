<div align="center">

# 🍼 Weeks & Leaps

**Your baby's first two years, week by week.**

What to expect this week, one thing to do about it, milestones to spot, and a letter from your baby. No accounts, no tracking, works offline.

### 🔗 [**Open the live app →**](https://weeksandleaps.netlify.app/)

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
- **Your baby's record**: tick milestones with the date you saw them, add firsts and notes, log weight, length and head size, for one baby or several
- **Visit report**: one page for the pediatrician to print, save as PDF or share
- **Backups**: save the record to a file and restore it on any device
- **Why so fussy?**: leaps, growth spurts, the crying weeks, teething, sleep changes and separation anxiety, with what you may notice, what helps, and when to call the pediatrician
- **Dear mama / Dear papa**: a short letter from your baby that changes as they grow
- **Ahead**: a giraffe ruler of the weeks, with birthdays on their real dates, plus the normal range for sitting, crawling and walking
- **Doctor**: milestones you've seen and questions to ask, ready to print, and the checkup in your calendar
- **For you**: a check on how *you* are doing, with a phone line to call

<div align="center">
<img src="docs/home.png" alt="Home screen for a 20-week-old" width="240">
<img src="docs/ahead.png" alt="Giraffe ruler showing the weeks ahead" width="240">
<img src="docs/letter.png" alt="A letter from the baby" width="240">
<br><br>
<img src="docs/desktop.png" alt="Desktop layout" width="740">
</div>

## Features

- **Personalized** — everything adapts to your baby's birth date, and to the due date for babies born three or more weeks early.
- **Bilingual** — full Spanish 🇪🇸 and English 🇬🇧 with a one-tap toggle; auto-detects your browser language on first visit.
- **Private by design** — dates, milestones and notes are stored only in your browser's `localStorage`. No accounts, no servers, no analytics, nothing leaves your device.
- **Installable PWA** — add it to your home screen on iOS and Android for a full-screen, app-like experience ([how to install](#install)).
- **Works offline** — a service worker caches the app shell and fonts after the first load.
- **Mobile-first & accessible** — responsive down to ~360px, 44px+ touch targets, honors `prefers-reduced-motion`.
- **Two small files** — no framework, no build step, no dependencies to install.

## <a name="install"></a>📲 Install on your phone

There's no App Store download — you add it straight from the browser, and it lives on your home screen like any other app (full-screen, works offline).

### iPhone / iPad (Safari)

> Add to Home Screen is only available in **Safari** on iOS — not Chrome or Firefox.

1. Open **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** in Safari.
2. Tap the **Share** button (the square with an arrow ⬆️ at the bottom of the screen).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add** in the top-right. The 🍼 icon appears on your home screen.

### Android (Chrome)

1. Open **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** in Chrome.
2. Either tap the **Install** banner if it appears, **or** tap the **⋮** menu (top-right).
3. Choose **Install app** (or **Add to Home screen**).
4. Confirm **Install**. The 🍼 icon appears in your app drawer / home screen.

### Desktop (Chrome / Edge)

Click the **install icon** (a screen with a down-arrow) in the address bar, or open the **⋮ menu → Install Weeks & Leaps**.

Once installed it launches full-screen with no browser bar, and works with no internet connection after the first open.

## How it works

[`index.html`](index.html) holds the layout, drawings and logic. [`content.js`](content.js) holds every word parents read, in both languages, along with the milestone lists and source links, so advice can be changed without touching the app. Your details are saved in `localStorage` under `weeksandleaps.v1`.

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

The live site is hosted on **Netlify** at **[weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)** — every push to `main` auto-deploys ([deploy log](https://app.netlify.com/projects/weeksandleaps/deploys)).

It's a static site, so any static host works: connect this repository, leave the build command empty, and set the publish directory to the repo root (see [`netlify.toml`](netlify.toml)). HTTPS (required for the service worker) is provided automatically.

## Privacy

Weeks & Leaps collects nothing. There is no backend, no account system, and no analytics. What you enter never leaves your device. It lives only in your browser, and clearing site data removes it. Fonts are loaded from Google Fonts.

## ⚠️ Disclaimer

This is **not a doctor and not medical advice**. It is general information that follows public guidance from the American Academy of Pediatrics, the CDC, the WHO and other medical organizations, and it hasn't been reviewed by a pediatrician. Leaps come from the book *The Wonder Weeks*, not from pediatric guidelines. Every baby develops differently. If you have any concerns about your child's development, talk to your pediatrician.

## Roadmap

- [x] Personalized date entry + `localStorage` persistence
- [x] Spanish / English toggle
- [x] Installable PWA with offline support
- [x] Compact, readable "ruler" redesign
- [x] Tiles redesign with week-by-week advice, letters and a doctor page
- [ ] Pediatrician review of `content.js`
- [x] Deploy to a public URL — [weeksandleaps.netlify.app](https://weeksandleaps.netlify.app/)
- [ ] Optional: multiple babies
- [ ] Optional: custom domain

## License

[MIT](LICENSE) © 2026 Eddy. Contributions and issues welcome.
