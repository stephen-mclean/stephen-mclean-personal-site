import { Inconsolata, Titillium_Web } from "next/font/google";

export const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-titillium",
  display: "swap",
});

export const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
  display: "swap",
});
