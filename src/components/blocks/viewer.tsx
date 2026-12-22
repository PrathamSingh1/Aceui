"use client";
import { useRef, useState } from "react";
import { Maximize, Minimize, ExternalLink, Link2 } from "lucide-react";
import { LockKeyhole, PanelsTopLeft } from "@/components/icons/duotone";
export function Viewer({ slug, title }: { slug: string; title: string }) {
  const [expanded, setExpanded] = useState(false);
  const [message, setMessage] = useState("");
  const panel = useRef<HTMLElement>(null);
  const url = "/preview/blocks/" + slug;
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setMessage("Copied");
    } catch {
      setMessage("Copy unavailable");
    }
    setTimeout(() => setMessage(""), 1800);
  }
  return (
    <section
      ref={panel}
      onKeyDown={(e) => {
        if (e.key === "Escape") setExpanded(false);
      }}
      className={
        "bg-background flex min-h-0 min-w-0 flex-col " +
        (expanded ? "fixed inset-0 z-[80]" : "h-[75dvh] lg:h-full")
      }
    >
      <div className="border-border flex min-h-14 flex-wrap items-center gap-2 border-b px-3 text-xs font-medium sm:px-5 sm:text-sm">
        <div className="bg-surface flex items-center rounded-lg p-1">
          <span className="bg-background flex items-center gap-2 rounded-md px-2 py-1 shadow">
            <PanelsTopLeft size={14} />
            Preview
          </span>
          <button
            disabled
            title="Paid access required"
            className="text-muted-foreground flex items-center gap-1 px-2"
          >
            <LockKeyhole size={13} />
            Code
          </button>
        </div>
        <button
          disabled
          title="Paid access required"
          className="bg-surface text-muted-foreground ml-auto hidden items-center gap-2 rounded-lg px-3 py-2 sm:flex"
        >
          <LockKeyhole size={13} />
          Copy prompt
        </button>
        <button
          onClick={copy}
          aria-label="Copy block link"
          className="ml-auto cursor-pointer p-1 sm:ml-0"
        >
          {message || <Link2 size={17} />}
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener"
          aria-label="Open live preview"
        >
          <ExternalLink size={16} />
        </a>
        <button
          aria-label={expanded ? "Exit fullscreen" : "Fullscreen preview"}
          className="bg-surface cursor-pointer rounded-lg p-2"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <Minimize size={16} /> : <Maximize size={16} />}
        </button>
      </div>
      <div className="border-border bg-surface m-3 flex min-h-0 flex-1 rounded-2xl border p-2 sm:mx-6 sm:p-4">
        <iframe className="w-full rounded-xl" title={title} src={url} />
      </div>
    </section>
  );
}
