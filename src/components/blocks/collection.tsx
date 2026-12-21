import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { collections, type BlockItem } from "@/lib/blocks";
import { Hero } from "./hero";
export function Thumbnail({ item }: { item: BlockItem }) {
  return (
    <div
      inert
      aria-hidden
      className="pointer-events-none aspect-[4/3] w-full overflow-hidden rounded-xl bg-white"
    >
      {item.slug === "release-board" ? (
        <Image
          src="/templates/orbit/board.png"
          alt=""
          width={900}
          height={600}
          className="h-full object-contain"
        />
      ) : (
        <Hero slug={item.slug} />
      )}
    </div>
  );
}
export function Collection({ group }: { group: (typeof collections)[number] }) {
  return (
    <section className="grid items-start gap-8 py-5 2xl:grid-cols-[minmax(0,1fr)_230px]">
      <div className="min-w-0">
        <p className="text-sm">
          <Link className="text-neutral-500" href="/blocks">
            Blocks /{" "}
          </Link>
          {group.title}
        </p>
        <header className="mt-8 mb-12 grid gap-4 lg:grid-cols-2">
          <h1 className="text-3xl font-bold tracking-tight">{group.title}</h1>
          <p className="leading-7 text-neutral-600 dark:text-neutral-400">
            {group.description}
          </p>
        </header>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {group.items.map((item) => (
            <Link
              key={item.slug}
              href={"/blocks/" + group.slug + "/" + item.slug}
              className="min-w-0 rounded-2xl border border-neutral-200 bg-neutral-100 p-1 transition-colors hover:border-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
            >
              <Thumbnail item={item} />
              <div className="flex items-center justify-between gap-2 px-2 py-3 text-sm font-semibold">
                <span className="truncate" title={item.title}>
                  {item.title}
                </span>
                <ArrowUpRight size={16} className="shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <aside className="rounded-2xl border border-neutral-200 p-4 text-sm 2xl:sticky 2xl:top-24 dark:border-neutral-800">
        <Image
          src="/templates/orbit/landing.png"
          width={500}
          height={320}
          alt=""
          className="rounded-lg"
        />
        <h2 className="mt-5 font-semibold">Orbit SaaS Template</h2>
        <p className="my-3 text-neutral-500 dark:text-neutral-400">
          See a hero, release board and feature grid together in a complete
          landing page.
        </p>
        <Link
          className="block rounded-xl bg-blue-600 p-3 text-center font-medium text-white hover:bg-blue-500"
          href="/templates/orbit"
        >
          Explore template
        </Link>
      </aside>
    </section>
  );
}
