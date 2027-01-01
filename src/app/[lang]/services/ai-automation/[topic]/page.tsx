import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumb } from "@/components/crumb";
import { Pill } from "@/components/pill";
import { PageIntro } from "@/components/sections";
import { AiTopicCard, DetailRows, ExampleSteps, LeadPanel } from "@/components/service-parts";
import { aiPath, aiTopics, getAiTopic } from "@/content/ai";
import { sideTints } from "@/content/services";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return aiTopics.map(({ slug }) => ({ topic: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services/ai-automation/[topic]">): Promise<Metadata> {
  const { lang, topic: slug } = await params;
  const topic = getAiTopic(slug);
  if (!hasLocale(lang) || !topic) notFound();
  return pageMetadata(lang, `${aiPath}/${slug}`, topic.title[lang], topic.short[lang]);
}

export default async function AiTopicPage({ params }: PageProps<"/[lang]/services/ai-automation/[topic]">) {
  const { lang, topic: slug } = await params;
  const topic = getAiTopic(slug);
  if (!hasLocale(lang) || !topic) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageIntro
        title={topic.title[lang]}
        lead={topic.short[lang]}
        above={<Crumb href={to(lang, aiPath)}>{t.services.allAi}</Crumb>}
      >
        <Pill href={to(lang, "/contact")} kind="blue">
          {t.book}
        </Pill>
      </PageIntro>

      <LeadPanel icon={topic.icon} tint={sideTints.ai}>
        {topic.lead[lang]}
      </LeadPanel>

      <section className="section-flush">
        <div className="wrap stack">
          <h2 className="h2">{t.services.includes}</h2>
          <DetailRows items={topic.points} lang={lang} />
        </div>
      </section>

      <ExampleSteps example={topic.example} lang={lang} />

      <section className="section bg-mist">
        <div className="wrap stack">
          <h2 className="h2">{t.services.otherAi}</h2>
          <div className="grid gap-4 min-[860px]:grid-cols-2">
            {aiTopics
              .filter((other) => other.slug !== slug)
              .map((other) => (
                <AiTopicCard key={other.slug} topic={other} lang={lang} />
              ))}
          </div>
        </div>
      </section>
      <div className="h-(--section)" />
    </>
  );
}
