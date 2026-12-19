import { NotFoundView } from "@/components/not-found-view";

// Shown when a page inside a language, such as an unknown project, calls notFound(). The layout supplies the background.
export default function NotFound() {
  return <NotFoundView />;
}
