import { BlockCard } from "@/components/blocks/block-card";
import { collections } from "@/lib/blocks";

export default function Blocks() {
  return (
    <section className="@container py-5">
      <header className="mb-10 grid gap-4 @min-[48rem]:grid-cols-2">
        <h1 className="text-3xl font-bold tracking-tight">Blocks</h1>
        <p className="leading-7 text-muted-foreground">
          Choose a category to browse its blocks and try a live preview.
        </p>
      </header>
      <div className="grid gap-4 @min-[35rem]:grid-cols-2 @min-[53rem]:grid-cols-3">
        {collections.map(
          ({ slug, title, items }) =>
            items.length > 0 && (
              <BlockCard
                key={slug}
                href={"/blocks/" + slug}
                item={items[0]}
                title={title}
                collection={items}
              />
            ),
        )}
      </div>
    </section>
  );
}
