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

- **Two native language versions**: separate English and Arabic route groups (`(en)` and `(ar)`), Arabic-specific components, RTL layout and self-hosted Arabic and Latin web fonts.
- **Conversion-focused landing page**: hero with an animated "AI audit" visual, trust strip, animated stats counters, problem / solution sections, a scroll-driven "How it works" story with product screens, audience cards, FAQ and a mobile sticky call-to-action.
- **Product demo**: embedded teaser video with an English / Arabic switch.
- **Two-step waitlist form**: name, email and role, then company, city, optional WhatsApp number and consent, followed by an optional survey. Includes inline validation and a honeypot field against bots.
- **Google Sheets backend** (`google-apps-script/Code.gs`): saves sign-ups and survey answers to separate tabs, normalises Arabic answers to English so both pages report together, and adds a one-click **Dashboard** (sign-ups by role, city, channel and day, survey results) plus an **Outreach log** tab.
- **SEO ready**: per-language metadata, Open Graph and Twitter cards with dedicated preview images, `hreflang` alternates, JSON-LD `SoftwareApplication` structured data, generated `sitemap.xml`, `robots.txt` and web manifest.
- **Lightweight animation**: scroll reveals and counters built on CSS and `IntersectionObserver`, with no heavy animation runtime on the page.
- **Single brand config**: name, URL and colours live in `src/lib/brand.ts`.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, `output: "export"` static build) |
| UI | React 19, Tailwind CSS 4 (Turbopack loader) |
| Language | TypeScript 5 |
| Forms backend | Google Apps Script web app writing to Google Sheets |
| Assets | Self-hosted WOFF2 fonts, WebP product screens, MP4 teasers |
| Tooling | ESLint 9 (`eslint-config-next`) |

## Project structure

```
src/
├── app/
│   ├── (en)/                # English root layout and page  →  /
│   ├── (ar)/ar/             # Arabic root layout and page   →  /ar
│   ├── global-not-found.tsx # Shared 404 for both root layouts
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── globals.css          # Colours, fonts and animation utilities
├── components/              # English sections (Hero, HowItWorks, Waitlist, FAQ, ...)
│   └── ar/                  # Arabic versions of each section
└── lib/brand.ts             # Brand name, URL, colours and waitlist endpoint
google-apps-script/Code.gs   # Sheet handler: sign-ups, survey, dashboard, outreach log
public/                      # Fonts, images, Open Graph images and teaser videos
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

The headline numbers in `Stats.tsx` / `StatsAr.tsx` are placeholders and the product screens are prototypes with sample data; replace them with real figures and screenshots before a public launch.

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
