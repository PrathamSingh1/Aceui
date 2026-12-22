"use client";
import dynamic from "next/dynamic";
import type { Starter } from "./sample";
const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[620px] rounded-2xl border border-border bg-code p-5 text-sm text-code-foreground lg:h-[clamp(520px,calc(100dvh-210px),680px)]">
      Loading editor…
    </div>
  ),
});
export default function Workspace({ starter }: { starter: Starter }) {
  return (
    <div className="mx-auto w-full max-w-[1240px] py-3 sm:p-5 xl:p-8">
      <Editor starter={starter} />
    </div>
  );
}
