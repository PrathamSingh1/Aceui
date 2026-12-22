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
          surface1: "#0d0d0e",
          surface2: "#282828",
          surface3: "#333",
          clickable: "#888",
          hover: "#ddd",
          accent: "#eee",
          disabled: "#666",
        },
        syntax: {
          plain: "#e6e6e6",
          keyword: "#ff7185",
          string: "#77baff",
          tag: "#85e6a0",
          comment: "#8d9096",
          definition: "#c397ff",
          property: "#95c9ff",
          static: "#77baff",
          punctuation: "#dedede",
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
