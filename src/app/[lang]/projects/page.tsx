import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectList } from "@/components/project-list";
import { PageIntro } from "@/components/sections";
import { getDictionary } from "@/content/ui";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.projects;
  return pageMetadata(lang, "/projects", title, text);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageIntro title={t.projects.title} lead={t.projects.lead} />
      <section className="section-flush">
        <div className="wrap">
          <ProjectList lang={lang} t={t.projects} />
        </div>
      </section>
    </>
  );
}
