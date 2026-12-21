import { COMPONENT_CATEGORIES } from "@/lib/components-catalog";
import { redirect } from "next/navigation";
export default function Components() {
  const first =
    COMPONENT_CATEGORIES.find((group) => group.slug === "buttons") ??
    COMPONENT_CATEGORIES[0];
  if (!first) return <p>No public components yet.</p>;
  redirect("/components/category/" + first.slug);
}
