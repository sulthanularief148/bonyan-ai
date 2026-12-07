# Bonatech AI — Waitlist website (Ivory & Gold)

A Next.js site with an English page (`/`) and an Arabic page (`/ar`). `npm run build` turns it into plain files in the `out/` folder,
which you upload to any web hosting. No Node server is needed on the hosting.

## 1. Run it on your computer

```bash
npm install        # first time only
npm run dev        # open http://localhost:3000
```

## 2. Connect the form to Google Sheets

The form sends sign-ups to a Google Sheet through Google Apps Script.

1. Create a Google Sheet (for example "Bonatech AI Waitlist").
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste everything from
   `google-apps-script/Code.gs`. Save.
3. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, allow the permissions, and copy the **Web app URL**
     (it looks like `https://script.google.com/macros/s/AKfy.../exec`).
4. Paste that URL in **one** place, `src/lib/brand.ts` (both the English and Arabic forms use it):

   ```ts
   export const WAITLIST_URL: string = process.env.NEXT_PUBLIC_WAITLIST_URL || "https://script.google.com/macros/s/AKfy.../exec";
   ```

   Or leave the file as it is and set `NEXT_PUBLIC_WAITLIST_URL` in your hosting's build settings.
   Until this is done the form shows "not connected yet" instead of saving sign-ups.

5. Run `npm run dev`, fill in the form once on `/` and once on `/ar`, and check that rows
   appear in the **Waitlist** tab of the sheet. Survey answers go to the **Survey** tab.
   Answers from the Arabic page are saved in English (so the Dashboard counts both pages
   together); the **Language** column shows `ar` for them.

Until step 4 is done, the form shows: "The form is not connected to the Google Sheet yet".

6. **Dashboard (optional, 1 minute):** reload the Google Sheet. A **Bonatech AI** menu appears
   next to Help. Click **Bonatech AI → Set up dashboard** and allow the permissions once.
   It adds a **Dashboard** tab (sign-ups by role, city, channel and day, survey results,
   outreach progress) and an **Outreach log** tab with dropdowns for tracking messages to firms.
   Run it again any time to rebuild the Dashboard; it never deletes your rows.

If you change `Code.gs` after deploying, publish the change: **Deploy → Manage deployments →
Edit (pencil) → Version: New version → Deploy**. The Web app URL stays the same.

## 3. Publish the website

```bash
npm run build
```

Upload **everything inside the `out/` folder** (not the folder itself) to the website's
root folder on the hosting (for example `public_html` for bonyanai.webfarmtech.com).
Replace the old files there.

If the site runs on Vercel (bonyan-ai.vercel.app), commit and push the change instead; Vercel rebuilds it by itself.

## Where things are

| What | File |
| --- | --- |
| Colours, fonts, animations | `src/app/globals.css` |
| Page order (which sections show) | `src/app/page.tsx` |
| Top menu, mobile menu | `src/components/Header.tsx` |
| Hero text + email box | `src/components/Hero.tsx` |
| Animated AI audit picture in the hero | `src/components/HeroVisual.tsx` |
| Moving strip under the hero | `src/components/TrustStrip.tsx` |
| Numbers (500+, 12, 30s, 98%) — replace with real numbers before launch | `src/components/Stats.tsx`, `src/components/ar/StatsAr.tsx` |
| Three problems | `src/components/Problems.tsx` |
| 4 modules (scrolling screens) + 4 steps | `src/components/HowItWorks.tsx` |
| Video + English/Arabic switch | `src/components/Demo.tsx` |
| Who it's for | `src/components/Audience.tsx` |
| Waitlist form, survey, thank-you | `src/components/Waitlist.tsx` |
| FAQ | `src/components/FAQ.tsx` |
| Dark CTA band + footer | `src/components/Footer.tsx` |
| "Join" bar at the bottom on phones | `src/components/StickyCTA.tsx` |
| Product screenshots | `public/img/ivory-*.webp` |
| Link preview image (WhatsApp, LinkedIn) | `public/img/og-en.jpg` |
| Arabic page (same sections, right-to-left) | `src/app/ar/page.tsx`, `src/components/ar/*Ar.tsx` |
| Google Sheet script (form, survey, dashboard) | `google-apps-script/Code.gs` |
