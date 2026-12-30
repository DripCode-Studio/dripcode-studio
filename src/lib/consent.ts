import { useSyncExternalStore } from "react";
import { LANG_COOKIE, type Locale } from "./i18n";

const COOKIE = "dcs_consent";
const SIX_MONTHS = 60 * 60 * 24 * 182;
const ONE_YEAR = 60 * 60 * 24 * 365;
const CHANGED = "dcs:consent";
export const OPEN_CONSENT = "dcs:consent-open";

export interface Consent {
  audience: boolean;
  embeds: boolean;
}

function writeCookie(name: string, value: string, maxAge: number) {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; samesite=lax`;
}

export function saveLanguage(lang: Locale) {
  writeCookie(LANG_COOKIE, lang, ONE_YEAR);
}

export function saveConsent({ audience, embeds }: Consent) {
  writeCookie(COOKIE, `${Number(audience)}${Number(embeds)}`, SIX_MONTHS);
  window.dispatchEvent(new Event(CHANGED));
}

/** Two digits, audience then embeds; "" when no choice was made yet. */
function read() {
  return document.cookie.match(/(?:^|; )dcs_consent=([01]{2})/)?.[1] ?? "";
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGED, callback);
  return () => window.removeEventListener(CHANGED, callback);
}

/** undefined on the server, null before any choice, then the saved choice. */
export function useConsent(): Consent | null | undefined {
  const raw = useSyncExternalStore(subscribe, read, () => undefined);
  if (raw === undefined) return undefined;
  if (raw === "") return null;
  return { audience: raw[0] === "1", embeds: raw[1] === "1" };
}
