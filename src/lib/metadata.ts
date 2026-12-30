import type { Metadata } from "next";
import { locales, to, type Locale } from "./i18n";

/** Title, description and language links for one page. */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [l, to(l, path)]));
  return {
    title,
    description,
    alternates: {
      canonical: to(lang, path),
      languages: { ...languages, "x-default": to("fr", path) },
    },
    openGraph: {
      title,
      description,
      url: to(lang, path),
      siteName: "DripCode Studio",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
