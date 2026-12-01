import localFont from "next/font/local";

/* Self-hosted and preloaded, with size-matched fallbacks to limit layout shift. Both fonts are OFL licensed.
   Montserrat echoes the lettering of "CAMPUS" in the logo; Figtree is used for reading. */
export const display = localFont({
  src: "./montserrat-latin-wght-normal.woff2", weight: "100 900", variable: "--font-montserrat", display: "swap",
  adjustFontFallback: "Arial",
});
export const body = localFont({
  src: "./figtree-latin-wght-normal.woff2", weight: "300 900", variable: "--font-figtree", display: "swap",
  adjustFontFallback: "Arial",
});
