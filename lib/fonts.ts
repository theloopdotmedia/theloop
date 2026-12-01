import { Geist, Geist_Mono } from "next/font/google";

/*
 * Type system: Geist for everything (the wordmark is drawn from it),
 * Geist Mono for labels, numbers and the live clock. Shared by the root
 * layout and global-error, which renders without it.
 */
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/** Classes for `<html>` that expose both font variables. */
export const fontVariables = `${sans.variable} ${mono.variable}`;
