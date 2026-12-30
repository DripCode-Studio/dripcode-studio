"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/content/ui";
import { locales, to, type Locale } from "@/lib/i18n";
import { saveLanguage } from "@/lib/consent";
import { Pill } from "./pill";

type Labels = Pick<Dictionary, "nav" | "menu" | "close" | "langLabel">;

export function SiteHeader({ lang, t }: { lang: Locale; t: Labels }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  const links = [
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/labs", label: t.nav.labs },
    { href: "/studio", label: t.nav.studio },
  ];
  const current = (href: string) => (rest.startsWith(href) ? "page" : undefined);

  return (
    <header className="gutter">
      <nav className="wrap flex items-center justify-between gap-5 py-3.5" aria-label="Navigation">
        <Link href={to(lang)} aria-label="DripCode Studio" className="flex-none" onClick={() => setOpen(false)}>
          <Image src="/logo.svg" alt="" width={104} height={66} className="h-[66px] w-auto" preload unoptimized />
        </Link>

        <div className="site-nav">
          {links.map((link) => (
            <Link key={link.href} href={to(lang, link.href)} aria-current={current(link.href)} className="link">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3.5">
          <div className="flex" role="group" aria-label={t.langLabel}>
            {locales.map((l) => (
              <Link
                key={l}
                href={to(l, rest)}
                hrefLang={l}
                lang={l}
                aria-label={l === "fr" ? "Français" : "English"}
                aria-current={l === lang ? "true" : undefined}
                className="lang"
                onClick={() => saveLanguage(l)}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
          <Pill href={to(lang, "/contact")} className="only-wide">
            {t.nav.contact}
          </Pill>
          <button
            type="button"
            className="pill-plain only-narrow"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </nav>

      {open && (
        <nav id="menu" aria-label={t.menu} className="only-narrow border-t border-line pt-2 pb-6">
          {[...links, { href: "/contact", label: t.nav.contact }].map((link) => (
            <Link
              key={link.href}
              href={to(lang, link.href)}
              aria-current={current(link.href)}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-[28px] font-medium tracking-[-0.02em]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
