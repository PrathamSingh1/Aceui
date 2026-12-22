import { notFound } from "next/navigation";
import { collections, getCollection } from "@/lib/blocks";
import { Thumbnail } from "@/components/blocks/thumbnail";
import { Viewer } from "@/components/blocks/viewer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { LockKeyhole } from "@/components/icons/duotone";
export function generateStaticParams() {
  return collections.flatMap((group) =>
    group.items.map((item) => ({ category: group.slug, slug: item.slug })),
  );
}
export default async function Block({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const group = getCollection(category);
  if (!group) notFound();
  const i = group.items.findIndex((item) => item.slug === slug);
  if (i === -1) notFound();
  const item = group.items[i],
    base = "/blocks/" + category;
  const prev = group.items[i - 1],
    next = group.items[i + 1];
  const more = group.items.filter((x) => x.slug !== slug);
  return (
    <main className="grid min-w-0 lg:h-[calc(100dvh-65px)] lg:grid-cols-[288px_minmax(0,1fr)]">
      <aside className="border-border lg:flex lg:min-h-0 lg:flex-col lg:border-r">
        <div className="flex h-14 shrink-0 items-center gap-4 border-b border-border px-5">
          <Link href={base} aria-label="Close block">
            <X size={18} />
          </Link>
          <span className="ml-auto text-sm tabular-nums">
            {i + 1} / {group.items.length}
          </span>
          {prev ? (
            <Link href={base + "/" + prev.slug} aria-label="Previous block">
              <ArrowLeft size={17} />
            </Link>
          ) : (
            <ArrowLeft size={17} className="opacity-30" />
          )}
          {next ? (
            <Link href={base + "/" + next.slug} aria-label="Next block">
              <ArrowRight size={17} />
            </Link>
          ) : (
            <ArrowRight size={17} className="opacity-30" />
          )}
        </div>
        <div className="space-y-3 p-5 text-sm lg:overflow-auto">
          <p className="text-muted-foreground">
            <Link href="/blocks">Blocks</Link> /{" "}
            <Link href={base}>{group.title}</Link>
          </p>
          <h1 className="text-xl font-semibold tracking-tight">{item.title}</h1>
          <p className="leading-6 text-muted-foreground">
            {item.description}
          </p>
          <div className="my-6 hidden rounded-xl bg-surface p-4 lg:block">
            <h2 className="flex items-center gap-2 font-medium">
              <LockKeyhole size={15} />
              Preview access
            </h2>
            <p className="mt-2 text-muted-foreground">
              Explore the live block. Source and prompts are reserved for paid
              access.
            </p>
          </div>
          {more.length > 0 && (
            <section className="hidden lg:block">
              <h2 className="mb-3 font-semibold">More from {group.title}</h2>
              <div className="grid grid-cols-2 gap-3">
                {more.map((other) => (
                  <Link
                    key={other.slug}
                    href={base + "/" + other.slug}
                    className="min-w-0"
                  >
                    <div className="overflow-hidden rounded-xl">
                      <Thumbnail item={other} />
                    </div>
                    <p className="mt-1 truncate text-xs">{other.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
      <Viewer key={slug} slug={slug} title={item.title} />
    </main>
  );
}
