import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Booking } from "@/components/booking";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/sections";
import { services } from "@/content/services";
import { getDictionary } from "@/content/ui";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, text } = getDictionary(lang).meta.contact;
  return pageMetadata(lang, "/contact", title, text);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.contact;

  return (
    <>
      <PageIntro title={c.title} lead={c.lead} />

      <section className="section-flush">
        <div className="wrap flex flex-col gap-8">
          <h2 className="h2">{c.bookTitle}</h2>
          <Booking
            t={c}
            consent={{ embedLoad: t.consent.embedLoad }}
            notes={{ calendly: t.consent.embedText("Calendly"), cal: t.consent.embedText("Cal.com") }}
          />
        </div>
      </section>

      <section id="message" className="section-flush scroll-mt-10">
        <div className="wrap split split-faq">
          <div className="flex flex-col items-start gap-8">
            <h2 className="h2">{c.formTitle}</h2>
            <div>
              <h3 className="text-[15px] text-sub">{c.direct}</h3>
              <a href={`mailto:${site.email}`} className="link block py-1 text-lg font-semibold break-all">
                {site.email}
              </a>
            </div>
            <div>
              <h3 className="text-[15px] text-sub">{c.follow}</h3>
              <ul>
                {site.social.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link block py-1 text-lg font-semibold"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ContactForm t={c} needs={services.map((s) => s.title[lang])} />
        </div>
      </section>
    </>
  );
}
