import Link from "next/link";
import { services, type Service } from "@/content/services";
import type { Dictionary } from "@/content/ui";
import { to, type Locale } from "@/lib/i18n";
import { ServiceIcon } from "./service-icon";

/** Drip and Code, each with its four services. */
export function ServiceBoard({ lang, t }: { lang: Locale; t: Pick<Dictionary, "sides"> }) {
  return (
    <div className="flex flex-col gap-4">
      <Side name="Drip" tint="#f6d5cf" role={t.sides.drip} side="drip" lang={lang} />
      <Side name="Code" tint="#c9dbf6" role={t.sides.code} side="code" lang={lang} />
    </div>
  );
}

function Side({
  name,
  tint,
  role,
  side,
  lang,
}: {
  name: string;
  tint: string;
  role: string;
  side: Service["side"];
  lang: Locale;
}) {
  return (
    <div className="svc-grid">
      <div className="svc-lead" style={{ background: tint }}>
        <h3 className="svc-lead-name">{name}</h3>
        <p className="max-w-[270px] text-xl leading-[1.35] font-medium tracking-[-0.01em]">{role}</p>
      </div>
      {services
        .filter((s) => s.side === side)
        .map((s) => (
          <ServiceCard key={s.slug} service={s} lang={lang} />
        ))}
    </div>
  );
}

export function ServiceCard({ service, lang }: { service: Service; lang: Locale }) {
  return (
    <Link href={to(lang, `/services/${service.slug}`)} className="svc-card">
      <span className="mb-3.5">
        <ServiceIcon name={service.icon} />
      </span>
      <h4 className="h4">{service.title[lang]}</h4>
      <p className="small">{service.short[lang]}</p>
    </Link>
  );
}
