"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content/ui";
import { EmbedGate } from "./embed-gate";

/** Poster from the site itself; YouTube loads only after a click and with consent. */
export function Video({
  id,
  title,
  poster,
  play,
  note,
  consent,
}: {
  id: string;
  title: string;
  poster: string;
  play: string;
  note: string;
  consent: Pick<Dictionary["consent"], "embedLoad">;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-[320px] overflow-hidden rounded-[20px] sm:aspect-[16/10]">
      {open ? (
        <EmbedGate t={consent} note={note} link={{ href: `https://www.youtube.com/watch?v=${id}`, label: "YouTube" }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            className="absolute inset-0 size-full"
          />
        </EmbedGate>
      ) : (
        <button type="button" className="absolute inset-0 size-full" onClick={() => setOpen(true)}>
          <Image src={poster} alt="" fill sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover object-top" />
          <span className="absolute bottom-3.5 left-3.5 flex items-center gap-4 rounded-2xl bg-white py-3 pr-3 pl-5 font-semibold">
            {play}
            <span className="disc bg-blue!">
              <Play size={15} fill="currentColor" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
