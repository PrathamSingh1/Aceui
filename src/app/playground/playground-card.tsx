"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Copy } from "@/components/icons/duotone";
import { useRef, useState } from "react";
import { DemoRenderer } from "@/components/docs/demo-renderer";
import type { PlaygroundEntry } from "./catalog";
import { Preview } from "./preview";

import { PreviewCard } from "@/components/gallery/preview-card";
import { IconDots } from "@tabler/icons-react";

export function PlaygroundCard({ entry }: { entry: PlaygroundEntry }) {
  const { slug, name, description, cover } = entry;
  const href = "/playground/" + slug;
  const menu = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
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
    <PreviewCard
      interactive
      title={name}
      description={description}
      href={href}
      menu={
        <details
          ref={menu}
          className="relative"
          onToggle={(event) => {
            setOpen(event.currentTarget.open);
            setStatus("");
          }}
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
            data-state={open ? "open" : "closed"}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent data-[state=open]:text-foreground"
            aria-label={"More options for " + name}
          >
            <IconDots className="size-4" />
          </summary>
          <div className="absolute right-0 bottom-full z-10 mb-1 grid w-52 gap-0.5 rounded-xl border border-border bg-popover text-popover-foreground p-1.5 text-sm shadow-lg">
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-lg p-2.5 hover:bg-accent"
            >
              <ExternalLink size={14} />
              Open in new tab
            </Link>
            <button
              type="button"
              onClick={copyLink}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg p-2.5 hover:bg-accent"
            >
              <Copy size={14} />
              <span aria-live="polite">{status || "Copy link"}</span>
            </button>
          </div>
        </details>
      }
    >
      {cover ? (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={cover}
            alt={name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : "starter" in entry ? (
        <div className="absolute inset-0 flex items-center justify-center bg-background">
          <Preview card files={entry.starter} title={name + " preview"} />
        </div>
      ) : (
        <DemoRenderer slug={slug} />
      )}
    </PreviewCard>
  );
}
