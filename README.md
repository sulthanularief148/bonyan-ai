# Bonatech AI — Waitlist Website

**Bilingual (English / Arabic, RTL) pre-launch waitlist site for Bonatech AI, an AI construction-tech platform for the Saudi market.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Sheets-34A853?logo=google&logoColor=white)

## Overview

The "Coming soon" waitlist website for **Bonatech AI**, in English (`/`) and Arabic (`/ar`). The pages are static. Sign-ups and a three-question survey are saved to a Google Sheet through Google Apps Script. One small server route is used only if you switch on free AI answers in the assistant.

> Built by WebFarm Technovate as a client project.

**Scope rule:** one waitlist page that explains the product and collects sign-ups. The texts come from the first version of this site, corrected. The product is not open yet, so every figure is marked as a sample, features are "planned", and there are no customer prices and no payments. No app screens beyond the one floor plan, no module lists, no roadmap.

## What is on the page

1. **Opening film**: a finished tower at dusk. While the visitor scrolls it comes apart until only the gold drawing is left, and the three problems with their answers appear on the way.
2. **3D hotel** with the three points the client wants to show: blueprint audit, SBC compliance, smart contracts.
3. **How it works**: the camera walks along one gold line with four 3D stations (scan, price, parts, payment).
4. **One project**: a sample record with a code check, a floor swap the visitor can try, price match, milestone, QR passport and the time after handover.
5. **First look**: one floor plan from the prototype turns from one language to the other.
6. **Who it is for**: five groups.
7. **Film, forwards**: the drawing becomes the finished tower, and the form with its three-question survey opens in front of it.
8. **Questions** in five groups, then the footer.

On every page: a dark and a light theme (follows the device until the visitor chooses), the Bonatech assistant, and on phones a bar at the bottom with the Join button. The bar steps aside while the form is on the screen.

Scroll scenes stop when the visitor prefers less motion or the window is short, and the page is complete without scripts. The film and the 3D models load only when they are needed.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static pages and one optional API route) |
| UI | React 19, Tailwind CSS 4 (Turbopack loader), lucide-react icons |
| 3D | three.js for the live models, Blender for the film (see `film/README.md`) |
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
│   ├── api/ask/             # Optional AI answers for the assistant
│   ├── global-not-found.tsx # Shared 404
│   ├── sitemap.ts · robots.ts · manifest.ts
│   └── globals.css          # Colours, fonts, spacing
├── content/                 # All texts: en.ts, ar.ts, pages.en.ts, pages.ar.ts
├── components/              # Opening, Story, Line, Record, FirstLook, Who, Waitlist, Questions, Footer, Dock, Assistant
├── three/                   # model.ts (hotel), line.ts (four stations), studio.ts (light, wood and stone), plan.ts (rooms)
└── lib/                     # brand.ts (address, email, form), scroll.ts, film.ts, theme.ts, knowledge.ts (assistant answers), seo.ts, waitlist.ts
film/                        # Blender scripts for the film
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
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Contact address shown in the footer and on the privacy page. |
| `GEMINI_API_KEY` | Optional | Lets the assistant answer questions that the page does not cover. Set it only in Vercel, never in the code. Without it the assistant uses its built-in answers, which cost nothing. |
| `GEMINI_MODEL` | Optional | Another Gemini model name. The default is `gemini-2.5-flash`. |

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
| `npm run build` | Build the site for production |
| `npm run start` | Serve the production build on your computer |
| `npm run lint` | Run ESLint |

## Deployment

The repository is connected to Vercel, which rebuilds on every push. The canonical address in `src/lib/brand.ts` is https://bonyan-ai.vercel.app. Any other host must run Node.js (`npm run build`, then `npm run start`).

## Before launch

1. The Apps Script web app must be open to **Anyone**. Check it in a private window (see `SETUP.md`).
2. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Have a native Arabic speaker read the Arabic pages, and a Saudi lawyer read privacy and terms.

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
