"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Link2, ThumbsUp, ThumbsDown } from "lucide-react";
import { Copy } from "@/components/icons/duotone";
import { PACKAGE_MANAGER_EXECUTORS, type PackageManager } from "@/lib/registry";

function CopyButton({ text, page = false }: { text?: string; page?: boolean }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      const guide = document.querySelector("#guide-content");
      const content =
        text ??
        [
          document.querySelector("h1")?.textContent,
          ...Array.from(
            guide?.querySelectorAll("p,h2,h3,pre") ?? [],
            (node) => node.textContent,
          ),
        ].join("\n\n");
      if (!content) return;
      await navigator.clipboard.writeText(content);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    window.setTimeout(() => setStatus(""), 1800);
  }
  return (
    <button
      type="button"
      aria-label={status || (page ? "Copy Page" : "Copy code")}
      title={status || "Copy"}
      onClick={copy}
      className={
        "text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center gap-2 rounded-md text-xs font-medium " +
        (page ? "bg-background border px-2 py-1.5" : "p-2")
      }
    >
      {status === "Copied" ? (
        <Check size={14} className="text-success" />
      ) : (
        <Copy size={14} />
      )}
      <span
        aria-live="polite"
        className={page || status === "Copy failed" ? "" : "sr-only"}
      >
        {status || (page ? "Copy Page" : "Copy code")}
      </span>
    </button>
  );
}

export function PageActions() {
  const [label, setLabel] = useState("Copy page link");
  return (
    <div className="bg-surface flex shrink-0 items-center rounded-lg p-0.5">
      <CopyButton page />
      <details className="relative">
        <summary
          aria-label="Page options"
          className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center p-1.5"
        >
          <ChevronDown size={14} />
        </summary>
        <button
          className="bg-popover hover:bg-accent absolute top-full right-0 z-20 mt-2 flex w-max items-center gap-2 rounded-lg border p-3 text-xs shadow-lg"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                location.origin + location.pathname,
              );
              setLabel("Link copied");
            } catch {
              setLabel("Copy failed");
            }
            setTimeout(() => setLabel("Copy page link"), 1800);
          }}
        >
          <Link2 size={14} />
          {label}
        </button>
      </details>
    </div>
  );
}

export function Commands({
  command,
  install = false,
}: {
  command: string;
  install?: boolean;
}) {
  const [manager, setManager] = useState<PackageManager>("npm");
  const value = install
    ? manager + (manager === "npm" ? " install " : " add ") + command
    : PACKAGE_MANAGER_EXECUTORS[manager] + " " + command;
  return (
    <div className="bg-surface min-w-0 rounded-lg p-1 pt-0">
      <div className="flex items-center justify-between">
        <div
          role="group"
          aria-label="Package manager"
          className="flex min-w-0 overflow-x-auto"
        >
          {(["npm", "yarn", "bun", "pnpm"] as const).map((name) => (
            <button
              key={name}
              aria-pressed={manager === name}
              onClick={() => setManager(name)}
              className="text-muted-foreground hover:text-foreground aria-pressed:border-destructive aria-pressed:text-destructive border-b border-transparent px-2 py-2 text-xs font-medium sm:px-3"
            >
              {name}
            </button>
          ))}
        </div>
        <CopyButton text={value} />
      </div>
      <pre className="bg-background text-foreground/85 overflow-x-auto rounded-md border p-3 text-[13px]">
        <code>{value}</code>
      </pre>
    </div>
  );
}
export function SnippetCopy({ text }: { text: string }) {
  return (
    <div className="bg-background absolute top-1.5 right-1.5 rounded-md">
      <CopyButton text={text} />
    </div>
  );
}
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("feedback-change", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("feedback-change", listener);
  };
}

export function Feedback() {
  const path = usePathname();
  const vote = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem("docs-feedback:" + path) ?? "";
      } catch {
        return "";
      }
    },
    () => "",
  );
  return (
    <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
      <span aria-live="polite" className="mr-2">
        {vote ? "Feedback saved on this device" : "Was this page helpful?"}
      </span>
      {(["Good", "Bad"] as const).map((name) => {
        const Icon = name === "Good" ? ThumbsUp : ThumbsDown;
        return (
          <button
            key={name}
            aria-pressed={vote === name}
            onClick={() => {
              const next = name === vote ? "" : name;
              try {
                localStorage.setItem("docs-feedback:" + path, next);
                window.dispatchEvent(new Event("feedback-change"));
              } catch {
                alert("Local storage is unavailable.");
              }
            }}
            className="hover:text-foreground aria-pressed:bg-accent aria-pressed:text-foreground inline-flex items-center gap-2 rounded-md border px-2 py-1 text-xs"
          >
            <Icon size={13} />
            {name}
          </button>
        );
      })}
    </div>
  );
}
