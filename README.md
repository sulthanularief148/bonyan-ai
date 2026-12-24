# Bonatech AI — Waitlist Website

**Bilingual (English / Arabic, RTL) pre-launch waitlist site for Bonatech AI, an AI construction-tech platform for the Saudi market.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Sheets-34A853?logo=google&logoColor=white)

## Overview

This repository contains the marketing and waitlist website for **Bonatech AI** (formerly Bonyan AI). The product it promotes checks building drawings against the Saudi Building Code, prices the Bill of Quantities against the Saudi market, and releases payments only when work is verified on site.

The site is a **fully static Next.js export** with two first-class language versions: English at `/` and Arabic at `/ar`, each with its own root layout, metadata and right-to-left typography. Waitlist sign-ups and a short survey are stored in a Google Sheet through a Google Apps Script web app, so the site needs no server or database of its own.

> Built by WebFarm Technovate as a client project.

## Key features

- **3D story**: one hotel model, drawn live with three.js, that changes as the visitor scrolls: code check, floor price, factory parts and payment. It draws only when something moves, loads after the text, respects reduced motion and falls back to a picture when 3D is not available.
- **Real product screens** from the working prototype, with a slider that compares English and Arabic.
- **26 pages, 13 in each language**: home, 4 product pages, a guide index, 5 guides with official sources, privacy and terms.
- **Honest claims**: the site says what works, what is being built and what is needed before launch. Prices and companies in the screens are samples.
- **Two-step waitlist form** plus an optional survey. It shows success only after the Google Sheet confirms, keeps one ID on retry, and has a hidden field against bots.
- **Google Sheets backend** (`google-apps-script/Code.gs`): sign-ups, survey, a one-click Dashboard and an Outreach log.
- **SEO**: own title and description on every page, canonical and `hreflang` links, sitemap, share images, and structured data (Organization, WebSite, Article, FAQ, Breadcrumb).
- **One set of components, texts per language**: a new page or language needs only a content file.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, `output: "export"` static build) |
| UI | React 19, Tailwind CSS 4 (Turbopack loader), lucide-react icons |
| 3D | three.js, loaded after the page |
| Language | TypeScript 5 |
| Forms backend | Google Apps Script web app writing to Google Sheets |
| Assets | Self-hosted WOFF2 fonts, WebP product screens |
| Tooling | ESLint 9 (`eslint-config-next`) |

## Project structure

```
src/
├── app/
│   ├── (en)/                # English layout, home and [...slug] pages  →  /
│   ├── (ar)/ar/             # Arabic layout, home and [...slug] pages   →  /ar
│   ├── global-not-found.tsx # Shared 404
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── globals.css          # Colours, fonts, spacing
├── content/                 # All texts: en.ts, ar.ts, pages.en.ts, pages.ar.ts
├── components/              # Header, Story, Compare, Waitlist, Article, Footer, ...
├── three/                   # The 3D hotel: plan.ts (rooms), model.ts (drawing and camera)
└── lib/                     # brand.ts (address, email, form), seo.ts, waitlist.ts
google-apps-script/Code.gs   # Sheet handler: sign-ups, survey, dashboard, outreach log
public/                      # Fonts, product screens, share images
SETUP.md                     # Step-by-step setup and publishing guide
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- A Google account (only to connect the waitlist form)

### Install and run

```bash
git clone https://github.com/sulthanularief148/bonyan-ai.git
cd bonyan-ai
npm install
npm run dev
```

Open http://localhost:3000 for English and http://localhost:3000/ar for Arabic.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_WAITLIST_URL` | Optional | Google Apps Script web-app URL that receives sign-ups. If unset, the value in `src/lib/brand.ts` is used. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public address used in canonical links, the sitemap and share images. Set it to the final domain, for example `https://bonatechai.com`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Contact address shown on the privacy page. |

```env
NEXT_PUBLIC_WAITLIST_URL=https://script.google.com/macros/s/<deployment-id>/exec
```

### Connect the waitlist to Google Sheets

1. Create a Google Sheet, open **Extensions → Apps Script** and paste in `google-apps-script/Code.gs`.
2. **Deploy → New deployment → Web app** (execute as *Me*, access *Anyone*) and copy the web-app URL.
3. Set it as `NEXT_PUBLIC_WAITLIST_URL` (or in `src/lib/brand.ts`).
4. Reload the sheet and use the **Bonatech AI → Set up dashboard** menu to build the Dashboard and Outreach log tabs.

Full instructions, including how to redeploy script changes, are in [`SETUP.md`](SETUP.md).

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm run start` | Start Next.js in production mode |
| `npm run lint` | Run ESLint |

## Deployment

`npm run build` writes the complete website to `out/`, which can be uploaded to any static host. The repository is also set up for Vercel, which rebuilds on every push; the canonical URL configured in `src/lib/brand.ts` is https://bonyan-ai.vercel.app.

## Before launch

1. The Apps Script web app must be open to **Anyone**. Check it in a private window (see `SETUP.md`).
2. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Have a native Arabic speaker read the Arabic pages, and a Saudi lawyer read privacy and terms.
4. Check the guides again when a law changes. `CHECKED_ON` in `src/content/index.ts` is the date shown to readers.

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
