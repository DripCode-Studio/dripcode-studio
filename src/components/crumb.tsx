import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Link back to the parent page. */
export function Crumb({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link flex min-h-11 items-center gap-2 self-start text-base font-semibold">
      <ArrowLeft size={18} aria-hidden="true" />
      {children}
    </Link>
  );
}
