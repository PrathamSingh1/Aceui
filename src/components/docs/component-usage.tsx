"use client";

import { Check } from "lucide-react";
import { Copy } from "@/components/icons/duotone";
import React, { useState } from "react";

interface ComponentUsageProps {
  importName: string;
  importPath: string;
  example: string;
}

export function ComponentUsage({
  importName,
  importPath,
  example,
}: ComponentUsageProps) {
  const [copied, setCopied] = useState(false);
  const code = `import { ${importName} } from "${importPath}";\n\n${example}`;

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div className="group relative rounded-lg border border-border bg-background p-4">
      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground">
        {code}
      </pre>
      <button
        onClick={copy}
        className="absolute top-3 right-3 rounded-md p-1.5 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-accent"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-success" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </button>
    </div>
  );
}
