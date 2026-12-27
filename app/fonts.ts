import { Anybody, Hanken_Grotesk } from "next/font/google";

// wdth is what lets the display face stretch and squeeze during motion.
export const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
});

export const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});
