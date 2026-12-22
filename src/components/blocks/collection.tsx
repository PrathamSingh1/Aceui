import Link from "next/link";
import Image from "next/image";
import { collections } from "@/lib/blocks";
import { BlockCard } from "./block-card";
export function Collection({ group }: { group: (typeof collections)[number] }) {
  return (
    <section className="grid items-start gap-8 py-5 2xl:grid-cols-[minmax(0,1fr)_230px]">
      <div className="@container min-w-0">
        <p className="text-sm">
          <Link className="text-muted-foreground" href="/blocks">
            Blocks /{" "}
          </Link>
          {group.title}
        </p>
        <header className="mt-8 mb-12 grid gap-4 lg:grid-cols-2">
          <h1 className="text-3xl font-bold tracking-tight">{group.title}</h1>
          <p className="leading-7 text-muted-foreground">
            {group.description}
          </p>
        </header>
        <div className="grid gap-4 @min-[35rem]:grid-cols-2 @min-[53rem]:grid-cols-3">
          {group.items.map((item) => (
            <BlockCard
              key={item.slug}
              item={item}
              href={"/blocks/" + group.slug + "/" + item.slug}
            />
          ))}
        </div>
      </div>
      <aside className="rounded-2xl border border-border p-4 text-sm 2xl:sticky 2xl:top-24">
        <Image
          src="/templates/orbit/landing.png"
          width={500}
          height={320}
          alt=""
          className="rounded-lg"
        />
        <h2 className="mt-5 font-semibold">Orbit SaaS Template</h2>
        <p className="my-3 text-muted-foreground">
          See a hero, release board and feature grid together in a complete
          landing page.
        </p>
        <Link
          className="block rounded-xl bg-brand p-3 text-center font-medium text-brand-foreground hover:bg-brand-highlight"
          href="/templates/orbit"
        >
          Explore template
        </Link>
      </aside>
    </section>
  );
}
