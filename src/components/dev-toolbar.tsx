"use client";

import dynamic from "next/dynamic";

const Agentation = dynamic(
  () => import("agentation").then((module) => module.Agentation),
  { ssr: false },
);

export function DevToolbar() {
  // Block previews embed the app again. Keep one toolbar on the outer page.
  if (typeof window !== "undefined" && window.self !== window.top) return null;
  return <Agentation />;
}
