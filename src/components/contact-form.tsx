"use client";

import type { Dictionary } from "@/content/ui";
import { site } from "@/lib/site";
import { Disc } from "./pill";

/** Writes the email in the visitor's own mail app; nothing is sent to a server. */
export function ContactForm({ t, needs }: { t: Dictionary["contact"]; needs: string[] }) {
  function compose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const body = [
      field("message"),
      "",
      `${t.need}: ${field("need")}`,
      `${t.name}: ${field("name")}`,
      `${t.email}: ${field("email")}`,
    ].join("\r\n");
    const subject = `${t.subject}: ${field("name")}`;
    window.location.assign(
      `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <form onSubmit={compose} className="grid gap-5 sm:grid-cols-2">
      <label className="field">
        {t.name}
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        {t.email}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field sm:col-span-2">
        {t.need}
        <select name="need" defaultValue={t.notSure}>
          <option>{t.notSure}</option>
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </label>
      <label className="field sm:col-span-2">
        {t.message}
        <textarea name="message" placeholder={t.placeholder} required />
      </label>
      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        <button type="submit" className="pill pill-blue nudge">
          <span>{t.send}</span>
          <Disc />
        </button>
        <p className="small">{t.formText}</p>
      </div>
    </form>
  );
}
