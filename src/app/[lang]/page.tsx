import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pill } from "@/components/pill";
import { ProductCard } from "@/components/product-card";
import { ProjectShelf } from "@/components/project-shelf";
import { Containers, Faq, Process, Stats } from "@/components/sections";
import { ServiceBoard } from "@/components/service-cards";
import { WorkGrid } from "@/components/work-card";
import { pickProjects } from "@/content/projects";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.home;
  return { ...pageMetadata(lang, "", title, text), title: { absolute: title } };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const shelf = pickProjects(["kamap", "aurelia-estates", "morrow-coffee-co", "wanderly-travel", "atlas-build-group"]);
  const [kamap, timora] = pickProjects(["kamap", "timora"]);
  const work = pickProjects([
    "atlas-build-group",
    "morrow-coffee-co",
    "aurelia-estates",
    "wanderly-travel",
    "iron-forge-gym",
    "ember-and-oak",
  ]);

  return (
    <>
      <section className="gutter pt-[clamp(40px,5vw,72px)] pb-[clamp(32px,4vw,56px)]">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-14 gap-y-7">
          <h1 className="h1 flex-[1_1_560px]">
            {t.hero.a}
            <br />
            {t.hero.b}
          </h1>
          <div className="flex flex-[0_1_340px] flex-col items-start gap-[22px]">
            <p>{t.hero.lead}</p>
            <Pill href={to(lang, "/contact")} kind="blue">
              {t.book}
            </Pill>
          </div>
        </div>
      </section>

      <ProjectShelf
        label={t.nav.projects}
        items={shelf.flatMap((p) =>
          p.photo
            ? [{ href: to(lang, `/projects/${p.slug}`), name: p.name, sector: p.sector[lang], src: p.photo.src, position: p.photo.position }]
            : [],
        )}
      />

      <section className="section mt-(--section) bg-mist">
        <div className="wrap stack">
          <h2 className="h2 max-w-[620px]">{t.homeServices}</h2>
          <ServiceBoard lang={lang} t={t} />
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <h2 className="h2 max-w-[800px]">{t.homeProducts}</h2>
          <div className="split split-tight">
            <ProductCard project={kamap} lang={lang} t={t} title={t.kamap.title} list={t.kamap.list} visit={t.kamap.cta} />
            <ProductCard project={timora} lang={lang} t={t} title={t.timora.title} list={t.timora.list} />
          </div>
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap stack">
          <div className="row-head">
            <h2 className="h2 max-w-[560px]">{t.homeWork}</h2>
            <Pill href={to(lang, "/projects")}>{t.allProjects}</Pill>
          </div>
          <WorkGrid projects={work} lang={lang} />
        </div>
      </section>

      <Process t={t.process} />

      <section className="gutter pb-[clamp(40px,5vw,64px)]">
        <div className="wrap split items-end">
          <div className="flex flex-col gap-[18px]">
            <h2 className="h2">{t.about.title}</h2>
            <p className="max-w-[480px] text-sub">{t.about.text}</p>
          </div>
          <Stats items={t.about.stats} />
        </div>
      </section>

      <Containers lang={lang} t={t.containers} cta={t.learnMore} />
      <Faq t={t.faq} />
    </>
  );
}
