import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Kind = "line" | "blue" | "white";

const kinds: Record<Kind, string> = { line: "", blue: "pill-blue", white: "pill-white" };

export function Disc({ line = false }: { line?: boolean }) {
  return (
    <span className={line ? "disc disc-line" : "disc"} aria-hidden="true">
      <ArrowRight size={16} strokeWidth={2} />
    </span>
  );
}

/** Pill link with its arrow. Links to other sites open in a new tab. */
export function Pill({
  href,
  kind = "line",
  className = "",
  children,
}: {
  href: string;
  kind?: Kind;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = `pill nudge ${kinds[kind]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <Disc />
    </>
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  const web = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(web && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  );
}
