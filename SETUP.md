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
   If the sheet does not confirm a sign-up, the form shows an error and the visitor can try again.

5. Run `npm run dev`, fill in the form once on `/` and once on `/ar`, and check that rows
   appear in the **Waitlist** tab of the sheet. Survey answers go to the **Survey** tab.
   Answers from the Arabic page are saved in English (so the Dashboard counts both pages
   together); the **Language** column shows `ar` for them.

**Check that it is really open:** open the Web app URL in a private browser window. You must see
`{"ok":true,"service":"Bonatech AI waitlist"}`. If Google asks you to sign in, visitors cannot save anything:
go to **Deploy → Manage deployments → Edit (pencil)**, set *Who has access* to **Anyone**, choose **New version**, and deploy.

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

## 4. Use the final domain

In Vercel: **Settings → Environment Variables**. Add `NEXT_PUBLIC_SITE_URL` (for example `https://bonatechai.com`) and
`NEXT_PUBLIC_CONTACT_EMAIL`, then redeploy. Then add the domain in Google Search Console and submit `/sitemap.xml`.

## Where things are

| What | File |
| --- | --- |
| All texts on the page | `src/content/en.ts`, `src/content/ar.ts` |
| Privacy and terms | `src/content/pages.en.ts`, `src/content/pages.ar.ts` |
| Page order | `src/components/Home.tsx` |
| 3D hotel | `src/components/Story.tsx`, `src/three/model.ts` |
| Floor plan that stands up | `src/components/FirstLook.tsx`, `public/look/` |
| Rising tower | `src/components/Rising.tsx`, `src/three/tower.ts` |
| Form and survey | `src/components/Waitlist.tsx` |
| Colours, fonts, spacing | `src/app/globals.css` |
| Titles, share previews | `src/lib/seo.ts`, `public/img/og-en.jpg`, `public/img/og-ar.jpg` |
| Web address, email, form address | `src/lib/brand.ts` |
| Google Sheet script | `google-apps-script/Code.gs` |
