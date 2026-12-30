"use client";

import { useState } from "react";
import { projects, type Project } from "@/content/projects";
import type { Dictionary } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { WorkGrid } from "./work-card";

type Filter = "all" | Project["kind"];

export function ProjectList({ lang, t }: { lang: Locale; t: Dictionary["projects"] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.filter}>
        {(["all", "product", "website"] as const).map((key) => (
          <button
            key={key}
            type="button"
            className="pill-plain"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {t[key]}
          </button>
        ))}
      </div>
      <WorkGrid projects={shown} lang={lang} />
    </div>
  );
}
