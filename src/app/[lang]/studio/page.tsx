import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pill } from "@/components/pill";
import { Containers, JoinedCards, PageIntro, Stats } from "@/components/sections";
import { projects } from "@/content/projects";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/studio">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.studio;
  return pageMetadata(lang, "/studio", title, text);
}

export default async function StudioPage({ params }: PageProps<"/[lang]/studio">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const s = t.studio;

  return (
    <>
      <PageIntro title={s.title} lead={s.lead} />

      <section className="section-flush">
        <div className="wrap split split-tight">
          <div className="flex flex-col justify-between gap-16 rounded-[28px] bg-[#f6d5cf] p-[clamp(24px,3.4vw,44px)]">
            <h2 className="h2">{s.nameTitle}</h2>
            <p className="text-lg">{s.nameText}</p>
          </div>
          <div className="flex flex-col justify-between gap-16 rounded-[28px] bg-[#c9dbf6] p-[clamp(24px,3.4vw,44px)]">
            <h2 className="h2">{s.founders}</h2>
            <p className="text-lg">{s.foundersText}</p>
          </div>
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap">
          <JoinedCards items={s.values} />
        </div>
      </section>

      <section id="clients" className="section-flush scroll-mt-10">
        <div className="wrap split split-faq">
          <div className="flex flex-col gap-[18px]">
            <h2 className="h2">{s.clients}</h2>
            <p className="max-w-[400px] text-sub">{s.clientsText}</p>
            <div className="mt-4">
              <Stats items={t.about.stats} />
            </div>
          </div>
          <ul className="rows self-start">
            {projects
              .filter((p) => p.kind === "website")
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    href={to(lang, `/projects/${p.slug}`)}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 py-[18px]"
                  >
                    <span className="joined-title underline-offset-5 group-hover:underline">{p.name}</span>
                    <span className="text-sub">{p.sector[lang]}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <div id="containers">
        <Containers lang={lang} t={t.containers} />
      </div>
      <section className="section">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <p className="h3 max-w-[820px] leading-[1.3]!">{s.containersMore}</p>
          <Pill href={to(lang, "/contact#message")} kind="blue">
            {s.containersCta}
          </Pill>
        </div>
      </section>
    </>
  );
}
