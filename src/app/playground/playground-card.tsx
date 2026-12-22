"use client";

import Image from "next/image";
import Link from "next/link";
import { Copy, Ellipsis, ExternalLink, Maximize } from "lucide-react";
import { useRef, useState } from "react";
import { DemoRenderer } from "@/components/docs/demo-renderer";
import type { PlaygroundEntry } from "./catalog";
import { Preview } from "./preview";

const action =
  "flex size-8 cursor-pointer items-center justify-center rounded-lg text-neutral-500 hover:bg-black/5 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white";

export function PlaygroundCard({ entry }: { entry: PlaygroundEntry }) {
  const { slug, name, description, cover } = entry;
  const href = "/playground/" + slug;
  const menu = useRef<HTMLDetailsElement>(null);
  const [status, setStatus] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(href, location.origin).href);
      setStatus("Link copied");
    } catch {
      setStatus("Clipboard unavailable");
    }
  }

  return (
    <article className="min-w-0 rounded-[22px] bg-neutral-200 p-1 dark:bg-[#171717]">
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[18px] bg-neutral-50 dark:bg-neutral-950 [&>div]:h-full">
        {cover ? (
          <Link href={href} aria-label={"Open " + name}>
            <Image
              src={cover}
              alt={name}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
          </Link>
        ) : "starter" in entry ? (
          <Preview files={entry.starter} title={name + " preview"} />
        ) : (
          <DemoRenderer slug={slug} />
        )}
      </div>
      <footer className="flex h-12 items-center gap-1 pr-1.5 pl-3">
        <h2 className="min-w-0 flex-1 text-sm font-semibold tracking-tight">
          <Link href={href} className="block truncate py-2" title={name}>
            {name}
            <span className="sr-only"> — {description}</span>
          </Link>
        </h2>
        <Link
          href={href}
          className={action}
          aria-label={"Open " + name + " editor"}
          title="Open editor"
        >
          <Maximize size={15} />
        </Link>
        <details
          ref={menu}
          className="relative"
          onToggle={() => setStatus("")}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              event.currentTarget.open = false;
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary
            className={action + " list-none [&::-webkit-details-marker]:hidden"}
            aria-label={"More options for " + name}
          >
            <Ellipsis size={18} />
          </summary>
          <div className="absolute right-0 bottom-full z-10 mb-1 grid w-48 gap-1 rounded-xl border border-neutral-200 bg-white p-1.5 text-xs shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <ExternalLink size={14} />
              Open in new tab
            </Link>
            <button
              type="button"
              onClick={copyLink}
              className="flex cursor-pointer items-center gap-2 rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Copy size={14} />
              <span aria-live="polite">{status || "Copy link"}</span>
            </button>
          </div>
        </details>
      </footer>
    </article>
  );
}
