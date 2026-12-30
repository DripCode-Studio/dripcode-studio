import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pill } from "@/components/pill";
import { Faq, PageIntro, Process } from "@/components/sections";
import { ServiceBoard } from "@/components/service-cards";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.services;
  return pageMetadata(lang, "/services", title, text);
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageIntro title={t.services.title} lead={t.services.lead}>
        <Pill href={to(lang, "/contact")} kind="blue">
          {t.book}
        </Pill>
      </PageIntro>
      <section className="gutter mb-(--section) bg-mist py-[clamp(40px,5vw,64px)]">
        <div className="wrap">
          <ServiceBoard lang={lang} t={t} />
        </div>
      </section>
      <Process t={t.process} />
      <div className="-mt-(--section)">
        <Faq t={t.faq} />
      </div>
    </>
  );
}
