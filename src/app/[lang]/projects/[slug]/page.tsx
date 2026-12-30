import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumb } from "@/components/crumb";
import { Disc, Pill } from "@/components/pill";
import { JoinedCards, PageIntro } from "@/components/sections";
import { Video } from "@/components/video";
import { getProject, projects, type Project, type Shot } from "@/content/projects";
import { getDictionary } from "@/content/ui";
import { hasLocale, to, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  return pageMetadata(lang, `/projects/${slug}`, project.name, project.pitch[lang]);
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();

  const t = getDictionary(lang);
  const p = t.projects;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    { label: p.sector, value: project.sector[lang] },
    { label: p.role, value: project.role.map((r) => r[lang]).join(", ") },
    { label: p.year, value: project.year },
    { label: p.status, value: project.status?.[lang] ?? (project.live ? p.online : p.done) },
  ];

  return (
    <>
      <PageIntro
        title={project.name}
        lead={project.pitch[lang]}
        above={<Crumb href={to(lang, "/projects")}>{t.allProjects}</Crumb>}
      >
        {project.live && (
          <Pill href={project.live} kind="blue">
            {t.visitSite}
          </Pill>
        )}
        {project.kind === "product" && !project.live && (
          <p className="rounded-full bg-mist px-5 py-2.5 text-base font-semibold">{p.notOnline}</p>
        )}
      </PageIntro>

      <section className="px-[clamp(12px,1.6vw,20px)]">
        <Cover project={project} lang={lang} />
      </section>

      <section className="gutter py-[clamp(32px,4vw,48px)]">
        <dl className="wrap grid gap-x-8 gap-y-5 min-[700px]:grid-cols-2 min-[1080px]:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-line pt-3.5">
              <dt className="text-[15px] text-sub">{fact.label}</dt>
              <dd className="font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section pt-[clamp(40px,5vw,72px)]!">
        <div className="wrap flex flex-col gap-[clamp(48px,6vw,80px)]">
          <Story title={p.context} text={project.context[lang]} />
          <Story title={p.approach} text={project.approach[lang]} />
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap flex flex-col gap-5">
          <Shots shots={project.shots} lang={lang} />
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap stack">
          <h2 className="h2">{p.features}</h2>
          <JoinedCards items={project.features.map((f) => ({ title: f.title[lang], text: f.text[lang] }))} />
        </div>
      </section>

      <section className="section-flush">
        <div className="wrap split split-faq">
          <h2 className="h2">{p.identity}</h2>
          <dl className="rows">
            <div className="grid gap-4 py-6 min-[700px]:grid-cols-[160px_1fr]">
              <dt className="font-semibold">{p.colors}</dt>
              <dd className="grid grid-cols-3 gap-2.5 min-[480px]:grid-cols-5">
                {project.colors.map((color) => (
                  <span key={color}>
                    <span className="block h-[72px] rounded-[14px] border border-line" style={{ background: color }} />
                    <span className="mt-1.5 block text-sm text-sub uppercase">{color}</span>
                  </span>
                ))}
              </dd>
            </div>
            {project.fonts.length > 0 && <Row label={p.fonts} value={project.fonts.join(", ")} />}
            {project.stack.length > 0 && <Row label={p.stack} value={project.stack.join(", ")} />}
          </dl>
        </div>
      </section>

      {project.youtube && (
        <section className="section-flush">
          <div className="wrap stack">
            <h2 className="h2">{p.video}</h2>
            <Video
              id={project.youtube}
              title={project.name}
              poster={project.shots[project.shots.length - 1].src}
              play={p.play}
              note={t.consent.embedText("YouTube")}
              consent={{ embedLoad: t.consent.embedLoad }}
            />
          </div>
        </section>
      )}

      <section className="section-flush">
        <Link
          href={to(lang, `/projects/${next.slug}`)}
          className="wrap nudge flex items-center justify-between gap-6 rounded-[28px] p-[clamp(24px,4vw,56px)]"
          style={{ background: next.tint }}
        >
          <span>
            <span className="block font-semibold">{p.next}</span>
            <span className="h1 mt-2 block">{next.name}</span>
          </span>
          <Disc line />
        </Link>
      </section>
    </>
  );
}

/** First image: the mockup on its pastel ground, or the product's own screens. */
function Cover({ project, lang }: { project: Project; lang: Locale }) {
  const { mockup, hero, phone, tint, name } = project;
  return (
    <div
      className="relative h-[clamp(300px,54vw,720px)] overflow-hidden rounded-[24px]"
      style={{ background: tint }}
    >
      {mockup && (
        <div className="absolute inset-[clamp(20px,5vw,64px)]">
          <Image src={mockup} alt={name} fill preload sizes="(min-width: 1080px) 1024px, 100vw" className="object-contain" />
        </div>
      )}
      {!mockup && hero && (
        <div className="absolute top-[12%] right-[clamp(20px,9vw,140px)] bottom-0 left-[clamp(20px,9vw,140px)]">
          <Image
            src={hero.src}
            alt={hero.alt[lang]}
            fill
            preload
            sizes="(min-width: 700px) 82vw, 95vw"
            className="rounded-t-[20px] object-cover object-left-top"
          />
          {phone && (
            <div className="phone absolute -right-[clamp(8px,3vw,48px)] -bottom-px h-[84%] w-[clamp(110px,20vw,260px)] rounded-b-none! border-b-0!">
              <Image src={phone.src} alt={phone.alt[lang]} fill sizes="260px" className="object-cover object-top" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Story({ title, text }: { title: string; text: string }) {
  return (
    <div className="split split-faq">
      <h2 className="h3">{title}</h2>
      <p className="text-[clamp(20px,2vw,25px)] leading-[1.45] tracking-[-0.01em]">{text}</p>
    </div>
  );
}

function Shots({ shots, lang }: { shots: Shot[]; lang: Locale }) {
  return shots.map((shot) => (
    <Image
      key={shot.src}
      src={shot.src}
      alt={shot.alt[lang]}
      width={1280}
      height={800}
      sizes="(min-width: 1200px) 1200px, 100vw"
      className="w-full rounded-[clamp(12px,2vw,20px)] border border-line"
    />
  ));
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-x-4 py-5 min-[700px]:grid-cols-[160px_1fr]">
      <dt className="font-semibold">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
