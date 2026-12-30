export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** A text written in both languages of the site. */
export type Text = Record<Locale, string>;

export const LANG_COOKIE = "dcs_lang";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Path inside the site for a language: to("fr", "/services") → "/fr/services". */
export function to(lang: Locale, path = "") {
  return `/${lang}${path}`;
}
