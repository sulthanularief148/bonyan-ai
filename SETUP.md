# Bonyan AI — Waitlist website (Ivory & Gold)

A one-page Next.js site. `npm run build` turns it into plain files in the `out/` folder,
which you upload to any web hosting. No Node server is needed on the hosting.

## 1. Run it on your computer

```bash
npm install        # first time only
npm run dev        # open http://localhost:3000
```

## 2. Connect the form to Google Sheets

The form sends sign-ups to a Google Sheet through Google Apps Script.

1. Create a Google Sheet (for example "Bonyan AI Waitlist").
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste everything from
   `google-apps-script/Code.gs`. Save.
3. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, allow the permissions, and copy the **Web app URL**
     (it looks like `https://script.google.com/macros/s/AKfy.../exec`).
4. Open `src/components/Waitlist.tsx` and paste that URL on line 6:

   ```ts
   const SHEET_URL = "https://script.google.com/macros/s/AKfy.../exec";
   ```

5. Run `npm run dev`, fill in the form once, and check that a row appears in the
   **Waitlist** tab of the sheet. Survey answers go to the **Survey** tab.

Until step 4 is done, the form shows: "The form is not connected to the Google Sheet yet".

## 3. Publish the website

```bash
npm run build
```

Upload **everything inside the `out/` folder** (not the folder itself) to the website's
root folder on the hosting (for example `public_html` for bonyanai.webfarmtech.com).
Replace the old files there.

## Where things are

| What | File |
| --- | --- |
| Colours, fonts, animations | `src/app/globals.css` |
| Page order (which sections show) | `src/app/page.tsx` |
| Top menu, mobile menu | `src/components/Header.tsx` |
| Hero text + email box | `src/components/Hero.tsx` |
| Animated AI audit picture in the hero | `src/components/HeroVisual.tsx` |
| Moving strip under the hero | `src/components/TrustStrip.tsx` |
| Numbers (500+, 12, 30s, 98%) | `src/components/Stats.tsx` |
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

## Old dark design

The old dark-theme files (3D hero, parallax, theme switch, old fonts and dark screenshots)
were moved, not deleted, to `_archive/old-dark-theme/`. They are not part of the build.
Delete that folder whenever you no longer need it.

## Not done yet

- The "العربية" link goes to `/ar`, but there is no Arabic page in this project yet.
