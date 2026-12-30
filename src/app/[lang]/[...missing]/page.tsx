import { notFound } from "next/navigation";

/** Any unknown address inside a language shows the site's own 404 page. */
export default function Missing() {
  notFound();
}
