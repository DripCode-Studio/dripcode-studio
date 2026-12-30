import Image from "next/image";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/content/ui";
import { to, type Locale } from "@/lib/i18n";
import { Pill } from "./pill";

/** Large block for the studio's own products. */
export function ProductCard({
  project,
  lang,
  t,
  title,
  list,
  visit,
}: {
  project: Project;
  lang: Locale;
  t: Pick<Dictionary, "viewProject">;
  title: string;
  list: string[];
  visit?: string;
}) {
  return (
    <article className="product" style={{ background: project.tint }}>
      <div className="flex flex-1 flex-col gap-4 p-[clamp(24px,3vw,40px)]">
        <div className="flex min-h-13 items-center justify-between gap-4">
          <ProductName project={project} />
          <span className="text-[15px] font-semibold whitespace-nowrap">{project.status?.[lang]}</span>
        </div>
        <h3 className="h3 mt-3">{title}</h3>
        <p>{project.pitch[lang]}</p>
        <ul className="mt-1 list-disc pl-5 text-base leading-[1.75]">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-4">
          {project.live && visit && (
            <Pill href={project.live} kind="white">
              {visit}
            </Pill>
          )}
          <Pill href={to(lang, `/projects/${project.slug}`)}>{t.viewProject}</Pill>
        </div>
      </div>
      {project.hero && project.phone && (
        <div className="product-shot">
          <Image
            src={project.hero.src}
            alt={project.hero.alt[lang]}
            fill
            sizes="(min-width: 860px) 560px, 95vw"
            className="rounded-tl-2xl object-cover object-left-top"
          />
          <div className="phone absolute right-[clamp(16px,3vw,36px)] -bottom-px h-[82%] w-[clamp(120px,13vw,172px)] rounded-b-none! border-b-0!">
            <Image src={project.phone.src} alt="" fill sizes="172px" className="object-cover object-top" />
          </div>
        </div>
      )}
    </article>
  );
}

export function ProductName({ project }: { project: Project }) {
  if (project.logo) {
    return (
      <Image
        src={project.logo}
        alt={project.name}
        width={155}
        height={46}
        className="h-[clamp(36px,3.6vw,46px)] w-auto flex-none"
      />
    );
  }
  return <span className="text-[32px] leading-none font-bold tracking-[-0.04em]">{project.name}</span>;
}
