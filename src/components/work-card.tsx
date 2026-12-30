import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { to, type Locale } from "@/lib/i18n";
import { Disc } from "./pill";

/** Column widths of the work grid, repeated two by two. */
const spans = ["min-[700px]:col-span-7", "min-[700px]:col-span-5", "min-[700px]:col-span-5", "min-[700px]:col-span-7"];

export function WorkGrid({ projects, lang }: { projects: Project[]; lang: Locale }) {
  return (
    <div className="work-grid">
      {projects.map((project, i) => {
        const alone = i === projects.length - 1 && i % 2 === 0;
        return (
          <WorkCard key={project.slug} project={project} lang={lang} className={alone ? "col-span-full" : spans[i % 4]} />
        );
      })}
    </div>
  );
}

function WorkCard({ project, lang, className }: { project: Project; lang: Locale; className: string }) {
  return (
    <Link href={to(lang, `/projects/${project.slug}`)} className={`nudge flex flex-col gap-3.5 ${className}`}>
      <span className="work-shot" style={{ background: project.tint }}>
        <ProjectVisual project={project} />
      </span>
      <span className="flex items-center justify-between gap-4">
        <span className="flex flex-col leading-[1.4]">
          <span className="text-xl font-semibold tracking-[-0.01em]">{project.name}</span>
          <span className="text-base text-sub">{project.sector[lang]}</span>
        </span>
        <Disc line />
      </span>
    </Link>
  );
}

/** The project's mockup, or its main screen set on the pastel ground. */
function ProjectVisual({ project }: { project: Project }) {
  if (project.mockup) {
    return (
      <span className="absolute inset-6">
        <Image src={project.mockup} alt="" fill sizes="(min-width: 700px) 640px, 90vw" className="object-contain" />
      </span>
    );
  }
  if (!project.hero) return null;
  return (
    <span className="absolute top-[14%] right-0 bottom-0 left-[8%] overflow-hidden rounded-tl-[16px]">
      <Image src={project.hero.src} alt="" fill sizes="(min-width: 700px) 640px, 90vw" className="object-cover object-left-top" />
    </span>
  );
}
