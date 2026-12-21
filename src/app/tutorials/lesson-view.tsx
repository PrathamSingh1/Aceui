"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Copy,
  MousePointerClick,
  Search,
} from "lucide-react";
import { tutorials } from "@/lib/tutorials";
import { DemoRenderer } from "@/components/docs/demo-renderer";
import { cn } from "@/lib/utils";

export function LessonView({ slug, source }: { slug: string; source: string }) {
  const lesson = tutorials.find((t) => t.slug === slug)!;
  const [query, setQuery] = useState("");
  const [disabled, setDisabled] = useState<number[]>([]);
  const [code, setCode] = useState(false);
  const [copy, setCopy] = useState("Copy");
  const results = tutorials.filter((t) =>
    [t.title, ...t.tags]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  async function copySource() {
    try {
      await navigator.clipboard.writeText(source);
      setCopy("Copied");
    } catch {
      setCopy("Select code");
      setCode(true);
    }
    setTimeout(() => setCopy("Copy"), 1800);
  }
  return (
    <div className="mx-auto grid max-w-[1920px] px-4 text-sm md:grid-cols-[230px_minmax(0,1fr)] lg:px-8 xl:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="border-neutral-200 py-5 md:border-r md:pr-5 dark:border-neutral-800">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <BookOpen size={19} />
          Tutorials
        </h2>
        <label className="my-4 flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
          <Search size={15} />
          <input
            type="search"
            aria-label="Search tutorials"
            className="w-full min-w-0 outline-none"
            placeholder="Search tutorials…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <details open className="group">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-2 py-2 font-medium">
            <MousePointerClick size={16} />
            Buttons
            <span className="ml-auto text-xs text-neutral-500">
              {results.length}
            </span>
            <ChevronDown size={15} className="group-open:rotate-180" />
          </summary>
          <nav className="mt-2 ml-4 space-y-1 border-l border-neutral-200 pl-2 dark:border-neutral-800">
            {results.map((t) => (
              <Link
                key={t.slug}
                aria-current={t.slug === slug ? "page" : undefined}
                href={"/tutorials/" + t.slug}
                className="block rounded-lg px-2 py-2 text-neutral-500 hover:bg-neutral-100 aria-[current=page]:bg-neutral-200 aria-[current=page]:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:aria-[current=page]:bg-neutral-800 dark:aria-[current=page]:text-white"
              >
                {t.title}
              </Link>
            ))}
            {!results.length && <p>No matching lessons</p>}
          </nav>
        </details>
      </aside>
      <main className="min-w-0 md:pl-5">
        <header className="flex items-center gap-4 py-5">
          <Link
            href={"/components/" + slug}
            aria-label="Back to component"
            className="rounded-lg border border-neutral-200 p-2 dark:border-neutral-800"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-base font-semibold">{lesson.title}</h1>
            <p className="mt-1 text-neutral-500 dark:text-neutral-400">
              {lesson.summary}
            </p>
          </div>
          <div className="ml-auto hidden gap-2 xl:flex">
            {lesson.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-neutral-100 px-2 py-1 text-xs dark:bg-neutral-900"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <section className="sticky top-[65px] z-10 min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center gap-4 border-b border-neutral-200 p-3 dark:border-neutral-800">
              <span className="mr-auto text-xs font-semibold tracking-widest uppercase">
                {code ? "Source" : "Preview"}
              </span>
              <button
                className="flex cursor-pointer items-center gap-1.5"
                onClick={() => setCode(!code)}
              >
                <Code2 size={15} />
                {code ? "Preview" : "Code"}
              </button>
              <button
                className="flex cursor-pointer items-center gap-1.5"
                onClick={copySource}
              >
                {copy === "Copied" ? <Check size={14} /> : <Copy size={14} />}
                {copy}
              </button>
            </div>
            {code ? (
              <pre className="h-[32dvh] overflow-auto p-4 text-xs leading-6 lg:h-[calc(100dvh-280px)]">
                {source}
              </pre>
            ) : (
              <div
                className={cn(
                  "relative flex h-[30dvh] min-h-40 items-center justify-center lg:h-[calc(100dvh-280px)] [&>div]:h-auto!",
                  disabled.map((i) => lesson.steps[i].off),
                )}
              >
                <DemoRenderer slug={slug} />
              </div>
            )}
            <div className="flex justify-between px-4 pb-3 text-xs text-neutral-500">
              <span aria-live="polite">
                {lesson.steps.length - disabled.length} of {lesson.steps.length}{" "}
                effects on
              </span>
              <button
                disabled={!disabled.length}
                className="cursor-pointer disabled:opacity-50"
                onClick={() => setDisabled([])}
              >
                Reset
              </button>
            </div>
          </section>
          <section className="min-w-0 px-2 pb-24 xl:px-5">
            <p className="py-4 text-xs font-semibold tracking-widest text-neutral-500 uppercase">
              Tutorial
            </p>
            <h2 className="mb-4 text-xl font-semibold">{lesson.heading}</h2>
            {lesson.steps.map((step, i) => {
              const on = !disabled.includes(i);
              return (
                <section
                  key={step.title}
                  className="space-y-4 border-t border-neutral-200 py-6 dark:border-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-neutral-100 px-2 py-1 text-xs dark:bg-neutral-800">
                      {i + 1}
                    </span>
                    <h3 className="font-semibold">{step.title}</h3>
                    <button
                      role="switch"
                      aria-label={step.title}
                      aria-checked={on}
                      onClick={() => {
                        setCode(false);
                        setDisabled((prev) =>
                          prev.includes(i)
                            ? prev.filter((x) => x !== i)
                            : [...prev, i],
                        );
                      }}
                      className="ml-auto flex w-12 shrink-0 cursor-pointer rounded-full bg-neutral-300 p-1 shadow-inner aria-checked:justify-end aria-checked:bg-emerald-600 dark:bg-neutral-700 dark:aria-checked:bg-emerald-600"
                    >
                      <span className="size-5 rounded-full bg-white shadow" />
                    </button>
                  </div>
                  <p className="leading-6 text-neutral-600 dark:text-neutral-400">
                    {step.body}
                  </p>
                  <pre className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-xs leading-5 dark:border-neutral-800 dark:bg-neutral-900">
                    {step.code}
                  </pre>
                  <p className="text-xs leading-5 text-neutral-500 italic dark:text-neutral-400">
                    {step.hint}
                  </p>
                </section>
              );
            })}
          </section>
        </div>
      </main>
    </div>
  );
}
