import Link from "next/link";
import { Check } from "lucide-react";
import { aiPath, type AiTopic } from "@/content/ai";
import type { Example, ServiceIcon as IconName } from "@/content/services";
import { to, type Locale, type Text } from "@/lib/i18n";
import { Disc } from "./pill";
import { JoinedCards } from "./sections";
import { ServiceIcon } from "./service-icon";

/** Large pastel panel that opens every service page. */
export function LeadPanel({ icon, tint, children }: { icon: IconName; tint: string; children: React.ReactNode }) {
  return (
    <section className="section-flush">
      <div className="wrap">
        <div
          className="flex flex-col justify-between gap-16 rounded-[28px] p-[clamp(24px,4vw,56px)] min-[860px]:min-h-[380px]"
          style={{ background: tint }}
        >
          <ServiceIcon name={icon} size={56} />
          <p className="h3 max-w-[900px] leading-[1.3]!">{children}</p>
        </div>
      </div>
    </section>
  );
}

/** Name on the left, explanation on the right, one hairline row each. */
export function DetailRows({ items, lang }: { items: { title: Text; text: Text }[]; lang: Locale }) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.title.en} className="split gap-y-2! py-6">
          <h3 className="joined-title">{item.title[lang]}</h3>
          <p className="text-sub">{item.text[lang]}</p>
        </li>
      ))}
    </ul>
  );
}

export function ExampleSteps({ example, lang }: { example: Example; lang: Locale }) {
  return (
    <section className="section-flush">
      <div className="wrap stack">
        <h2 className="h2 max-w-[800px]">{example.title[lang]}</h2>
        <JoinedCards items={example.steps.map((s) => ({ title: s.title[lang], text: s.text[lang] }))} />
      </div>
    </section>
  );
}

/** Card that leads to one of the AI pages. With a call to action, it also lists what the page covers. */
export function AiTopicCard({ topic, lang, cta }: { topic: AiTopic; lang: Locale; cta?: string }) {
  return (
    <Link href={to(lang, `${aiPath}/${topic.slug}`)} className="svc-card nudge">
      <span className="mb-3.5">
        <ServiceIcon name={topic.icon} />
      </span>
      <h3 className="h4">{topic.title[lang]}</h3>
      <p className="small">{topic.short[lang]}</p>
      {cta && (
        <>
          <ul className="mt-4 mb-7 flex flex-col gap-2.5 text-base leading-[1.4]">
            {topic.points.map((point) => (
              <li key={point.title.en} className="flex gap-2.5">
                <Check size={18} strokeWidth={1.8} className="mt-0.5 flex-none" aria-hidden="true" />
                {point.title[lang]}
              </li>
            ))}
          </ul>
          <span className="mt-auto flex items-center justify-between gap-4 font-semibold">
            {cta}
            <Disc />
          </span>
        </>
      )}
    </Link>
  );
}
