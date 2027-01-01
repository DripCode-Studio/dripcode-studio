import Link from "next/link";
import { services, sideTints, type Service } from "@/content/services";
import type { Dictionary } from "@/content/ui";
import { to, type Locale } from "@/lib/i18n";
import { Disc } from "./pill";
import { ServiceIcon } from "./service-icon";

/** Drip and Code, each with its four services, then AI across the full width. */
export function ServiceBoard({ lang, t }: { lang: Locale; t: Pick<Dictionary, "sides" | "aiName"> }) {
  return (
    <div className="flex flex-col gap-4">
      <Side name="Drip" role={t.sides.drip} side="drip" lang={lang} />
      <Side name="Code" role={t.sides.code} side="code" lang={lang} />
      {services
        .filter((s) => s.side === "ai")
        .map((s) => (
          <WideService key={s.slug} service={s} name={t.aiName} lang={lang} />
        ))}
    </div>
  );
}

function Side({
  name,
  role,
  side,
  lang,
}: {
  name: string;
  role: string;
  side: Service["side"];
  lang: Locale;
}) {
  return (
    <div className="svc-grid">
      <div className="svc-lead" style={{ background: sideTints[side] }}>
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

/** One service on a single horizontal block. The whole block leads to its page. */
function WideService({ service, name, lang }: { service: Service; name: string; lang: Locale }) {
  return (
    <div className="svc-wide nudge" style={{ background: sideTints[service.side] }}>
      <div className="svc-wide-head">
        <h3 className="svc-lead-name">{name}</h3>
        <div className="flex items-start justify-between gap-6">
          <div className="flex max-w-[560px] flex-col gap-3">
            <h4 className="h3">
              <Link href={to(lang, `/services/${service.slug}`)} className="svc-wide-link">
                {service.title[lang]}
              </Link>
            </h4>
            <p>{service.short[lang]}</p>
          </div>
          <Disc />
        </div>
      </div>
      <ul className="svc-wide-list">
        {service.includes.map((item) => (
          <li key={item.title.en}>
            <span className="text-lg leading-[1.3] font-semibold tracking-[-0.01em]">{item.title[lang]}</span>
            <span className="text-base leading-[1.45]">{item.text[lang]}</span>
          </li>
        ))}
      </ul>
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
