"use client";

import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/ui";
import { OPEN_CONSENT, saveConsent, useConsent, type Consent } from "@/lib/consent";
import { to, type Locale } from "@/lib/i18n";

export function ConsentBanner({ lang, t }: { lang: Locale; t: Omit<Dictionary["consent"], "embedText"> }) {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const [custom, setCustom] = useState(false);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const open = () => {
      setCustom(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_CONSENT, open);
    return () => window.removeEventListener(OPEN_CONSENT, open);
  }, []);

  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  function choose(choice: Consent) {
    // A script that already runs only stops with a new page.
    const withdrawn = consent?.audience && !choice.audience;
    saveConsent(choice);
    setReopened(false);
    setCustom(false);
    if (withdrawn) window.location.reload();
  }

  const visible = consent === null || (consent !== undefined && reopened);

  return (
    <>
      {consent?.audience && <Analytics />}
      {visible && (
        <section
          ref={panel}
          tabIndex={-1}
          aria-label={t.title}
          className="fixed inset-x-3 bottom-3 z-50 max-h-[calc(100dvh-24px)] overflow-auto rounded-[20px] border border-ink bg-white p-6 sm:right-auto sm:left-5 sm:bottom-5 sm:w-[430px]"
        >
          <h2 className="h4">{t.title}</h2>
          <p className="small mt-2">
            {t.text}{" "}
            <Link href={to(lang, "/legal/cookies")} className="text-ink underline underline-offset-3">
              {t.policy}
            </Link>
          </p>

          {custom ? (
            <form
              className="mt-4"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                choose({ audience: data.has("audience"), embeds: data.has("embeds") });
              }}
            >
              <div className="rows">
                <Option {...t.necessary} name="necessary" checked disabled />
                <Option {...t.audience} name="audience" checked={consent?.audience ?? false} />
                <Option {...t.embeds} name="embeds" checked={consent?.embeds ?? false} />
              </div>
              <button type="submit" className="pill-plain mt-4 w-full">
                {t.save}
              </button>
            </form>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" className="pill-plain" onClick={() => choose({ audience: false, embeds: false })}>
                {t.refuse}
              </button>
              <button type="button" className="pill-plain" onClick={() => choose({ audience: true, embeds: true })}>
                {t.accept}
              </button>
              <button type="button" className="link col-span-2 min-h-11 text-base font-medium" onClick={() => setCustom(true)}>
                {t.customize}
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}

function Option({
  title,
  text,
  name,
  checked,
  disabled,
}: {
  title: string;
  text: string;
  name: string;
  checked: boolean;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-start justify-between gap-4 py-3.5">
      <span>
        <span className="block text-base font-semibold">{title}</span>
        <span className="block text-[15px] leading-snug text-sub">{text}</span>
      </span>
      <input
        type="checkbox"
        name={name}
        defaultChecked={checked}
        disabled={disabled}
        className="mt-1 size-5 flex-none accent-ink"
      />
    </label>
  );
}

export function ManageCookies({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="link min-h-11 text-ink"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT))}
    >
      {children}
    </button>
  );
}
