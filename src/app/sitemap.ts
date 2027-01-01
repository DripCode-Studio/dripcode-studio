import type { MetadataRoute } from "next";
import { aiPath, aiTopics } from "@/content/ai";
import { legalPages } from "@/content/legal";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { locales, to } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    ...aiTopics.map((t) => `${aiPath}/${t.slug}`),
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/labs",
    "/studio",
    "/contact",
    ...legalPages.map((p) => `/legal/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: site.url + to(lang, path),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, site.url + to(l, path)])) },
    })),
  );
}
