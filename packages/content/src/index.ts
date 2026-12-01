// The site's content, one bundle per language. English (profile.ts) is the source; Arabic
// (profile.ar.ts) is translated from it. Facts that read the same in both are in shared.ts.

import { en } from "./profile";
import { ar } from "./profile.ar";
import type { Content, Locale } from "./types";

export { yearsShipping } from "./shared";
export type * from "./types";
export { ar, en };

export const contents: Record<Locale, Content> = { en, ar };

/** The language a page path belongs to: "/ar" and everything under it is Arabic. */
export function localeFromPath(pathname: string): Locale {
	return /^\/ar(\/|$)/.test(pathname) ? "ar" : "en";
}
