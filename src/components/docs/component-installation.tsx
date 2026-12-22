"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Copy } from "@/components/icons/duotone";
import { cn } from "@/lib/utils";

interface ComponentInstallationProps {
  registryUrl: string;
  dependencies: string[];
  sourceCode: string;
}

export function ComponentInstallation({
  registryUrl,
  dependencies,
  sourceCode,
}: ComponentInstallationProps) {
  const [tab, setTab] = useState<"cli" | "manual">("cli");
  const [copied, setCopied] = useState(false);

  const cliCommand = `npx shadcn@latest add "${registryUrl}"`;
  const depsCommand = `npm install ${dependencies.join(" ")}`;

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      {/* Tab switcher */}
      <div className="flex gap-2 border-b border-border">
        {(["cli", "manual"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "pb-2 text-sm capitalize transition-colors",
              tab === t
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "cli" ? "CLI" : "Manual"}
          </button>
        ))}
      </div>

      {tab === "cli" && (
        <div className="relative">
          <CodeBlock
            code={cliCommand}
            onCopy={() => copy(cliCommand)}
            copied={copied}
          />
        </div>
      )}

      {tab === "manual" && (
        <ol className="space-y-6 text-sm text-foreground">
          <li>
            <p className="mb-2 font-medium text-foreground">
              1. Install dependencies
            </p>
            <CodeBlock
              code={depsCommand}
              onCopy={() => copy(depsCommand)}
              copied={copied}
            />
          </li>
          <li>
            <p className="mb-2 font-medium text-foreground">
              2. Add the cn() utility to lib/utils.ts
            </p>
            <CodeBlock
              code={`import { type ClassValue, clsx } from "clsx";\nimport { twMerge } from "tailwind-merge";\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}`}
              onCopy={() => copy("")}
              copied={false}
            />
          </li>
          <li>
            <p className="mb-2 font-medium text-foreground">
              3. Copy the component source
            </p>
            <CodeBlock
              code={sourceCode}
              onCopy={() => copy(sourceCode)}
              copied={copied}
            />
          </li>
        </ol>
      )}
    </div>
  );
}

// Reusable code block with copy button
function CodeBlock({
  code,
  onCopy,
  copied,
}: {
  code: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div className="group relative rounded-lg bg-background p-4 text-sm text-foreground">
      <pre className="overflow-x-auto font-mono text-xs leading-relaxed whitespace-pre">
        {code}
      </pre>
      <button
        onClick={onCopy}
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
