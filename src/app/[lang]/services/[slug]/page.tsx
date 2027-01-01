import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumb } from "@/components/crumb";
import { Pill } from "@/components/pill";
import { JoinedCards, PageIntro } from "@/components/sections";
import { ServiceCard } from "@/components/service-cards";
import { AiTopicCard, DetailRows, ExampleSteps, LeadPanel } from "@/components/service-parts";
import { WorkGrid } from "@/components/work-card";
import { aiTopics } from "@/content/ai";
import { pickProjects } from "@/content/projects";
import { getService, services, sideTints } from "@/content/services";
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
  const others = services.filter((s) => s.side === (service.side === "ai" ? "code" : service.side) && s.slug !== slug).slice(0, 3);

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

      <LeadPanel icon={service.icon} tint={sideTints[service.side]}>
        {service.lead[lang]}
      </LeadPanel>

      <section className="section-flush">
        <div className="wrap stack">
          <h2 className="h2">{t.services.includes}</h2>
          {service.side === "ai" ? (
            <DetailRows items={service.includes} lang={lang} />
          ) : (
            <JoinedCards items={service.includes.map((i) => ({ title: i.title[lang], text: i.text[lang] }))} />
          )}
        </div>
      </section>

      {service.side === "ai" && (
        <section className="section mb-(--section) bg-mist">
          <div className="wrap stack">
            <h2 className="h2">{t.services.capabilities}</h2>
            <div className="grid gap-4 min-[860px]:grid-cols-3">
              {aiTopics.map((topic) => (
                <AiTopicCard key={topic.slug} topic={topic} lang={lang} cta={t.learnMore} />
              ))}
            </div>
          </div>
        </section>
      )}

      {service.example && <ExampleSteps example={service.example} lang={lang} />}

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
