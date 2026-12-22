"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { COMPONENT_DOCS } from "@/lib/component-docs";
import { CodeBlock } from "@/components/ui/code-block";
import { CLICommand } from "./cli-command";

const UTILS_CODE = `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;

interface ComponentDocsSectionsProps {
  componentName: string;
  slug: string;
  sourceCode: string;
}

export function ComponentDocsSections({
  componentName,
  slug,
  sourceCode,
}: ComponentDocsSectionsProps) {
  const docs = COMPONENT_DOCS[slug] || COMPONENT_DOCS[componentName];
  const [tab, setTab] = useState<"cli" | "manual">("cli");
  const handleCLI = useCallback(() => setTab("cli"), []);
  const handleManual = useCallback(() => setTab("manual"), []);

  if (!docs) return null;

  return (
    <div className="mt-6 space-y-10">
      {/* Installation */}
      <section id="installation" className="scroll-mt-24">
        <h2 className="text-foreground mb-6 text-2xl font-bold tracking-tight">
          Installation
        </h2>

        {/* CLI / Manual toggle */}
        <div className="border-border bg-surface mb-6 inline-flex items-center rounded-xl border p-1">
          {(["cli", "manual"] as const).map((t) => (
            <button
              key={t}
              onClick={t === "cli" ? handleCLI : handleManual}
              className={cn(
                "rounded-lg px-5 py-1.5 text-sm font-medium capitalize transition-all duration-150 select-none",
                tab === t
                  ? "bg-popover text-popover-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "cli" ? "CLI" : "Manual"}
            </button>
          ))}
        </div>

        {/* CLI tab */}
        {tab === "cli" && (
          <div className="space-y-4">
            <p className="text-muted-foreground text-sm">
              Run the following command
            </p>
            <CLICommand componentName={componentName} />
          </div>
        )}

        {/* Manual tab */}
        {tab === "manual" && (
          <div className="border-border space-y-8 border-l-2 pl-6">
            {/* Step 1 — Dependencies */}
            <div className="relative">
              <div className="bg-ring absolute top-0 -left-[26px] h-6 w-2 rounded-r-full" />
              <h3 className="text-foreground mb-4 text-lg font-semibold">
                Install dependencies
              </h3>
              <CodeBlock code={docs.dependencies} language="bash" />
            </div>

            {/* Step 2 — Utils (if needed) */}
            {docs.includeUtils && (
              <div className="relative">
                <div className="bg-ring absolute top-0 -left-[26px] h-6 w-2 rounded-r-full" />
                <h3 className="text-foreground mb-4 text-lg font-semibold">
                  lib/utils.ts
                </h3>
                <CodeBlock code={UTILS_CODE} language="tsx" />
              </div>
            )}

            {/* Step 3 — Source code */}
            <div className="relative">
              <div className="bg-ring absolute top-0 -left-[26px] h-6 w-2 rounded-r-full" />
              <h3 className="text-foreground mb-4 text-lg font-semibold">
                Copy the source code
              </h3>
              <div className="border-border bg-surface text-muted-foreground mb-4 inline-flex items-center rounded-md border px-3 py-1 font-mono text-sm">
                components/ui/{componentName}.tsx
              </div>
              <CodeBlock code={sourceCode} language="tsx" expandable />
            </div>
          </div>
        )}
      </section>

      {/* Usage */}
      <section id="usage" className="scroll-mt-24">
        <h2 className="text-foreground mb-6 text-2xl font-bold tracking-tight">
          Usage
        </h2>
        <CodeBlock code={docs.usageCode} language="tsx" />
      </section>

      {/* Props */}
      {docs.props.length > 0 && (
        <section id="props" className="scroll-mt-24">
          <h2 className="text-foreground mb-6 text-2xl font-bold tracking-tight">
            Props
          </h2>
          <div className="border-border overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-background">
                <tr>
                  {["Prop", "Type", "Default", "Description"].map((h) => (
                    <th
                      key={h}
                      className="text-muted-foreground px-4 py-3 text-left font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {docs.props.map((p) => (
                  <tr key={p.prop}>
                    <td className="text-foreground px-4 py-3 font-mono text-xs">
                      {p.prop}
                    </td>
                    <td className="text-editor-definition px-4 py-3 font-mono text-xs">
                      {p.type}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 font-mono text-xs">
                      {p.defaultValue}
                    </td>
                    <td className="text-muted-foreground px-4 py-3">
                      {p.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
