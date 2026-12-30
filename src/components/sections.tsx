import Image from "next/image";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/content/ui";
import { to, type Locale } from "@/lib/i18n";
import { Pill } from "./pill";

/** Top of every inner page: large title on the left, introduction on the right. */
export function PageIntro({
  title,
  lead,
  above,
  children,
}: {
  title: string;
  lead: string;
  above?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="gutter pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,5vw,72px)]">
      <div className="wrap flex flex-col gap-6">
        {above}
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-7">
          <h1 className="h1 flex-[1_1_560px]">{title}</h1>
          <div className="flex flex-[0_1_380px] flex-col items-start gap-5">
            <p>{lead}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function JoinedCards({ items, two = false }: { items: { title: string; text: string }[]; two?: boolean }) {
  return (
    <ul className={two ? "joined joined-2" : "joined"}>
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="joined-title">{item.title}</h3>
          <p className="small">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section className="section-flush">
      <div className="wrap flex flex-col gap-[clamp(28px,3vw,44px)]">
        <h2 className="h2">{t.title}</h2>
        <JoinedCards items={t.steps} />
      </div>
    </section>
  );
}

export function Stats({ items }: { items: Dictionary["about"]["stats"] }) {
  return (
    <dl>
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-5 border-t border-line py-3.5">
          <dt>{item.label}</dt>
          <dd className="text-[32px] leading-[1.2] font-medium tracking-[-0.03em]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Containers({
  lang,
  t,
  cta,
}: {
  lang: Locale;
  t: Dictionary["containers"];
  cta?: string;
}) {
  return (
    <section className="relative">
      <Image
        src="/projects/containers.webp"
        alt=""
        width={2000}
        height={1333}
        sizes="100vw"
        className="round-top h-[clamp(360px,54vw,720px)] w-full object-cover object-[50%_60%]"
      />
      <div className="photo-card">
        <span className="text-[15px] font-semibold text-sub">{t.soon}</span>
        <h2 className="h3">{t.title}</h2>
        <p className="mb-2 text-base">{t.text}</p>
        {cta && <Pill href={to(lang, "/studio#containers")}>{cta}</Pill>}
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section className="section">
      <div className="wrap split split-faq">
        <h2 className="h2">{t.title}</h2>
        <div className="faq rows">
          {t.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>
                {item.q}
                <Plus size={24} strokeWidth={1.6} aria-hidden="true" />
              </summary>
              <p className="pr-12 pb-6 text-sub">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
