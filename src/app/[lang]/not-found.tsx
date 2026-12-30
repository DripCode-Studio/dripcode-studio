"use client";

import { usePathname } from "next/navigation";
import { Pill } from "@/components/pill";
import { getDictionary } from "@/content/ui";
import { to } from "@/lib/i18n";

export default function NotFound() {
  const lang = usePathname().startsWith("/en") ? "en" : "fr";
  const t = getDictionary(lang).notFound;

  return (
    <section className="section">
      <div className="wrap flex flex-col items-start gap-6">
        <h1 className="h1">{t.title}</h1>
        <p>{t.text}</p>
        <Pill href={to(lang)} kind="blue">
          {t.cta}
        </Pill>
      </div>
    </section>
  );
}
