import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumb } from "@/components/crumb";
import { Pill } from "@/components/pill";
import { JoinedCards, PageIntro } from "@/components/sections";
import { ServiceCard } from "@/components/service-cards";
import { ServiceIcon } from "@/components/service-icon";
import { WorkGrid } from "@/components/work-card";
import { pickProjects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const service = getService(slug);
  if (!hasLocale(lang) || !service) notFound();
  return pageMetadata(lang, `/services/${slug}`, service.title[lang], service.short[lang]);
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const service = getService(slug);
  if (!hasLocale(lang) || !service) notFound();
  const t = getDictionary(lang);
  const projects = pickProjects(service.projects);
  const others = services.filter((s) => s.side === service.side && s.slug !== slug);

  return (
    <>
      <PageIntro
        title={service.title[lang]}
        lead={service.short[lang]}
        above={<Crumb href={to(lang, "/services")}>{t.allServices}</Crumb>}
      >
        <Pill href={to(lang, "/contact")} kind="blue">
          {t.book}
        </Pill>
      </PageIntro>

      <section className="section-flush">
        <div className="wrap stack">
          <div
            className="flex flex-col justify-between gap-16 rounded-[28px] p-[clamp(24px,4vw,56px)] min-[860px]:min-h-[380px]"
            style={{ background: service.side === "drip" ? "#f6d5cf" : "#c9dbf6" }}
          >
            <ServiceIcon name={service.icon} size={56} />
            <p className="h3 max-w-[900px] leading-[1.3]!">{service.lead[lang]}</p>
          </div>
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap stack">
          <h2 className="h2">{t.services.includes}</h2>
          <JoinedCards items={service.includes.map((i) => ({ title: i.title[lang], text: i.text[lang] }))} />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section-flush">
          <div className="wrap stack">
            <h2 className="h2">{t.services.seen}</h2>
            <WorkGrid projects={projects} lang={lang} />
          </div>
        </section>
      )}

      <section className="section bg-mist">
        <div className="wrap stack">
          <h2 className="h2">{t.services.others}</h2>
          <div className="grid gap-4 min-[860px]:grid-cols-3">
            {others.map((other) => (
              <ServiceCard key={other.slug} service={other} lang={lang} />
            ))}
          </div>
        </div>
      </section>
      <div className="h-(--section)" />
    </>
  );
}
