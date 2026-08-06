import { Fraunces, Manrope } from "next/font/google";

/**
 * Display face — used sparingly for hero headlines, the wordmark, and
 * moments that need editorial, luxury weight (Fraunces carries an
 * optical "soft/wonk" personality distinct from the usual Playfair/DM Serif
 * defaults, which suits a beauty brand rather than a finance/news one).
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * Body / UI face — geometric, warm, slightly rounded terminals give it
 * more character than Inter while staying legible at small UI sizes.
 */
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
