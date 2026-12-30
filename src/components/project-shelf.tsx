"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Disc } from "./pill";

export interface ShelfItem {
  href: string;
  name: string;
  sector: string;
  src: string;
  position: string;
}

/** Row of projects: on large screens the one under the pointer opens, elsewhere it scrolls. */
export function ProjectShelf({ items, label }: { items: ShelfItem[]; label: string }) {
  const [active, setActive] = useState(0);

  return (
    <section className="shelf" aria-label={label}>
      {items.map((item, i) => (
        <Link
          key={item.href}
          href={item.href}
          className="shelf-item nudge"
          data-active={i === active}
          aria-label={`${item.name}, ${item.sector}`}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <Image
            src={item.src}
            alt=""
            fill
            sizes="(min-width: 1080px) 65vw, 82vw"
            loading={i < 2 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : undefined}
            className="object-cover"
            style={{ objectPosition: item.position }}
          />
          <span className="shelf-label">
            <span className="flex flex-col">
              <span className="font-semibold">{item.name}</span>
              <span className="text-[15px] text-sub">{item.sector}</span>
            </span>
            <Disc line />
          </span>
        </Link>
      ))}
    </section>
  );
}
