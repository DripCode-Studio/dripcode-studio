import Image from "next/image";
import Link from "next/link";
import { legalPages } from "@/content/legal";
import { services } from "@/content/services";
import { getDictionary } from "@/content/ui";
import { to, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ManageCookies } from "./consent-banner";
import { Pill } from "./pill";

export function SiteFooter({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const footerServices = ["visual-identity", "websites", "web-apps", "cybersecurity", "ai-automation"];

  const columns = [
    {
      title: t.footer.navigation,
      links: [
        { label: t.nav.projects, href: to(lang, "/projects") },
        { label: t.nav.labs, href: to(lang, "/labs") },
        { label: t.nav.studio, href: to(lang, "/studio") },
        { label: t.footer.clients, href: to(lang, "/studio#clients") },
        { label: t.nav.contact, href: to(lang, "/contact") },
      ],
    },
    {
      title: t.nav.services,
      links: [
        ...services
          .filter((s) => footerServices.includes(s.slug))
          .map((s) => ({ label: s.title[lang], href: to(lang, `/services/${s.slug}`) })),
        { label: t.allServices, href: to(lang, "/services") },
      ],
    },
    { title: t.footer.social, links: site.social.map((s) => ({ label: s.name, href: s.href })) },
    {
      title: t.footer.legal,
      links: legalPages.map((p) => ({ label: p.title[lang], href: to(lang, `/legal/${p.slug}`) })),
    },
  ];

  return (
    <footer className="round-top gutter bg-mist pt-[clamp(64px,8vw,104px)] pb-[clamp(20px,4vw,56px)]">
      <div className="wrap flex flex-col gap-[clamp(36px,4vw,56px)]">
        <h2 className="h1 max-w-[640px]">{t.footer.title}</h2>
        <div className="flex flex-col gap-[clamp(40px,5vw,64px)] rounded-[28px] bg-white p-[clamp(24px,4.5vw,60px)]">
          <div className="split">
            <div className="flex flex-col items-start gap-5">
              <Image src="/logo.svg" alt="DripCode Studio" width={176} height={112} className="h-28 w-auto" unoptimized />
              <p className="small max-w-[300px]">{t.footer.about}</p>
              <a href={`mailto:${site.email}`} className="link py-2 text-lg font-semibold">
                {site.email}
              </a>
            </div>
            <div className="rows self-start">
              <Booking {...t.contact.call} href={site.calendly} kind="blue" />
              <Booking {...t.contact.consult} href={site.cal} kind="line" />
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(135px,1fr))] gap-x-5 gap-y-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-2 text-base font-semibold">{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link inline-block py-1 text-[15px] leading-[26px] text-sub"
                        {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-sub">
            <span>© 2026 DripCode Studio. {t.footer.rights}</span>
            <ManageCookies>{t.footer.cookies}</ManageCookies>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Booking({
  title,
  text,
  cta,
  href,
  kind,
}: {
  title: string;
  text: string;
  cta: string;
  href: string;
  kind: "blue" | "line";
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-6">
      <div className="flex-[1_1_240px]">
        <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{title}</h3>
        <p className="small">{text}</p>
      </div>
      <Pill href={href} kind={kind}>
        {cta}
      </Pill>
    </div>
  );
}
