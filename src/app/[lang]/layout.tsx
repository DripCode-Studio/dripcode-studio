import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { BackToTop } from "@/components/back-to-top";
import { ConsentBanner } from "@/components/consent-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/content/ui";
import { hasLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin", "latin-ext"] });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  icons: {
    icon: [
      { url: "/assets/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon_io/favicon.ico" },
    ],
    apple: [{ url: "/assets/favicon_io/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "manifest", url: "/assets/favicon_io/site.webmanifest" }],
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const { title, text, policy, accept, refuse, customize, save, necessary, audience, embeds, embedLoad } = t.consent;

  return (
    <html lang={lang} className={jakarta.variable}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3"
        >
          {t.skip}
        </a>
        <SiteHeader lang={lang} t={{ nav: t.nav, menu: t.menu, close: t.close, langLabel: t.langLabel }} />
        <main id="content">{children}</main>
        <SiteFooter lang={lang} />
        <BackToTop label={t.backToTop} />
        <ConsentBanner
          lang={lang}
          t={{ title, text, policy, accept, refuse, customize, save, necessary, audience, embeds, embedLoad }}
        />
      </body>
    </html>
  );
}
