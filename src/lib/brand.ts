/* One place for the brand name, domain and colours.
   Page metadata, the logo and structured data read from here. */
export const BRAND = {
  name: "Bonatech AI",
  domain: "bonyan-ai.vercel.app",
  url: "https://bonyan-ai.vercel.app",
  colors: { navy: "#14213D", gold: "#C59A3E", ivory: "#FAF8F3" },
} as const;

/** Google Apps Script web-app URL that saves waitlist sign-ups (see SETUP.md).
 *  Set NEXT_PUBLIC_WAITLIST_URL at build time, or paste the URL here. Both forms (EN + AR) use it. */
export const WAITLIST_URL: string =
  process.env.NEXT_PUBLIC_WAITLIST_URL ||
  "https://script.google.com/macros/s/AKfycbzDXeLaAHZoH0zhYiP1aCy8EeYphaIZFjb2SzsTIxd7JJ6TsMP522heA0l81Rozso8Q/exec";
