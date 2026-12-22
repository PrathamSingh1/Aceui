import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Thumbnail } from "@/components/blocks/collection";
import { collections } from "@/lib/blocks";

export default function Blocks() {
  return (
    <section className="@container py-5">
      <header className="mb-10 grid gap-4 @min-[48rem]:grid-cols-2">
        <h1 className="text-3xl font-bold tracking-tight">Blocks</h1>
        <p className="leading-7 text-neutral-600 dark:text-neutral-400">
          Choose a category to browse its blocks and try a live preview.
        </p>
      </header>
      <div className="grid gap-4 @min-[35rem]:grid-cols-2 @min-[56rem]:grid-cols-3 @min-[80rem]:grid-cols-4">
        {collections.map(({ slug, title, items }) => (
          <article
            key={slug}
            className="relative min-w-0 rounded-2xl border border-neutral-200 bg-neutral-100 p-1 transition-colors hover:border-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
          >
            {items.length > 0 && <Thumbnail item={items[0]} />}
            <div className="flex items-center gap-2 px-2 py-3">
              <h2 className="min-w-0 flex-1 text-sm font-semibold">
                <Link
                  href={"/blocks/" + slug}
                  className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2"
                >
                  {title}
                </Link>
              </h2>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">
                {items.length} {items.length === 1 ? "block" : "blocks"}
              </span>
              <ArrowUpRight size={16} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
