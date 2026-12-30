"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Dictionary } from "@/content/ui";
import { site } from "@/lib/site";
import { EmbedGate } from "./embed-gate";

const Cal = dynamic(() => import("@calcom/embed-react"), { ssr: false });

/** Two kinds of meetings, each in its own calendar: Calendly or Cal.com. */
export function Booking({
  t,
  consent,
  notes,
}: {
  t: Dictionary["contact"];
  consent: Pick<Dictionary["consent"], "embedLoad">;
  notes: { calendly: string; cal: string };
}) {
  const [kind, setKind] = useState<"call" | "consult">("call");

  return (
    <div className="grid gap-4 min-[860px]:grid-cols-[1fr_1.9fr]">
      <div className="flex flex-col gap-4" role="group" aria-label={t.choose}>
        {(["call", "consult"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={kind === key}
            onClick={() => setKind(key)}
            className="flex min-h-[150px] flex-1 flex-col justify-between gap-6 rounded-[20px] border border-line p-6 text-left aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className="joined-title">{t[key].title}</span>
            <span className="text-base leading-normal">{t[key].text}</span>
          </button>
        ))}
      </div>

      <div className="min-h-[420px]">
        {kind === "call" ? (
          <EmbedGate key="call" t={consent} note={notes.calendly} link={{ href: site.calendly, label: t.newTab }}>
            <iframe
              src={site.calendly}
              title={t.call.title}
              className="h-[720px] w-full rounded-[20px] border border-line"
            />
          </EmbedGate>
        ) : (
          <EmbedGate key="consult" t={consent} note={notes.cal} link={{ href: site.cal, label: t.newTab }}>
            <Cal
              namespace="start-project"
              calLink={site.calLink}
              config={{ layout: "month_view", theme: "light" }}
              className="h-[720px] w-full overflow-auto rounded-[20px] border border-line"
            />
          </EmbedGate>
        )}
      </div>
    </div>
  );
}
