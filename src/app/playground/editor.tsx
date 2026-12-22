"use client";
import { SandpackProvider } from "@codesandbox/sandpack-react";
import { Playground } from "./playground";
import type { Starter } from "./sample";

// Use Sandpack's files and editor, keeping execution in the local sandbox.
export default function Editor({ starter }: { starter: Starter }) {
  const files = {
    "/App.js": starter.js,
    ...(starter.component !== undefined
      ? { "/Component.tsx": starter.component }
      : {}),
    "/styles.css": starter.css,
  };
  return (
    <SandpackProvider
      template="react"
      files={files}
      options={{
        activeFile: "/App.js",
        visibleFiles: Object.keys(files),
        autorun: false,
      }}
      theme={{
        colors: {
          surface1: "var(--code)",
          surface2: "var(--code-highlight)",
          surface3: "var(--muted)",
          clickable: "var(--muted-foreground)",
          hover: "var(--foreground)",
          accent: "var(--foreground)",
          disabled: "var(--code-number)",
        },
        syntax: {
          plain: "var(--foreground)",
          keyword: "var(--editor-keyword)",
          string: "var(--color-vesper-string)",
          tag: "var(--editor-tag)",
          comment: "var(--code-number)",
          definition: "var(--editor-definition)",
          property: "var(--editor-property)",
          static: "var(--color-vesper-type)",
          punctuation: "var(--code-foreground)",
        },
        font: {
          body: "inherit",
          mono: '"Commit Mono", ui-monospace, monospace',
          size: "13px",
          lineHeight: "24px",
        },
      }}
    >
      <Playground starter={starter} />
    </SandpackProvider>
  );
}
