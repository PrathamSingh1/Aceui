"use client";

import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { Copy } from "@/components/icons/duotone";
import { codeToHtml } from "shiki";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  expandable?: boolean; // ← the missing prop
  className?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  expandable = false,
  className,
}: CodeBlockProps) {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    codeToHtml(code, {
      lang: language,
      themes: { light: "github-light", dark: "github-dark-dimmed" },
      defaultColor: false,
    }).then((result) => {
      if (!cancelled) setHtml(result);
    });
    return () => {
      cancelled = true;
    };
  }, [code, language]);

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={cn(
        "group border-border bg-code relative overflow-hidden rounded-lg border",
        className,
      )}
    >
      {/* Header bar */}
      <div className="border-border bg-background flex items-center justify-between border-b px-4 py-2">
        <span className="text-muted-foreground text-xs">{language}</span>
        <button
          onClick={copy}
          className="text-muted-foreground hover:bg-code-highlight hover:text-foreground flex items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors"
        >
          {copied ? (
            <>
              <Check className="text-success h-3 w-3" />
              <span className="text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div
        className={cn(
          "overflow-x-auto text-sm [&_pre]:!bg-transparent [&_pre]:p-4 [&_pre]:leading-relaxed",
          expandable && !isExpanded && "max-h-48 overflow-hidden",
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Expand / Collapse button — only when expandable */}
      {expandable && !isExpanded && (
        <div className="from-code via-code/60 absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t to-transparent pt-12 pb-3">
          <button
            onClick={() => setIsExpanded(true)}
            className="border-border bg-surface text-code-foreground hover:bg-code-highlight rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
          >
            Expand code
          </button>
        </div>
      )}

      {expandable && isExpanded && (
        <div className="flex justify-center py-3">
          <button
            onClick={() => setIsExpanded(false)}
            className="border-border bg-surface text-code-foreground hover:bg-code-highlight rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
          >
            Collapse
          </button>
        </div>
      )}
    </div>
  );
}
