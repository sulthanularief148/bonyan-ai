/** Name, address and contact details. Set the two public values in Vercel when the final domain and mailbox are ready. */
export const BRAND = {
  name: "Bonatech AI",
  nameAr: "بوناتك",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://bonyan-ai.vercel.app").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
} as const;

/** Google Apps Script address that saves sign-ups (see SETUP.md). */
export const WAITLIST_URL: string =
  process.env.NEXT_PUBLIC_WAITLIST_URL ||
  "https://script.google.com/macros/s/AKfycbzDXeLaAHZoH0zhYiP1aCy8EeYphaIZFjb2SzsTIxd7JJ6TsMP522heA0l81Rozso8Q/exec";
