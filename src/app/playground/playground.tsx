"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SandpackCodeEditor, useSandpack } from "@codesandbox/sandpack-react";
import {
  Check,
  Copy,
  ListOrdered,
  Maximize2,
  Minimize2,
  RefreshCw,
  History,
  Shapes,
} from "lucide-react";
import type { Starter } from "./sample";
import { Preview } from "./preview";
const tools =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-white/10 hover:text-white aria-pressed:bg-white/10 aria-pressed:text-white";
export function Playground({ starter }: { starter: Starter }) {
  const { sandpack } = useSandpack();
  const js = sandpack.files["/App.js"].code;
  const css = sandpack.files["/styles.css"].code;
  const component = sandpack.files["/Component.tsx"]?.code;
  const files = useMemo(() => ({ js, css, component }), [js, css, component]);
  const [restart, setRestart] = useState(0);
  const [numbers, setNumbers] = useState(false);
  const [full, setFull] = useState(false);
  const [split, setSplit] = useState(50);
  const [copy, setCopy] = useState("");
  const area = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!full) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !dialog.current?.open) setFull(false);
    };
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", key);
    };
  }, [full]);
  function resize(percent: number) {
    setSplit(Math.max(25, Math.min(75, percent)));
  }
  async function copyFile() {
    try {
      await navigator.clipboard.writeText(
        sandpack.files[sandpack.activeFile].code,
      );
      setCopy("Copied");
    } catch {
      setCopy("Clipboard unavailable");
    }
    setTimeout(() => setCopy(""), 1600);
  }
  function reset() {
    sandpack.resetAllFiles();
    sandpack.setActiveFile("/App.js");
    setSplit(50);
    setRestart((v) => v + 1);
  }
  return (
    <section
      className={full ? "fixed inset-0 z-[90] bg-neutral-950 p-2" : "w-full"}
    >
      <div
        className={
          "flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#0d0d0e] text-neutral-100 " +
          (full
            ? "h-full"
            : "h-[620px] lg:h-[clamp(520px,calc(100dvh-210px),680px)]")
        }
      >
        <header className="flex min-h-12 shrink-0 items-center gap-0.5 border-b border-[#282828] px-3 sm:px-5">
          <h1 className="mr-auto text-[13px] font-semibold tracking-tight sm:text-sm">
            Code Playground
          </h1>
          <button
            className={tools}
            aria-label="Reset files"
            title="Reset files"
            onClick={() =>
              js === starter.js &&
              css === starter.css &&
              component === starter.component
                ? reset()
                : dialog.current?.showModal()
            }
          >
            <History size={14} />
          </button>
          <button
            className={tools}
            aria-label="Line numbers"
            title="Line numbers"
            aria-pressed={numbers}
            onClick={() => setNumbers(!numbers)}
          >
            <ListOrdered size={14} />
          </button>
          <button
            className={tools}
            aria-label={full ? "Exit fullscreen" : "Fullscreen"}
            title={full ? "Exit fullscreen" : "Fullscreen"}
            onClick={() => setFull(!full)}
          >
            {full ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
          <button
            className={tools}
            aria-label="Restart preview"
            title="Restart preview"
            onClick={() => setRestart((v) => v + 1)}
          >
            <RefreshCw size={14} />
          </button>
        </header>
        <div className="@container min-h-0 flex-1">
          <div
            ref={area}
            className="grid h-full grid-rows-[55%_1fr] @min-[44rem]:grid-cols-[minmax(0,var(--split))_8px_minmax(0,1fr)] @min-[44rem]:grid-rows-1"
            style={
              { "--split": "calc(" + split + "% - 4px)" } as React.CSSProperties
            }
          >
            <div className="relative min-h-0 min-w-0 overflow-hidden [&_.sp-tabs-scrollable-container]:mr-11!">
              <SandpackCodeEditor
                style={{ height: "100%" }}
                showTabs
                showRunButton={false}
                showLineNumbers={numbers}
                wrapContent={false}
                initMode="immediate"
              />
              <button
                className={tools + " absolute top-1 right-2 z-10"}
                aria-label="Copy active file"
                title="Copy active file"
                onClick={copyFile}
              >
                {copy === "Copied" ? <Check size={14} /> : <Copy size={14} />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copy}
              </span>
            </div>
            <div
              role="separator"
              aria-label="Resize preview"
              aria-orientation="vertical"
              aria-valuemin={25}
              aria-valuemax={75}
              aria-valuenow={Math.round(split)}
              tabIndex={0}
              className="hidden cursor-col-resize touch-none items-center justify-center bg-neutral-900 hover:bg-neutral-700 focus-visible:bg-neutral-700 @min-[44rem]:flex"
              onDoubleClick={() => setSplit(50)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  resize(split + (e.key === "ArrowLeft" ? -3 : 3));
                }
              }}
              onPointerDown={(e) =>
                e.currentTarget.setPointerCapture(e.pointerId)
              }
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const rect = area.current!.getBoundingClientRect();
                resize(((e.clientX - rect.left) * 100) / rect.width);
              }}
            >
              <span className="h-8 w-0.5 rounded-full bg-neutral-600" />
            </div>
            <div className="min-h-0 min-w-0">
              <Preview key={restart} files={files} />
            </div>
          </div>
        </div>
      </div>
      {!full && (
        <Link
          href="/playground/experiments"
          className="my-4 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-current"
        >
          <Shapes size={16} />
          Explore canvas experiments →
        </Link>
      )}
      <dialog
        ref={dialog}
        className="m-auto w-[min(90vw,380px)] rounded-2xl bg-neutral-900 p-6 text-white backdrop:bg-black/60"
      >
        <h2 className="font-semibold">Reset all files?</h2>
        <p className="my-3 text-sm text-neutral-400">
          Your edits will be replaced by the original example.
        </p>
        <form method="dialog" className="flex justify-end gap-4 text-sm">
          <button className="cursor-pointer">Cancel</button>
          <button
            className="cursor-pointer rounded-lg bg-white px-3 py-2 text-black"
            onClick={reset}
          >
            Reset files
          </button>
        </form>
      </dialog>
    </section>
  );
}
