import localFont from "next/font/local";

export const zona = localFont({
  src: [
    { path: "../fonts/zona-pro-semibold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/zona-pro-bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-zona",
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});

export const inter = localFont({
  src: "../fonts/inter-text.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});
