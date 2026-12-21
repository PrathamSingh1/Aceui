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
    <section className="@container">
      <h1 className="sr-only">{group.name}</h1>
      <div className="grid auto-rows-fr grid-cols-1 gap-3 @min-[35rem]:grid-cols-2 @min-[53rem]:grid-cols-3 @min-[71rem]:grid-cols-4">
        {group.items.map((item) => (
          <GalleryCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
