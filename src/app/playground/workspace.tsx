"use client";
import dynamic from "next/dynamic";
import type { Starter } from "./sample";
const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[620px] rounded-2xl border border-neutral-800 bg-[#0d0d0e] p-5 text-sm text-neutral-300 lg:h-[clamp(520px,calc(100dvh-210px),680px)]">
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
