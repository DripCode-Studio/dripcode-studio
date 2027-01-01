"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Appears once the footer comes into view, and never on a page that has barely scrolled. */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const footer = document.querySelector("body > footer");
      setVisible(window.scrollY > 200 && !!footer && footer.getBoundingClientRect().top < window.innerHeight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function goUp() {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
    // The button is about to hide, so keyboard users continue from the header.
    document.querySelector<HTMLElement>("body > header a")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={goUp}
      className={`group fixed right-3 bottom-3 z-40 flex size-12 items-center justify-center rounded-full bg-ink text-white transition-[opacity,visibility] duration-200 sm:right-5 sm:bottom-5 ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <ArrowUp aria-hidden size={20} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
