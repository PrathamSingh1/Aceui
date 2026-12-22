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
      <aside className="border-border py-5 md:border-r md:pr-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <BookOpen size={19} />
          Tutorials
        </h2>
        <label className="my-4 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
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
            <span className="ml-auto text-xs text-muted-foreground">
              {results.length}
            </span>
            <ChevronDown size={15} className="group-open:rotate-180" />
          </summary>
          <nav className="mt-2 ml-4 space-y-1 border-l border-border pl-2">
            {results.map((t) => (
              <Link
                key={t.slug}
                aria-current={t.slug === slug ? "page" : undefined}
                href={"/tutorials/" + t.slug}
                className="block rounded-lg px-2 py-2 text-muted-foreground hover:bg-accent aria-[current=page]:bg-secondary aria-[current=page]:text-foreground"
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
            className="rounded-lg border border-border p-2"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-base font-semibold">{lesson.title}</h1>
            <p className="mt-1 text-muted-foreground">
              {lesson.summary}
            </p>
          </div>
          <div className="ml-auto hidden gap-2 xl:flex">
            {lesson.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-surface px-2 py-1 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <section className="sticky top-[65px] z-10 min-w-0 rounded-xl border border-border bg-background">
            <div className="flex items-center gap-4 border-b border-border p-3">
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
            <div className="flex justify-between px-4 pb-3 text-xs text-muted-foreground">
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
            <p className="py-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Tutorial
            </p>
            <h2 className="mb-4 text-xl font-semibold">{lesson.heading}</h2>
            {lesson.steps.map((step, i) => {
              const on = !disabled.includes(i);
              return (
                <section
                  key={step.title}
                  className="space-y-4 border-t border-border py-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-surface px-2 py-1 text-xs">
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
                      className="ml-auto flex w-12 shrink-0 cursor-pointer rounded-full bg-ring p-1 shadow-inner aria-checked:justify-end aria-checked:bg-success"
                    >
                      <span className="size-5 rounded-full bg-card shadow" />
                    </button>
                  </div>
                  <p className="leading-6 text-muted-foreground">
                    {step.body}
                  </p>
                  <pre className="overflow-x-auto rounded-lg border border-border bg-code text-code-foreground p-4 text-xs leading-5">
                    {step.code}
                  </pre>
                  <p className="text-xs leading-5 text-muted-foreground italic">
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
