import localFont from "next/font/local";

export const inter = localFont({
  src: "../fonts/inter-text.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});
