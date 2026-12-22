"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Copy, Code2 } from "@/components/icons/duotone";
import type { ComponentItem } from "@/lib/components-catalog";
import { getShadcnAddCommand, type PackageManager } from "@/lib/registry";
import { DemoRenderer } from "@/components/docs/demo-renderer";

function Install({ slug }: { slug: string }) {
  const [status, setStatus] = useState("");
  const panel = useRef<HTMLDetailsElement>(null);
  async function copy(command: string, manager: string) {
    try {
      await navigator.clipboard.writeText(command);
      setStatus(manager + " copied");
    } catch {
      setStatus("Clipboard blocked. Select the command to copy.");
    }
  }
  return (
    <details
      ref={panel}
      className="absolute top-3 right-3 z-20 open:z-30"
      onToggle={() => setStatus("")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && panel.current) {
          panel.current.open = false;
          panel.current.querySelector("summary")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium">
        <Code2 size={14} />
        Code
      </summary>
      <div className="absolute top-full right-0 mt-2 w-[min(22rem,calc(100cqw-1.75rem))] rounded-xl border border-border bg-popover text-popover-foreground p-2 text-xs shadow-xl">
        <p aria-live="polite" className="p-2 text-muted-foreground">
          {status || "Copy install command"}
        </p>
        {(["npm", "pnpm", "bun", "yarn"] as PackageManager[]).map((manager) => {
          const command = getShadcnAddCommand(slug, manager);
          return (
            <div
              key={manager}
              className="flex items-center gap-2 rounded-lg p-2 hover:bg-accent"
            >
              <button
                className="flex w-full min-w-0 cursor-pointer items-center gap-2 text-left select-text"
                title={command}
                onClick={() => copy(command, manager)}
              >
                <b className="w-9 shrink-0">{manager}</b>
                <code className="min-w-0 flex-1 break-all whitespace-pre-wrap text-muted-foreground">
                  {command}
                </code>
                <Copy size={13} />
              </button>
            </div>
          );
        })}
      </div>
    </details>
  );
}
export function GalleryCard({ item }: { item: ComponentItem }) {
  const href = "/components/" + item.slug;
  return (
    <article className="@container relative grid rounded-xl bg-card p-1.5 ring-1 ring-border">
      <div className="relative flex min-h-[max(18rem,100cqw)] flex-col rounded-lg border border-border bg-background">
        <Install slug={item.slug} />
        <div className="flex flex-1 items-center justify-center pt-12 [&>div]:!h-auto">
          <DemoRenderer slug={item.slug} />
        </div>
        <Link
          href={href}
          className="group/details flex items-end justify-between gap-2 rounded-b-lg px-2.5 pb-2"
        >
          <div>
            <h2 className="text-xs font-semibold text-foreground/85 transition-colors group-hover/details:text-foreground">
              {item.name}
            </h2>
            <p className="mt-0.5 text-[10px] leading-[14px] text-muted-foreground transition-colors group-hover/details:text-foreground">
              {item.description}
            </p>
          </div>
          <ArrowUpRight
            size={28}
            className="shrink-0 self-end rounded-lg bg-muted p-1.5"
          />
        </Link>
      </div>
    </article>
  );
}
