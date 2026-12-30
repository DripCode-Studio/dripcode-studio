import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Disc, Pill } from "@/components/pill";
import { PageIntro } from "@/components/sections";
import { labs } from "@/content/labs";
import { getDictionary } from "@/content/ui";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/labs">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.labs;
  return pageMetadata(lang, "/labs", title, text);
}

export default async function LabsPage({ params }: PageProps<"/[lang]/labs">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const active = labs.filter((lab) => lab.status === "active");
  const others = labs.filter((lab) => lab.status !== "active");

  return (
    <>
      <PageIntro title={t.labs.title} lead={t.labs.lead} />

      <section className="section bg-mist">
        <div className="wrap stack">
          <h2 className="h2">{t.labs.active}</h2>
          <div className="grid gap-4 min-[1080px]:grid-cols-3">
            {active.map((lab) => (
              <a
                key={lab.name}
                href={lab.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nudge flex flex-col overflow-hidden rounded-[20px] bg-white min-[700px]:max-[1079px]:flex-row"
              >
                {lab.image && (
                  <Image
                    src={lab.image}
                    alt=""
                    width={1280}
                    height={800}
                    sizes="(min-width: 1080px) 390px, 100vw"
                    className="aspect-[16/10] object-cover object-top min-[700px]:max-[1079px]:w-1/2"
                  />
                )}
                <span className="flex flex-1 flex-col gap-2 p-7">
                  <span className="text-[15px] text-sub">{lab.tag[lang]}</span>
                  <span className="joined-title">{lab.name}</span>
                  <span className="small">{lab.text[lang]}</span>
                  <span className="mt-auto flex items-center justify-between pt-5 font-semibold">
                    {t.labs.open}
                    <Disc line />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <h2 className="h2">{t.labs.others}</h2>
          <ul className="rows">
            {others.map((lab) => {
              const href = lab.project ? to(lang, `/projects/${lab.project}`) : lab.href;
              return (
                <li
                  key={lab.name}
                  className="grid items-center gap-x-6 gap-y-2 py-6 min-[860px]:grid-cols-[1.1fr_2fr_140px_200px]"
                >
                  <h3 className="joined-title">{lab.name}</h3>
                  <p className="small">{lab.text[lang]}</p>
                  <p className="text-base font-semibold">{t.labs.status[lab.status]}</p>
                  <div className="min-h-12 max-[859px]:empty:hidden min-[860px]:justify-self-end">
                    {href && <Pill href={href}>{lab.project ? t.viewProject : t.labs.open}</Pill>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
