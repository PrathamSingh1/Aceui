import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { TemplateGallery, BuyNow } from "./template-gallery";
import type { Product, TemplateDetails } from "@/lib/products";
export function TemplateDetail({
  product,
  details,
  url,
}: {
  product: Product;
  details: TemplateDetails;
  url: string;
}) {
  const count = details.pages.length;
  return (
    <div className="grid items-start gap-8 pt-4 pb-20 text-sm 2xl:grid-cols-[minmax(0,1fr)_240px]">
      <article className="min-w-0">
        <div>
          <span className="text-neutral-500">Templates / </span>
          {product.title}
        </div>
        <header className="my-10 grid gap-5 xl:grid-cols-2">
          <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>
          <div className="space-y-5">
            <p className="text-base leading-7 text-neutral-600 dark:text-neutral-400">
              {product.description}
            </p>
            <dl className="flex flex-wrap gap-x-7 gap-y-3">
              {[
                ["Category", details.category],
                ["Pages", count + " page" + (count === 1 ? "" : "s")],
                ["Updated", details.updated],
              ].map(([title, value]) => (
                <div key={title}>
                  <dt className="text-neutral-500 dark:text-neutral-400">
                    {title}
                  </dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <BuyNow details={details} />
              <a
                href={"/template-preview/" + product.slug}
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-[9px] border border-black/50 bg-linear-to-b from-[#2b2b2b] to-[#222] px-3 font-semibold tracking-tight text-white shadow-[inset_0_1px_1px_#ffffff1a,0_2px_4px_#0002] hover:brightness-110 active:brightness-95 sm:px-4"
              >
                Live preview
              </a>
            </div>
          </div>
        </header>
        <TemplateGallery images={details.images} />
        <section id="pages" className="mt-14">
          <h2 className="mb-4 text-lg font-semibold">Pages</h2>
          {details.pages.map((page) => (
            <a
              key={page.title}
              href={page.url || url}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-between gap-4 border-t border-neutral-200 py-5 dark:border-neutral-800"
            >
              <div>
                <h3 className="font-semibold">{page.title}</h3>
                <p className="mt-1 text-neutral-600 dark:text-neutral-400">
                  {page.description}
                </p>
              </div>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </section>
        <section id="features" className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Features</h2>
          <div className="grid gap-x-8 lg:grid-cols-2">
            {details.features.map(([title, description]) => (
              <div
                className="border-t border-neutral-200 py-5 dark:border-neutral-800"
                key={title}
              >
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 leading-6 text-neutral-600 dark:text-neutral-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
      <aside className="rounded-2xl border border-neutral-200 p-4 2xl:sticky 2xl:top-24 dark:border-neutral-800">
        {details.images[0] && (
          <Image
            src={details.images[0].src}
            width={500}
            height={320}
            unoptimized
            alt=""
            className="mb-5 rounded-lg"
          />
        )}
        <h2 className="font-semibold">Inside this template</h2>
        <ul className="my-4 space-y-3 text-neutral-600 dark:text-neutral-400">
          {product.features.map((name) => (
            <li key={name} className="flex items-center gap-2">
              <Check size={14} />
              {name}
            </li>
          ))}
        </ul>
        <div className="flex gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
          <a href="#pages">Pages ↓</a>
          <a href="#features">Features ↓</a>
        </div>
      </aside>
    </div>
  );
}
