import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { codeToHtml } from "shiki";
import { Feedback, PageActions, SnippetCopy } from "./guide-controls";

export async function Snippet({
  code,
  lang = "tsx",
}: {
  code: string;
  lang?: "tsx" | "json" | "js" | "css";
}) {
  const html = await codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
  return (
    <div className="bg-surface relative rounded-lg p-1">
      <div
        className="bg-background overflow-x-auto rounded-md border text-[13px] leading-relaxed [&_pre]:!bg-transparent [&_pre]:p-4 [&_pre]:pr-10"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <SnippetCopy text={code} />
    </div>
  );
}

export function Step({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li
      id={title.toLowerCase().replaceAll(" ", "-")}
      className="before:bg-surface before:text-foreground after:bg-border relative scroll-mt-24 space-y-4 pb-10 pl-9 before:absolute before:top-0 before:left-0 before:grid before:size-6 before:place-items-center before:rounded-md before:text-xs before:font-medium before:content-[counter(list-item)] after:absolute after:top-6 after:bottom-0 after:left-3 after:w-px last:pb-0 last:after:hidden"
    >
      <h3 className="text-foreground leading-6 font-semibold">{title}</h3>
      {children}
    </li>
  );
}

export function Guide({
  title,
  description,
  intro,
  children,
}: {
  title: string;
  description: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const pages = [
    ["/docs/quickstart", "QuickStart", "Build your first Ace UI button"],
    ["/docs/cli", "CLI", "Install components from the registry"],
    [
      "/components/category/buttons",
      "Buttons",
      "Explore the button collection",
    ],
  ];
  const links =
    title === "CLI"
      ? [pages[0], pages[2]]
      : [["/", "Ace UI", "Back to the homepage"], pages[1]];
  return (
    <article className="pb-12">
      <div id="overview" className="scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <PageActions />
        </div>
        <div
          id="guide-content"
          className="text-foreground/85 [&_p_code]:text-foreground text-[15px] leading-relaxed [&_p_a]:underline [&_p_a]:underline-offset-4 [&_p_code]:rounded [&_p_code]:border [&_p_code]:px-1 [&_p_code]:py-0.5 [&_p_code]:text-[13px]"
        >
          <p className="text-muted-foreground mt-1 mb-8 text-base">
            {description}
          </p>
          <div className="space-y-5">{intro}</div>
          <h2
            id="steps"
            className="text-foreground mt-10 mb-7 scroll-mt-24 text-xl font-semibold tracking-tight"
          >
            Steps
          </h2>
          <ol>{children}</ol>
        </div>
      </div>
      <footer className="mt-24 space-y-7">
        <Feedback />
        <nav
          aria-label="Guide navigation"
          className="grid gap-4 sm:grid-cols-2"
        >
          {links.map(([href, name, sub], i) => (
            <Link
              key={href}
              href={href}
              className="bg-surface text-muted-foreground hover:text-foreground flex min-w-0 items-center gap-2 rounded-lg p-1"
            >
              {!i && <ChevronLeft size={16} className="ml-2 shrink-0" />}
              <div className="bg-background min-w-0 flex-1 rounded-md border p-3 text-sm">
                <div className="text-foreground font-medium">{name}</div>
                <div className="truncate text-xs">{sub}</div>
              </div>
              {!!i && <ChevronRight size={16} className="mr-2 shrink-0" />}
            </Link>
          ))}
        </nav>
      </footer>
    </article>
  );
}
