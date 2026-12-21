import { notFound } from "next/navigation";
import { COMPONENT_CATEGORIES } from "@/lib/components-catalog";
import { GalleryCard } from "@/components/gallery/gallery-card";
export function generateStaticParams() {
  return COMPONENT_CATEGORIES.map(({ slug }) => ({ category: slug }));
}
export default async function Gallery({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const group = COMPONENT_CATEGORIES.find((g) => g.slug === category);
  if (!group) notFound();
  return (
    <section>
      <h1 className="sr-only">{group.name}</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3">
        {group.items.map((item) => (
          <GalleryCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
