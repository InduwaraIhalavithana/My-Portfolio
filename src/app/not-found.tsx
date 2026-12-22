import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = { title: "404" };

// Shown for any address that matches no page, and when a page such as an unknown project calls notFound().
export default function NotFound() {
  return <NotFoundView />;
}
