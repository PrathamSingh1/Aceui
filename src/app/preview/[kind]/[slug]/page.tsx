import { SectionPreview, isSection } from "@/components/blocks/section-preview";
import { Hero } from "@/components/blocks/hero";
import { getCollection } from "@/lib/blocks";
import { notFound } from "next/navigation";
import { productFor } from "@/lib/products";
import { Orbit, ReleaseBoard } from "@/components/store/orbit";
const previews: Record<string, React.ComponentType> = {
  orbit: Orbit,
  "release-board": ReleaseBoard,
};
export default async function Preview({
  params,
}: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { kind, slug } = await params;
  if (kind === "blocks" && isSection(slug))
    return (
      <main className="fixed inset-0 z-[70] overflow-auto">
        <SectionPreview slug={slug} />
      </main>
    );
  if (
    kind === "blocks" &&
    getCollection("hero-sections")?.items.some((item) => item.slug === slug)
  )
    return (
      <main className="fixed inset-0 z-[70] overflow-auto bg-white">
        <Hero slug={slug} />
      </main>
    );
  const View = previews[slug];
  if (!productFor(kind, slug) || !View) notFound();
  return (
    <main className="fixed inset-0 z-[70] overflow-auto bg-zinc-50 text-zinc-950">
      {kind === "templates" ? (
        <View />
      ) : (
        <div className="p-4 sm:p-10">
          <View />
        </div>
      )}
    </main>
  );
}
