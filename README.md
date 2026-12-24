# Bonatech AI — Waitlist Website

**Bilingual (English / Arabic, RTL) pre-launch waitlist site for Bonatech AI, an AI construction-tech platform for the Saudi market.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Sheets-34A853?logo=google&logoColor=white)

## Overview

The "Coming soon" waitlist website for **Bonatech AI**, in English (`/`) and Arabic (`/ar`). It is a static Next.js export. Sign-ups and a three-question survey are saved to a Google Sheet through Google Apps Script, so the site needs no server of its own.

> Built by WebFarm Technovate as a client project.

**Scope rule:** one waitlist page that explains the product and collects sign-ups. The texts come from the first version of this site, corrected. The product is not open yet, so every figure is marked as a sample, features are "planned", and there are no customer prices and no payments. No app screens beyond the one floor plan, no module lists, no roadmap.

## What is on the page

1. **3D hotel** that changes while the visitor scrolls, with the three points, and an email field that carries on to the form.
2. **Three problems** every Saudi project knows, each with its answer.
3. **How it works**: four 3D stations on one gold line. A drawing is scanned, materials are priced, a wardrobe is cut and joined, a vault releases the payment.
4. **Sample record** of one made-up project.
5. **First look**: one floor plan from the prototype stands up from the table and turns from one language to the other.
6. **Who it is for**.
7. **Rising tower**: a 3D building goes from drawing to frame to finished building.
8. **Form, survey and questions**, then a last invitation.

Scroll scenes stop when the visitor prefers less motion or the window is short, and the page is complete without scripts. The 3D models load only when they are needed.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, `output: "export"` static build) |
| UI | React 19, Tailwind CSS 4 (Turbopack loader), lucide-react icons |
| 3D | three.js, loaded after the page |
| Language | TypeScript 5 |
| Forms backend | Google Apps Script web app writing to Google Sheets |
| Assets | Self-hosted WOFF2 fonts, WebP images |
| Tooling | ESLint 9 (`eslint-config-next`) |

## Project structure

```
src/
├── app/
│   ├── (en)/                # English layout, home, privacy, terms  →  /
│   ├── (ar)/ar/             # Arabic layout, home, privacy, terms   →  /ar
│   ├── global-not-found.tsx # Shared 404
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── globals.css          # Colours, fonts, spacing
├── content/                 # All texts: en.ts, ar.ts, pages.en.ts, pages.ar.ts
├── components/              # Story, FirstLook, Rising, Waitlist, Questions, ...
├── three/                   # model.ts (hotel), line.ts (four stations), tower.ts (tower), plan.ts (rooms)
└── lib/                     # brand.ts (address, email, form), scroll.ts, seo.ts, waitlist.ts
google-apps-script/Code.gs   # Sheet handler: sign-ups, survey, dashboard, outreach log
public/                      # Fonts, first look, share images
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

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
