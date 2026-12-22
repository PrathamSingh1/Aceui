"use client";

import { useState } from "react";
import { Check, Maximize2, Minimize2 } from "lucide-react";
import { Eye, Code2, Copy } from "@/components/icons/duotone";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/code-block";

interface ComponentPreviewPanelProps {
  installCommand: string;
  sourceCode: string;
  children: React.ReactNode;
}

export function ComponentPreviewPanel({
  installCommand,
  sourceCode,
  children,
}: ComponentPreviewPanelProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  function copy() {
    navigator.clipboard.writeText(installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // ── FULLSCREEN MODE ──────────────────────────────────────────
  if (isExpanded) {
    return (
      <div className="bg-background fixed inset-0 z-[60] flex items-center justify-center">
        {/* Only element: floating minimize button in top-right */}
        <button
          onClick={() => setIsExpanded(false)}
          className="text-muted-foreground hover:bg-accent hover:text-foreground absolute top-4 right-4 z-10 rounded-md p-1.5 transition-colors"
          title="Exit fullscreen"
        >
          <Minimize2 className="h-4 w-4" />
        </button>

        {/* Just the demo, nothing else */}
        {children}
      </div>
    );
  }

  // normal mode
  return (
    <div className="space-y-3">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Preview / Code toggle */}
        <div className="border-border bg-surface flex items-center gap-1 rounded-lg border px-1 py-1">
          {(["preview", "code"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                tab === t
                  ? "bg-popover text-popover-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "preview" ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <Code2 className="h-3.5 w-3.5" />
              )}
              <span className="capitalize">{t}</span>
            </button>
          ))}
        </div>

        {/* CLI bar with copy + expand */}
        <div className="bg-muted max-w-full min-w-0 rounded-xl p-1">
          <div className="border-border bg-surface flex max-w-full min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border px-2 py-1">
            <code className="text-muted-foreground truncate font-mono text-xs">
              {installCommand}
            </code>
            <div className="flex shrink-0 items-center gap-1">
              <button
                onClick={copy}
                className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-1.5 transition-colors"
              >
                {copied ? (
                  <Check className="text-success h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                onClick={() => setIsExpanded(true)}
                className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-1.5 transition-colors"
                title="Fullscreen preview"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview panel */}
      {tab === "preview" && (
        <div className="bg-muted rounded-xl p-2.5">
          <div
            id="preview"
            className="border-border bg-background relative flex min-h-[500px] w-full scroll-mt-24 items-center justify-center rounded-md border 2xl:min-h-[640px]"
          >
            {children}
          </div>
        </div>
      )}

      {/* Code panel */}
      {tab === "code" && (
        <div id="code" className="scroll-mt-24">
          <CodeBlock code={sourceCode} language="tsx" />
        </div>
      )}
    </div>
  );
}
