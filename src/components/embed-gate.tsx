"use client";

import { useState } from "react";
import { useConsent } from "@/lib/consent";
import type { Dictionary } from "@/content/ui";
import { Pill } from "./pill";

/** Shows a third-party embed only after consent, given here or in the cookie choices. */
export function EmbedGate({
  t,
  note,
  link,
  children,
}: {
  t: Pick<Dictionary["consent"], "embedLoad">;
  note: string;
  link: { href: string; label: string };
  children: React.ReactNode;
}) {
  const consent = useConsent();
  const [allowed, setAllowed] = useState(false);

  if (allowed || consent?.embeds) return children;

  return (
    <div className="flex h-full min-h-[320px] flex-col items-start justify-center gap-5 rounded-[20px] bg-mist p-7 sm:p-10">
      <p className="max-w-md">{note}</p>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" className="pill-plain min-h-12! border-blue! bg-blue text-white" onClick={() => setAllowed(true)}>
          {t.embedLoad}
        </button>
        <Pill href={link.href}>{link.label}</Pill>
      </div>
    </div>
  );
}
