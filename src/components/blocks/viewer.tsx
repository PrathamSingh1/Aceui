"use client";
import { useRef, useState } from "react";
import {
  Maximize,
  Minimize,
  LockKeyhole,
  PanelsTopLeft,
  ExternalLink,
  Link2,
} from "lucide-react";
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
        "bg-light dark:bg-dark flex min-h-0 min-w-0 flex-col " +
        (expanded ? "fixed inset-0 z-[80]" : "h-[75dvh] lg:h-full")
      }
    >
      <div className="flex min-h-14 flex-wrap items-center gap-2 border-b border-neutral-200 px-3 text-xs font-medium sm:px-5 sm:text-sm dark:border-neutral-800">
        <div className="flex items-center rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
          <span className="flex items-center gap-2 rounded-md bg-white px-2 py-1 shadow dark:bg-neutral-700">
            <PanelsTopLeft size={14} />
            Preview
          </span>
          <button
            disabled
            title="Paid access required"
            className="flex items-center gap-1 px-2 text-neutral-500"
          >
            <LockKeyhole size={13} />
            Code
          </button>
        </div>
        <button
          disabled
          title="Paid access required"
          className="ml-auto hidden items-center gap-2 rounded-lg bg-neutral-100 px-3 py-2 text-neutral-500 sm:flex dark:bg-neutral-800"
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
          className="cursor-pointer rounded-lg bg-neutral-100 p-2 dark:bg-neutral-800"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <Minimize size={16} /> : <Maximize size={16} />}
        </button>
      </div>
      <div className="m-3 flex min-h-0 flex-1 rounded-2xl border border-neutral-200 bg-neutral-100 p-2 sm:mx-6 sm:p-4 dark:border-neutral-800 dark:bg-neutral-900">
        <iframe className="w-full rounded-xl" title={title} src={url} />
      </div>
    </section>
  );
}
