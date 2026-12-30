import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLegalPage, legalPages, legalUpdated } from "@/content/legal";
import { hasLocale, to } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return legalPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = getLegalPage(slug);
  if (!hasLocale(lang) || !page) notFound();
  return pageMetadata(lang, `/legal/${slug}`, page.title[lang], page.description[lang]);
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal/[slug]">) {
  const { lang, slug } = await params;
  const page = getLegalPage(slug);
  if (!hasLocale(lang) || !page) notFound();

  const date = new Date(`${legalUpdated}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-CA" : "en-CA", {
    dateStyle: "long",
  });

  return (
    <section className="gutter pt-[clamp(40px,5vw,72px)] pb-(--section)">
      <div className="wrap stack">
        <div className="flex max-w-[760px] flex-col gap-5">
          <h1 className="h1">{page.title[lang]}</h1>
          <p>{page.description[lang]}</p>
          <p className="text-[15px] text-sub">
            {lang === "fr" ? "Dernière mise à jour :" : "Last updated:"} {date}
          </p>
        </div>
        <div className="grid gap-x-16 gap-y-10 border-t border-line pt-10 min-[860px]:grid-cols-[240px_minmax(0,720px)]">
          <nav aria-label={lang === "fr" ? "Pages légales" : "Legal pages"}>
            <ul className="flex flex-wrap gap-x-6 min-[860px]:sticky min-[860px]:top-8 min-[860px]:flex-col">
              {legalPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={to(lang, `/legal/${p.slug}`)}
                    aria-current={p.slug === slug ? "page" : undefined}
                    className="link inline-block py-2 text-base text-sub aria-[current]:font-semibold aria-[current]:text-ink"
                  >
                    {p.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="prose">
            {page.sections.map((section) => (
              <section key={section.title.fr}>
                <h2>{section.title[lang]}</h2>
                {section.body.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul key={i}>
                      {block.map((item) => (
                        <li key={item.fr}>
                          <Linked text={item[lang]} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>
                      <Linked text={block[lang]} />
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Text where [label](url) becomes a link. */
function Linked({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <a key={i} href={link[2]}>
        {link[1]}
      </a>
    ) : (
      part
    );
  });
}
