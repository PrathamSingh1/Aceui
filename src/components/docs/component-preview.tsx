"use client";

import { useState } from "react";
import { Check, Maximize2 } from "lucide-react";
import { Code2, Eye, Copy } from "@/components/icons/duotone";
import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  demo: React.ComponentType;
  sourceCode: string;
  registryUrl: string;
  className?: string;
}

export function ComponentPreview({
  demo: Demo,
  sourceCode,
  registryUrl,
  className,
}: ComponentPreviewProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const cliCommand = `npx shadcn@latest add "${registryUrl}"`;

  function copyCli() {
    navigator.clipboard.writeText(cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* Top bar: Preview/Code tabs + CLI command bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
          <button
            onClick={() => setTab("preview")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
              tab === "preview"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            onClick={() => setTab("code")}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
              tab === "code"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </button>
        </div>

        {/* CLI quick-install bar */}
        <div className="flex min-w-[280px] flex-1 items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2">
          <code className="truncate font-mono text-xs text-foreground">
            {cliCommand}
          </code>
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={copyCli}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-success" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <button className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground">
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Preview or Code panel */}
      {tab === "preview" ? (
        <div className="relative flex min-h-[400px] w-full items-center justify-center rounded-xl border border-border bg-background">
          <Demo />
        </div>
      ) : (
        <div className="max-h-[500px] overflow-auto rounded-xl border border-border bg-background p-4">
          <pre className="font-mono text-xs leading-relaxed text-foreground">
            {sourceCode}
          </pre>
        </div>
      )}
    </div>
  );
}
