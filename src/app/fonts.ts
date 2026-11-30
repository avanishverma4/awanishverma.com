import { Mona_Sans } from "next/font/google";
import localFont from "next/font/local";

// Mona Sans and its companion monospace, Monaspace Neon: both by GitHub, both free (SIL OFL).
// Mona Sans is variable in weight and width; display headings use a wider cut (see globals.css).
// Monaspace Neon sets numbers, indexes, dates, and labels.
export const monaSans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona-sans" });

export const monaspaceNeon = localFont({
  src: [
    { path: "../../node_modules/@fontsource/monaspace-neon/files/monaspace-neon-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/monaspace-neon/files/monaspace-neon-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/monaspace-neon/files/monaspace-neon-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-monaspace-neon",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const fontVariables = `${monaSans.variable} ${monaspaceNeon.variable}`;
