import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlockItem } from "@/lib/blocks";
import { Thumbnail } from "./thumbnail";

export function BlockCard({
  item,
  href,
  title = item.title,
  collection,
}: {
  item: BlockItem;
  href: string;
  title?: string;
  collection?: BlockItem[];
}) {
  const Icon = collection ? ArrowRight : ArrowUpRight;
  return (
    <article className="group relative h-full min-w-0 overflow-hidden rounded-[20px] bg-card p-1">
      <div className="overflow-hidden rounded-2xl ring-1 ring-border">
        <div className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]">
          <Thumbnail item={item} />
        </div>
      </div>
      <div className="flex items-center gap-3 px-3.5 pt-3 pb-2">
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-medium tracking-tight text-card-foreground/85 transition-colors group-hover:text-card-foreground">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
          >
            {title}
          </Link>
        </h2>
        {collection && (
          <span className="text-xs text-muted-foreground tabular-nums">
            {collection.length} {collection.length === 1 ? "block" : "blocks"}
          </span>
        )}
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
          <Icon size={15} />
        </span>
      </div>
    </article>
  );
}
